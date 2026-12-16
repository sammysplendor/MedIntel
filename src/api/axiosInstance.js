import axios from "axios";
import { NEWS_API_BASE_URL } from "../constants/config";

const NEWS_API_KEY = import.meta.env.VITE_GNEWS_API_KEY;

export const worldbankApi = axios.create({
  baseURL: "/api/worldbank",
  params: {
    format: "json",
    per_page: 300,
  },
});

worldbankApi.interceptors.request.use((config) => {
  const path = config.url.replace(/^\/+/, "");

  config.url = "";

  config.params = {
    ...config.params,
    path,
  };

  return config;
});

export const newsApi = axios.create({
  baseURL: NEWS_API_BASE_URL,
  params: {
    apikey: NEWS_API_KEY,
  },
});
