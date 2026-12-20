import styles from "../../styles/features styles/Countries.module.css";
import { useEffect, useState } from "react";
import { indicatorOptions } from "../../utils/indicators";
import { getAllIndicatorData, getCountries } from "../../api/worldbankApi";
import Footer from "../../components/Footer";

const Countries = () => {
  const [selectedIndicator, setSelectedIndicator] = useState("");
  const [rankingData, setRankingData] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  const handleIndicator = (e) => {
    const indicator = e.target.value;
    setSelectedIndicator(indicator);
    setLoadingData(Boolean(indicator));
    setRankingData([]);
  };

  useEffect(() => {
    let isCurrentRequest = true;

    const fetchRanking = async () => {
      if (!selectedIndicator) return;

      setLoadingData(true);
      try {
        const [indicatorData, countriesResponse] = await Promise.all([
          getAllIndicatorData(selectedIndicator),
          getCountries(),
        ]);

        // Safely access list whether response is an object or array
        const countries = Array.isArray(countriesResponse)
          ? countriesResponse[1]
          : countriesResponse?.list || [];

        // Get only genuine countries
        const actualCountries = countries.filter(
          (country) =>
            country.region?.value !== "Aggregates" &&
            country.region?.id !== "NA",
        );

        // Create a map for exact country names
        const countryNames = new Map(
          actualCountries.map((country) => [country.id, country.name]),
        );

        // Create a Set of valid country IDs
        const countryIds = new Set(countryNames.keys());

        // Keep only indicator records belonging to actual countries
        const actualCountriesOnly = indicatorData.filter(
          (item) =>
            item.value !== null &&
            item.value !== undefined &&
            countryIds.has(item.countryiso3code),
        );

        // Sort by highest reported value and take top 20
        const top20 = actualCountriesOnly
          .sort((a, b) => Number(b.value) - Number(a.value))
          .slice(0, 20);

        if (isCurrentRequest) {
          setRankingData(
            top20.map((country) => ({
              ...country,
              countryName:
                countryNames.get(country.country?.id) ||
                country.country?.value ||
                "Unknown Country",
            })),
          );
        }
      } catch (error) {
        console.error("Error fetching ranking data:", error);
      } finally {
        if (isCurrentRequest) {
          setLoadingData(false);
        }
      }
    };

    fetchRanking();

    return () => {
      isCurrentRequest = false;
    };
  }, [selectedIndicator]);

  const selectedIndicatorOption = indicatorOptions.find(
    (indicator) => indicator.code === selectedIndicator,
  );

  return (
    <main className="mainContent">
      <section className={styles.pageHeader}>
        <h1>Countries</h1>
        <p>Compare global health indicators across countries.</p>
      </section>

      <section>
        {/* ----- Indicator ----- */}
        <select
          className={styles.selector}
          name="indicator"
          value={selectedIndicator}
          onChange={handleIndicator}
        >
          <option value="">Select an Indicator</option>

          {indicatorOptions.map((option) => (
            <option key={option.code} value={option.code}>
              {option.label}
            </option>
          ))}
        </select>
      </section>

      {!selectedIndicatorOption ? (
        <div className="mx-auto w-full sm:w-3/4 rounded-xl bg-surface py-12 sm:py-16 px-4 flex flex-col gap-6 sm:gap-8 justify-center items-center text-center">
          <h3>No data</h3>
          <p>Please select an indicator to see global ranking</p>
        </div>
      ) : loadingData ? (
        <div className="mx-auto w-full sm:w-3/4 py-12 sm:py-16 px-4 flex flex-col gap-6 sm:gap-8 justify-center items-center text-center">
          <h3 className="text-muted-foreground">
            Data loading, please wait...
          </h3>
        </div>
      ) : rankingData.length > 0 ? (
        <section>
          <div>
            <h2>{selectedIndicatorOption.label} Global Ranking</h2>
            <p>Top 20 countries with the highest reported values</p>
          </div>

          <div className="p-2 sm:p-8">
            {rankingData.map((country, index) => (
              <div key={country.countryiso3code} className="flex gap-4 mb-4">
                <h5>{index + 1}</h5>
                <div className="flex items-center gap-2">
                  <h5>
                    <span className="font-light">{country.countryName}:</span>{" "}
                    {Number(country.value).toLocaleString(undefined, {
                      maximumFractionDigits: 1,
                    })}
                  </h5>
                  <span className="text-text-secondary text-[1.4rem]">
                    {selectedIndicatorOption.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* ===== FOOTER ===== */}
      <Footer />
    </main>
  );
};

export default Countries;
