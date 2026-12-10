import { newsApi, worldbankApi } from "./axiosInstance";
import { immunizationOptions, indicatorOptions } from "@/utils/indicators";

// ===== COUNTRY SEARCH
export const searchCountries = async (query) => {
  try {
    const response = await worldbankApi.get("/country", {
      params: {
        per_page: 400,
      },
    });

    const countries = response.data[1] ?? [];

    console.log("TOTAL COUNTRIES RECEIVED:", countries.length);

    const searchTerm = query?.toLowerCase();

    return countries
      .filter(
        (country) =>
          country.region.value !== "Aggregates" &&
          country?.name?.toLowerCase().includes(searchTerm),
      )
      .slice(0, 10);
  } catch (error) {
    console.log("ERROR SEARCHING COUNTRIES:", error);
    throw error;
  }
};

// ===== INDICATOR SEARCH
export const searchIndicators = (query) => {
  const allIndicators = [...indicatorOptions, ...immunizationOptions];

  console.log("TOTAL INDICATORS:", allIndicators.length);

  const searchTerm = query?.toLowerCase();

  return allIndicators.filter((indicator) => {
    return (
      indicator.label.toLowerCase().includes(searchTerm) ||
      indicator.description.toLowerCase().includes(searchTerm) ||
      indicator.code.toLowerCase().includes(searchTerm)
    );
  });
};

// ===== HEALTH NEWS SEARCH
export const searchHealthNews = async (query) => {
  if (!query?.trim()) {
    return [];
  }

  try {
    const response = await newsApi.get("/search", {
      params: {
        q: query?.trim(),
        lang: "en",
        max: 5,
        sortby: "publishedAt",
      },
    });
    console.log("NEWS DATA:", response.data);

    return response.data.articles;
  } catch (error) {
    console.log(
      "ERROR SEARCHING HEALTH NEWS:",
      error.response.data || error.message,
    );
  }
};
