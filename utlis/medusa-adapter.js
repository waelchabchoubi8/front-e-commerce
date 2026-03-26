export const normalizeMedusaProduct = (medusaProduct) => {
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
    adapted.sizes = []; // Medusa options could be mapped here later
    
    if (medusaProduct.variants && medusaProduct.variants.length > 0) {
        let minPrice = Infinity;
        medusaProduct.variants.forEach(variant => {
            let priceValue = 0;
            if (variant.calculated_price && variant.calculated_price.calculated_amount !== undefined) {
                priceValue = variant.calculated_price.calculated_amount;
            } else if (variant.prices && variant.prices.length > 0) {
                let priceObj = variant.prices.find(p => p.currency_code === 'tnd') || variant.prices[0];
                priceValue = priceObj ? priceObj.amount / 100 : 0;
            }
            if (priceValue !== undefined && priceValue < minPrice) minPrice = priceValue;

            // Map options to colors/sizes if available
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
    }
    
    // Ensure price is a number for .toFixed()
    if (typeof adapted.price !== 'number' || isNaN(adapted.price)) {
        adapted.price = 0;
    }

    return adapted;
};

export const normalizeMedusaProducts = (products) => {
    return products.map(p => normalizeMedusaProduct(p));
};
