import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Users, HeartPulse, Wallet } from "lucide-react";
import { getCountryHealthData, getCountries } from "@/api/worldbankApi";

export const useCountryDetails = () => {
  const { countryCode } = useParams();

  const [countryData, setCountryData] = useState(null);
  const [countryInfo, setCountryInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCountryDetails = async () => {
      setIsLoading(true);
      setError("");

      try {
        // Fetch country information
        const countriesResponse = await getCountries();

        const countries = Array.isArray(countriesResponse)
          ? (countriesResponse[1] ?? [])
          : (countriesResponse?.list ?? countriesResponse?.data?.[1] ?? []);

        const country = countries.find((item) => item.id === countryCode);

        if (!country) {
          throw new Error("Country information could not be found.");
        }

        setCountryInfo(country);

        // Fetch the country's health statistics
        const healthData = await getCountryHealthData(
          countryCode,
          country.name,
        );

        if (!healthData) {
          throw new Error("Unable to retrieve health information.");
        }

        setCountryData(healthData);
      } catch (err) {
        console.error("COUNTRY DETAILS ERROR:", err);

        setError(
          err.message || "Something went wrong while loading country data.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchCountryDetails();
  }, [countryCode]);

  const formatNumber = (value) => {
    if (value === null || value === undefined || value === "N/A") {
      return "N/A";
    }

    return Number(value).toLocaleString();
  };

  const getIndicatorValue = (indicator) => {
    if (indicator && typeof indicator === "object") {
      return indicator.value;
    }

    return indicator;
  };

  const getIndicatorYear = (indicator) => {
    if (indicator && typeof indicator === "object") {
      return indicator.year;
    }

    return null;
  };

  const statistics = [
    {
      title: "Total Population",
      value: formatNumber(getIndicatorValue(countryData?.population)),
      unit: "",
      year: getIndicatorYear(countryData?.population),
      description: "Latest reported population",
      icon: Users,
    },
    {
      title: "Life Expectancy",
      value: formatNumber(getIndicatorValue(countryData?.lifeExpectancy)),
      unit: "years",
      year: getIndicatorYear(countryData?.lifeExpectancy),
      description: "Average years expected at birth",
      icon: HeartPulse,
    },
    {
      title: "Health Expenditure",
      value: formatNumber(getIndicatorValue(countryData?.healthExpenditure)),
      unit: "%",
      year: getIndicatorYear(countryData?.healthExpenditure),
      description: "Percentage of GDP",
      icon: Wallet,
    },
  ];

  return {
    countryData,
    countryCode,
    countryInfo,
    isLoading,
    error,
    statistics,
  };
};
