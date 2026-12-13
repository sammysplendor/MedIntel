import { newsApi, worldbankApi } from "./axiosInstance";
import { immunizationOptions, indicatorOptions } from "@/utils/indicators";

// GNEWS REQUEST MANAGEMENT

const newsCache = new Map();
const inFlightRequests = new Map();

let requestQueue = Promise.resolve();
let lastRequestTime = 0;

const NEWS_CACHE_DURATION = 5 * 60 * 1000;
const MIN_REQUEST_INTERVAL = 1200;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
  const searchTerm = query?.trim().toLowerCase();

  if (!searchTerm) return [];

  // CHECK CACHE
  const cachedResult = newsCache.get(searchTerm);

  if (cachedResult && Date.now() < cachedResult.expiry) {
    console.log("GNEWS CACHE HIT:", searchTerm);
    return cachedResult.data;
  }

  // CHECK FOR EXISTING REQUEST
  if (inFlightRequests.has(searchTerm)) {
    console.log("GNEWS REQUEST ALREADY IN PROGRESS:", searchTerm);
    return inFlightRequests.get(searchTerm);
  }

  // ADD REQUEST TO QUEUE
  const requestPromise = requestQueue.then(async () => {
    const elapsedTime = Date.now() - lastRequestTime;
    const remainingTime = MIN_REQUEST_INTERVAL - elapsedTime;

    if (remainingTime > 0) {
      await wait(remainingTime);
    }

    for (let attempt = 0; attempt < 3; attempt++) {
      lastRequestTime = Date.now();

      try {
        const response = await newsApi.get("/search", {
          params: {
            q: searchTerm,
            lang: "en",
            max: 5,
            sortby: "publishedAt",
          },
        });

        const articles = response.data.articles ?? [];

        // SAVE SUCCESSFUL RESULTS TO CACHE
        newsCache.set(searchTerm, {
          data: articles,
          expiry: Date.now() + NEWS_CACHE_DURATION,
        });

        return articles;
      } catch (error) {
        if (error.response?.status === 429 && attempt < 2) {
          const retryDelay = 1000 * Math.pow(2, attempt);

          console.log(
            `GNEWS RATE LIMITED. Retrying in ${retryDelay / 1000}s...`,
          );

          await wait(retryDelay);
          continue;
        }

        console.error(
          "GNEWS SEARCH ERROR:",
          error.response?.data || error.message,
        );

        throw error;
      }
    }
  });

  // Keep the queue operational if a request fails
  requestQueue = requestPromise.then(
    () => undefined,
    () => undefined,
  );

  inFlightRequests.set(searchTerm, requestPromise);

  try {
    return await requestPromise;
  } finally {
    inFlightRequests.delete(searchTerm);
  }
};
