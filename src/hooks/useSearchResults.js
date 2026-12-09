import { useEffect, useState } from "react";
import {
  searchCountries,
  searchHealthNews,
  searchIndicators,
} from "@/api/searchApi";

export const useSearchResults = (query) => {
  const [countries, setCountries] = useState([]);
  const [indicators, setIndicators] = useState([]);
  const [news, setNews] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        setIsLoading(true);

        const [countryResults, indicatorResults, newsResults] =
          await Promise.allSettled([
            searchCountries(),
            searchIndicators(),
            searchHealthNews(),
          ]);

        console.log("COUNTRIES:", countryResults);
        console.log("INDICATORS:", indicatorResults);
        console.log("HEALTH NEWS:", newsResults);

        setCountries(countryResults);
        setIndicators(indicatorResults);
        setNews(newsResults);
      } catch (error) {
        console.log("SEARCH ERROR:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSearchResults();
  }, [query]);

  const tabs = [
    { label: "All Results", value: "all" },
    { label: "Country", value: "country" },
    { label: "Indicators", value: "indicators" },
    { label: "News", value: "news" },
  ];

  return { countries, indicators, news, tabs };
};
