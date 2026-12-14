import styles from "../../styles/features styles/Health_Analytics.module.css";
import { useSearchParams } from "react-router-dom";
import { indicatorOptions } from "../../utils/indicators";
import { getCountries } from "../../api/worldbankApi";
import { useEffect, useState } from "react";
import InfoCard from "../../components/healthAnalyticsComponents/InfoCard";
import useHealthAnalytics from "../../hooks/useHealthAnalytics";
import TrendChart from "../../components/healthAnalyticsComponents/TrendChart";
import Footer from "../../components/Footer";

const Health_Analytics = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const indicatorFromUrl = searchParams.get("indicator");

  // ===== Setting states
  const [countryList, setCountryList] = useState([]);
  const [typedCountryName, setTypedCountryName] = useState("");
  const [selectedCountryCode, setSelectedCountryCode] = useState("");

  const selectedIndicator = indicatorOptions.find(
    (indicator) =>
      indicator.code === indicatorFromUrl ||
      indicator.value === indicatorFromUrl,
  );

  const { error, loading, records, latestRecord } = useHealthAnalytics(
    selectedCountryCode,
    selectedIndicator?.code,
  );

  const hasSelection = selectedIndicator && typedCountryName;

  // ===== Fetch countries
  useEffect(() => {
    const fetchCountries = async () => {
      const country = await getCountries();

      setCountryList(country.list);
    };
    fetchCountries();
  }, []);

  // ===== Handle selectors
  const handleIndicator = (e) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("indicator", e.target.value);
      return params;
    });
  };

  const handleCountryChange = (e) => {
    const inputValue = e.target.value;
    setTypedCountryName(inputValue);

    // Check if the typed value matches a full country name in our list
    const matchedCountry = countryList.find(
      (item) => item.name.toLowerCase() === inputValue.trim().toLowerCase(),
    );

    if (matchedCountry) {
      setSelectedCountryCode(matchedCountry.id);
    }
  };

  return (
    <main className="mainContent">
      {/* ========== HEADER SECTION ========== */}
      <section className={styles.pageHeader}>
        <div className={styles.left}>
          <h1>Health Analytics</h1>
          <p>Explore global health indicators across countries</p>
        </div>

        <span className={styles.right}>
          <p>Last updated:</p>
          <p>2025 Data</p>
        </span>
      </section>

      {/* ========== FILTER SECTION ========== */}
      <section className={styles.selectors}>
        {/* ----- Indicator ----- */}
        <select
          className={styles.selector}
          name="indicator"
          value={selectedIndicator?.value ?? selectedIndicator?.code}
          onChange={handleIndicator}
        >
          <option value="Indicator">Indicator</option>

          {indicatorOptions.map((option) => (
            <option
              key={option.code ?? option.value}
              value={option.value ?? option.code}
            >
              {option.label}
            </option>
          ))}
        </select>

        {/* ----- Country ----- */}
        <input
          type="text"
          list="country-options"
          placeholder="Choose or type a country"
          className={styles.countrySearch}
          value={typedCountryName}
          onChange={handleCountryChange}
        />

        <datalist id="country-options">
          {countryList.map((country) => (
            <option key={country.id} value={country.name} />
          ))}
        </datalist>

        {/* ----- Time Range ----- */}
        <select className={styles.selector} name="time_range">
          <option value="time range">Time Range</option>
          <option value={10}>10 Years</option>
          <option value={20}>20 Years</option>
          <option value={30}>30 Years</option>
        </select>
      </section>

      {/* ===== ERROR DISPLAY ===== */}
      {error && (
        <div className="font-danger">
          Failed to load health analytics:{" "}
          {error.message || "An error occurred"}
        </div>
      )}

      {/* ====== INFORMATION CARD SECTION ===== */}
      <InfoCard
        indicator={selectedIndicator}
        countryName={typedCountryName}
        latestRecord={latestRecord}
        loading={loading}
      />

      {/* ===== HISTORICAL TREND SECTION ===== */}

      <TrendChart
        indicatorOptions={selectedIndicator}
        records={records}
        countryName={typedCountryName}
        hasSelection={hasSelection}
      />

      {/* ===== FOOTER ===== */}
      <Footer />
    </main>
  );
};

export default Health_Analytics;
