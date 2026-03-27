import axios from "axios";

const BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_API_URL || "http://localhost:9000";

const medusaAxios = axios.create({
    baseURL: BACKEND_URL,
    headers: {
        "Content-Type": "application/json",
        "x-publishable-api-key": process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY,
    },
});

export const medusaClient = {
    products: {
        list: async (params = {}) => {
            const response = await medusaAxios.get("/store/products", { params });
            return response.data;
        },
        retrieve: async (id) => {
            const response = await medusaAxios.get(`/store/products/${id}`);
            return response.data;
        }
    },
    cart: {
        create: async () => {
            const response = await medusaAxios.post("/store/carts");
            return response.data;
        },
        retrieve: async (id) => {
            const response = await medusaAxios.get(`/store/carts/${id}`);
            return response.data;
        },
        update: async (id, data) => {
            const response = await medusaAxios.post(`/store/carts/${id}`, data);
            return response.data;
        },
        addContents: async (id, data) => {
            const response = await medusaAxios.post(`/store/carts/${id}/line-items`, data);
            return response.data;
        }
    }
};
