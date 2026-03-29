import axios from "axios";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";

const strapiClient = axios.create({
  baseURL: STRAPI_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Helper to set the Auth token
export const setStrapiToken = (token) => {
  if (token) {
    strapiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete strapiClient.defaults.headers.common["Authorization"];
  }
};

export default strapiClient;
