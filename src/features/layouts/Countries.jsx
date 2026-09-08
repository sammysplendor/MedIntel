import styles from "../../styles/features styles/Countries.module.css";
import { useEffect, useState } from "react";
import { indicatorOptions } from "../../utils/indicators";
import { getAllIndicatorData, getCountries } from "../../api/worldbankApi";

const Countries = () => {
  const [selectedIndicator, setSelectedIndicator] = useState(
    indicatorOptions[0].code,
  );
  const [rankingData, setRankingData] = useState([]);

  const handleIndicator = (e) => {
    setSelectedIndicator(e.target.value);
  };

  useEffect(() => {
    const fetchRanking = async () => {
      if (!selectedIndicator) return;

      try {
        const [indicatorData, countriesResponse] = await Promise.all([
          getAllIndicatorData(selectedIndicator),
          getCountries(),
        ]);

        const countries = countriesResponse.list;

        // Get only genuine countries
        const actualCountries = countries.filter(
          (country) => country.region?.value !== "Aggregates",
        );

        // Create a Set of valid country IDs
        const countryIds = new Set(
          actualCountries.map((country) => country.id || country.iso2Code),
        );

        // Create a map for exact country names
        const countryNames = new Map(
          actualCountries.map((country) => [
            country.id,
            country.country?.value,
          ]),
        );

        // Keep only indicator records belonging to actual countries
        const actualCountriesOnly = indicatorData.filter(
          (item) => item.value !== null && countryIds.has(item.countryiso3code),
        );

        // Sort by highest reported value and take top 10
        const top10 = actualCountriesOnly
          .sort((a, b) => Number(b.value) - Number(a.value))
          .slice(0, 10);

        console.log("Top 10:", top10);

        setRankingData(
          top10.map((country) => ({
            ...country,
            countryName:
              countryNames.get(country.country?.id) ||
              country.country?.value ||
              "Unknown Country",
          })),
        );
      } catch (error) {
        console.error("Error fetching ranking data:", error);
      }
    };

    fetchRanking();
  }, [selectedIndicator]);

  const selectedIndicatorOption = indicatorOptions.find(
    (indicator) => indicator.code === selectedIndicator,
  );

  return (
    <div className="mainContent">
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
          <option value="Indicator">Select an Indicator</option>

          {indicatorOptions.map((option) => (
            <option key={option.code} value={option.code}>
              {option.label}
            </option>
          ))}
        </select>
      </section>

      {rankingData.length > 0 && selectedIndicatorOption && (
        <section>
          <div>
            <h2>{selectedIndicatorOption.label} Global Ranking</h2>
            <p>Top 10 countries with the highest reported values</p>
          </div>

          <div className="p-8">
            {rankingData.map((country, index) => (
              <div key={country.countryiso3code} className="flex gap-4 mb-4">
                <h5>{index + 1}</h5>
                <h5>
                  {country.countryName}: {" "}
                  {Number(country.value).toLocaleString(undefined, {
                    maximumFractionDigits: 1,
                  })}
                </h5>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Countries;
