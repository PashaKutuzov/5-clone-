import apiClient from "./search-api.js";

export const getCars = () => apiClient.get("/cars");

export const getCarById = (id) => apiClient.get(`/cars/${id}`);
