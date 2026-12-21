import { newsApi } from "./axiosInstance";

export const getHealthNews = async (limit = 10) => {
  const CACHE_KEY = `health_News_${limit}`;
  const cachedNews = JSON.parse(localStorage.getItem(CACHE_KEY));

  const TEN_MINUTES = 10 * 60 * 1000;

  if (cachedNews && Date.now() - cachedNews.timestamp < TEN_MINUTES) {
    return cachedNews.data;
  }

  try {
    const response = await newsApi.get("/", {
      params: {
        endpoint: "top-headlines",
        category: "health",
        lang: "en",
        max: limit,
      },
    });
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        data: response.data,
      }),
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching health news data:", error);
    return [];
  }
};
