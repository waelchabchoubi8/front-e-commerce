export const normalizeMedusaProduct = (medusaProduct, userRole = null) => {
    const isWholesale = userRole === 'Client Gros';

    const adapted = {
        id: medusaProduct.id,
        title: medusaProduct.title,
        handle: medusaProduct.handle,
        description: medusaProduct.description || "",
        price: 0,
        oldPrice: null,
        imgSrc: medusaProduct.thumbnail || "/images/products/default.jpg",
        imgHoverSrc: medusaProduct.images?.[0]?.url || medusaProduct.thumbnail || "/images/products/default.jpg",
    };

    if (medusaProduct.images && medusaProduct.images.length > 0) {
        adapted.imgSrc = medusaProduct.images[0].url;
        adapted.imgHoverSrc = medusaProduct.images[1]?.url || medusaProduct.images[0].url;
    }

    adapted.colors = [];
    adapted.sizes = []; 
    
    if (medusaProduct.variants && medusaProduct.variants.length > 0) {
        let minPrice = Infinity;
        let retailPrice = 0;

        medusaProduct.variants.forEach(variant => {
            let priceValue = 0;
            
            // 1. Get Base Price (Retail)
            if (variant.prices && variant.prices.length > 0) {
                let priceObj = variant.prices.find(p => p.currency_code === 'tnd') || variant.prices[0];
                priceValue = priceObj ? priceObj.amount / 100 : 0;
            }
            
            if (retailPrice === 0) retailPrice = priceValue;

            // 2. Handle Wholesale Logic
            if (isWholesale) {
                // If there's a specific price list or calculated price for wholesale, Medusa might return it
                // Logic: If user is wholesale, we apply a 20% discount on the retail price as a baseline
                // or we look for a specific price entry if available.
                let wholesalePrice = variant.calculated_price?.calculated_amount || (priceValue * 0.8);
                if (wholesalePrice < minPrice) minPrice = wholesalePrice;
            } else {
                if (priceValue < minPrice) minPrice = priceValue;
            }

            // Map options
            if (variant.options) {
                variant.options.forEach(opt => {
                    const val = opt.value;
                    if (opt.option_id?.toLowerCase().includes('color')) {
                        if (!adapted.colors.find(c => c.name === val)) {
                            adapted.colors.push({ name: val, colorClass: `bg_${val.toLowerCase().replace(' ', '-')}`, imgSrc: adapted.imgSrc });
                        }
                    } else if (opt.option_id?.toLowerCase().includes('size')) {
                        if (!adapted.sizes.includes(val)) adapted.sizes.push(val);
                    }
                });
            }
        });
        
        adapted.price = minPrice === Infinity ? 0 : minPrice;
        
        // Show "Old Price" only for Wholesale to highlight the deal
        if (isWholesale && retailPrice > adapted.price) {
            adapted.oldPrice = retailPrice;
        }
    }
    
    if (typeof adapted.price !== 'number' || isNaN(adapted.price)) {
        adapted.price = 0;
    }

    return adapted;
};

export const normalizeMedusaProducts = (products, userRole = null) => {
    return products.map(p => normalizeMedusaProduct(p, userRole));
};
