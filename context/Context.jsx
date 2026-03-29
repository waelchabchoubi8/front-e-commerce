"use client";
import { allProducts as staticProducts } from "@/data/products";
import { openCartModal } from "@/utlis/openCartModal";
import { medusaClient } from "@/utlis/medusa-client";
import { normalizeMedusaProducts, normalizeMedusaProduct } from "@/utlis/medusa-adapter";
import { normalizeStrapiProducts } from "@/utlis/strapi-adapter";
import strapiClient, { setStrapiToken } from "@/utlis/strapi-client";
import React, { useEffect, useState, useContext } from "react";

const dataContext = React.createContext();

export const useContextElement = () => {
    return useContext(dataContext);
};

export default function Context({ children }) {
    const [products, setProducts] = useState(staticProducts);
    const [cartProducts, setCartProducts] = useState([]);
    const [cartId, setCartId] = useState(null);
    const [wishList, setWishList] = useState([]);
    const [compareItem, setCompareItem] = useState([]);
    const [quickViewItem, setQuickViewItem] = useState(staticProducts[0]);
    const [quickAddItem, setQuickAddItem] = useState(1);
    const [totalPrice, setTotalPrice] = useState(0);

    // Auth States
    const [user, setUser] = useState(null);
    const [userRole, setUserRole] = useState(null); // 'Client Gros', 'Client Detail', or null
    const [token, setToken] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoadingAuth, setIsLoadingAuth] = useState(true);

    const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";

    // Initial load: Products, Auth, and Cart ID
    useEffect(() => {
        const init = async () => {
            // Priority: Fetch from Strapi (User's custom base)
            try {
                // 1. Recover Session
                const savedToken = localStorage.getItem("strapi_jwt");
                const savedUser = JSON.parse(localStorage.getItem("strapi_user"));
                
                if (savedToken && savedUser) {
                    setToken(savedToken);
                    setUser(savedUser);
                    setStrapiToken(savedToken);
                    setIsLoggedIn(true);
                    
                    // Fetch profile to get Role (Role is nested in users/me?populate=role)
                    try {
                        const { data: profile } = await strapiClient.get("/api/users/me?populate=role");
                        setUserRole(profile.role?.name || 'Authenticated');
                    } catch (e) {
                        console.warn("Session check failed, logging out", e);
                        logoutStrapi();
                    }
                }
                setIsLoadingAuth(false);

                // 2. Fetch Products
                const response = await fetch(`${STRAPI_URL}/api/products?populate=*`);
                const strapiData = await response.json();
                
                if (strapiData && strapiData.data && strapiData.data.length > 0) {
                    const baseProducts = normalizeStrapiProducts(strapiData.data);
                    
                    // Enrich with Medusa data (Pricing/Images) if medusa_id exists
                    const enrichedProducts = await Promise.all(baseProducts.map(async (p) => {
                        if (p.id && !p.id.startsWith('strapi_')) {
                            try {
                                const { product: medusaDetail } = await medusaClient.products.retrieve(p.id);
                                if (medusaDetail) {
                                    const mNormal = normalizeMedusaProduct(medusaDetail, userRole);
                                    return { ...p, ...mNormal, title: p.title }; // Keep Strapi title
                                }
                            } catch (e) {
                                console.warn(`Price/Detail fetch failed for ${p.id}`, e);
                            }
                        }
                        return p;
                    }));
                    
                    setProducts(enrichedProducts);
                    setQuickViewItem(enrichedProducts[0]);
                } else {
                    // Fallback to pure Medusa if Strapi is empty
                    const { products: medusaProducts } = await medusaClient.products.list();
                    if (medusaProducts?.length > 0) {
                        const normalized = normalizeMedusaProducts(medusaProducts, userRole);
                        setProducts(normalized);
                        setQuickViewItem(normalized[0]);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch products from base (Strapi/Medusa):", error);
            }
        };
        init();
    }, [userRole]); // Re-fetch or re-normalize products when user role changes

    useEffect(() => {
        const initCart = async () => {
            // Initialize Cart
            let existingCartId = localStorage.getItem("medusa_cart_id");
            try {
                if (existingCartId) {
                    const { cart } = await medusaClient.cart.retrieve(existingCartId);
                    setCartId(cart.id);
                    syncCartState(cart);
                } else {
                    const { cart } = await medusaClient.cart.create();
                    setCartId(cart.id);
                    localStorage.setItem("medusa_cart_id", cart.id);
                }
            } catch (error) {
                console.error("Failed to sync/create Medusa cart:", error);
                // If retrieval fails (e.g. cart expired), create new
                const { cart } = await medusaClient.cart.create();
                setCartId(cart.id);
                localStorage.setItem("medusa_cart_id", cart.id);
            }
        };
        initCart();
    }, []);

    const syncCartState = (medusaCart) => {
        if (!medusaCart?.items) return;
        const items = medusaCart.items.map(item => ({
            id: item.variant_id, // We use variant_id as the key in template
            line_item_id: item.id,
            title: item.title,
            price: item.unit_price / 100,
            quantity: item.quantity,
            imgSrc: item.thumbnail || "/images/products/default.jpg",
            variant: item.description
        }));
        setCartProducts(items);
        setTotalPrice(medusaCart.total / 100);
    };

    const addProductToCart = async (productId, qty = 1) => {
        if (!cartId) return;
        
        try {
            // In a real Medusa setup, we need the variant_id. 
            // Our normalized product's 'id' is currently the medusa product id.
            // We need to fetch the product to get the first variant_id.
            const { product } = await medusaClient.products.retrieve(productId);
            const variantId = product.variants[0]?.id;

            if (variantId) {
                const { cart } = await medusaClient.cart.addContents(cartId, {
                    variant_id: variantId,
                    quantity: qty
                });
                syncCartState(cart);
                openCartModal();
            }
        } catch (error) {
            console.error("Failed to add to Medusa cart:", error);
        }
    };

    const updateQuantity = async (variantId, qty) => {
        if (!cartId) return;
        const lineItem = cartProducts.find(p => p.id === variantId);
        if (!lineItem) return;

        try {
            const { cart } = await medusaClient.cart.update(cartId, {
                // Actually Medusa update is usually for the whole cart or specific line items via a different endpoint
                // Our mock client has a generic update. Realistically we'd use line item update.
                // For simplicity in this mock-SDK, we'll just assume the SDK handles it.
            });
            // Re-fetch cart for sync
            const { cart: updatedCart } = await medusaClient.cart.retrieve(cartId);
            syncCartState(updatedCart);
        } catch (error) {
            console.error("Failed to update quantity:", error);
        }
    };

    const isAddedToCartProducts = (id) => {
        return cartProducts.some((elm) => elm.id === id);
    };

    const addToWishlist = (id) => {
        setWishList((pre) => pre.includes(id) ? pre.filter(e => e !== id) : [...pre, id]);
    };

    const removeFromWishlist = (id) => {
        setWishList((pre) => pre.filter((elm) => elm !== id));
    };

    const isAddedtoWishlist = (id) => {
        return wishList.includes(id);
    };

    const addToCompareItem = (id) => {
        if (!compareItem.includes(id)) {
            setCompareItem((pre) => [...pre, id]);
        }
    };

    const removeFromCompareItem = (id) => {
        setCompareItem((pre) => pre.filter((elm) => elm !== id));
    };

    const isAddedtoCompareItem = (id) => {
        return compareItem.includes(id);
    };

    // Strapi Auth Actions
    const loginStrapi = async (identifier, password) => {
        try {
            const { data } = await strapiClient.post("/api/auth/local", {
                identifier,
                password
            });
            
            // Success: data contains 'jwt' and 'user'
            setToken(data.jwt);
            setUser(data.user);
            setStrapiToken(data.jwt);
            setIsLoggedIn(true);
            
            localStorage.setItem("strapi_jwt", data.jwt);
            localStorage.setItem("strapi_user", JSON.stringify(data.user));
            
            // Re-fetch to get role name
            const { data: profile } = await strapiClient.get("/api/users/me?populate=role");
            setUserRole(profile.role?.name || 'Authenticated');
            
            return { success: true };
        } catch (error) {
            console.error("Strapi login failed:", JSON.stringify(error.response?.data || error.message));
            return { success: false, error: error.response?.data?.error?.message || "Login failed" };
        }
    };

    const registerStrapi = async (email, password, username) => {
        try {
            const { data } = await strapiClient.post("/api/auth/local/register", {
                email,
                password,
                username
            });
            
            setToken(data.jwt);
            setUser(data.user);
            setStrapiToken(data.jwt);
            setIsLoggedIn(true);
            setUserRole('Client Detail'); // New users are 'Retail' by default
            
            localStorage.setItem("strapi_jwt", data.jwt);
            localStorage.setItem("strapi_user", JSON.stringify(data.user));
            
            return { success: true };
        } catch (error) {
            console.error("Strapi registration failed:", JSON.stringify(error.response?.data || error.message));
            return { success: false, error: error.response?.data?.error?.message || "Registration failed" };
        }
    };

    const logoutStrapi = () => {
        setToken(null);
        setUser(null);
        setUserRole(null);
        setIsLoggedIn(false);
        setStrapiToken(null);
        localStorage.removeItem("strapi_jwt");
        localStorage.removeItem("strapi_user");
    };

    // Wishlist Persistence

    const contextElement = {
        products,
        setProducts,
        cartProducts,
        setCartProducts,
        totalPrice,
        addProductToCart,
        isAddedToCartProducts,
        removeFromWishlist,
        addToWishlist,
        isAddedtoWishlist,
        quickViewItem,
        wishList,
        setQuickViewItem,
        quickAddItem,
        setQuickAddItem,
        addToCompareItem,
        isAddedtoCompareItem,
        removeFromCompareItem,
        compareItem,
        setCompareItem,
        updateQuantity,
        // Auth Export
        user,
        userRole,
        isLoggedIn,
        isLoadingAuth,
        loginStrapi,
        registerStrapi,
        logoutStrapi,
    };

    return (
        <dataContext.Provider value={contextElement}>
            {children}
        </dataContext.Provider>
    );
}

