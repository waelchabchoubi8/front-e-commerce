export const normalizeStrapiProduct = (strapiProduct) => {
    return {
        id: strapiProduct.medusa_id || `strapi_${strapiProduct.id}`,
        strapi_id: strapiProduct.id,
        title: strapiProduct.title,
        handle: strapiProduct.title.toLowerCase().replace(/ /g, '-'),
        description: strapiProduct.description || "",
        price: 0,
        oldPrice: null,
        imgSrc: "/images/products/default.jpg",
        imgHoverSrc: "/images/products/default.jpg",
        colors: [],
        sizes: []
    };
};

export const normalizeStrapiProducts = (products) => {
    return products.map(p => normalizeStrapiProduct(p));
};
