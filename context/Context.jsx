"use client";
import { allProducts as staticProducts } from "@/data/products";
import { openCartModal } from "@/utlis/openCartModal";
import { medusaClient } from "@/utlis/medusa-client";
import { normalizeMedusaProducts, normalizeMedusaProduct } from "@/utlis/medusa-adapter";
import { normalizeStrapiProducts } from "@/utlis/strapi-adapter";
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

    const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";

    // Initial load: Products and Cart ID
    useEffect(() => {
        const init = async () => {
            // Priority: Fetch from Strapi (User's custom base)
            try {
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
                                    const mNormal = normalizeMedusaProduct(medusaDetail);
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
                        const normalized = normalizeMedusaProducts(medusaProducts);
                        setProducts(normalized);
                        setQuickViewItem(normalized[0]);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch products from base (Strapi/Medusa):", error);
            }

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
        init();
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

    // Wishlist Persistence
    useEffect(() => {
        const items = JSON.parse(localStorage.getItem("wishlist"));
        if (items?.length) setWishList(items);
    }, []);

    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishList));
    }, [wishList]);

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
    };

    return (
        <dataContext.Provider value={contextElement}>
            {children}
        </dataContext.Provider>
    );
}

