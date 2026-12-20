import { useEffect, useState } from "react";
import styles from "../../styles/features styles/Countries.module.css";
import { immunizationOptions } from "../../utils/indicators";
import { getCountries } from "../../api/worldbankApi";
import useVaccination from "../../hooks/useVaccination";
import Table from "../../components/vaccinatonComponents/Table";
import Footer from "../../components/Footer";

const Vaccinations = () => {
  const [countryList, setCountryList] = useState([]);
  const [typedCountryName, setTypedCountryName] = useState("");
  const [selectedCountryCode, setSelectedCountryCode] = useState("");
  const [selectedImmunization, setSelectedImmunization] = useState("");

  useEffect(() => {
    const fetchCountryList = async () => {
      const country = await getCountries();
      setCountryList(country.list);
    };
    fetchCountryList();
  }, []);

  const handleCountryChange = (e) => {
    const countryName = e.target.value;
    setTypedCountryName(countryName);

    const selectedCountry = countryList.find(
      (country) => country.name === countryName,
    );
    setSelectedCountryCode(selectedCountry?.id);
  };

  const { data, loading, error, latestRecord } = useVaccination(
    selectedCountryCode,
    selectedImmunization,
  );

  const selectedImmunizationOption = immunizationOptions.find(
    (immunization) => immunization.code === selectedImmunization,
  );

  return (
    <main className="mainContent">
      <section className={styles.pageHeader}>
        <h1>Vaccinations</h1>
        <p>Monitor routine childhood immunization coverage worldwide.</p>
        <span className="mt-8 py-2 px-4 bg-surface rounded-full border border-text-secondary w-fit">
          <small className="text-text-primary">Source: </small>
          <small className="text-text-secondary">World Bank</small>
        </span>
      </section>

      {/* ===== SELECTOR SECTION ===== */}
      <section className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-between">
        {/* ----- Immunization ----- */}
        <select
          name="Immmunizations"
          className="w-full sm:w-fit p-4 bg-surface rounded-button border border-border"
          value={selectedImmunization}
          onChange={(e) => setSelectedImmunization(e.target.value)}
        >
          <option value="immunization">Select Immunization</option>

          {immunizationOptions.map((option) => (
            <option value={option.code} key={option.code}>
              {option.label}
            </option>
          ))}
        </select>

        {/* ----- Countries ----- */}
        <input
          type="text"
          list="country-options"
          placeholder="Choose or type a country"
          className="w-full sm:w-2/5 p-4 rounded-button border border-border placeholder:text-[1.4rem] text-[1.4rem]"
          value={typedCountryName}
          onChange={handleCountryChange}
        />

        <datalist id="country-options">
          {countryList.map((country) => (
            <option key={country.id} value={country.name} />
          ))}
        </datalist>
      </section>

      {/* ===== VACCINATION RESULT SECTION ===== */}
      <section>
        {!selectedImmunizationOption ? (
          <div className="mx-auto w-full sm:w-3/4 rounded-xl bg-surface py-12 sm:py-16 px-4 flex flex-col gap-6 sm:gap-8 justify-center items-center text-center">
            <h3>No data</h3>
            <p>
              Please select a country and an immunization option to see
              Vaccination data
            </p>
          </div>
        ) : (
          <section>
            {loading && (
              <h3 className="text-text-secondary">
                <i>Loading vaccination data...</i>
              </h3>
            )}

            {error && (
              <p>
                Unable to load vaccination data. Please check your network and
                try again.
              </p>
            )}

            {!loading && !error && latestRecord && (
              <div>
                <h3>
                  Vaccination result for {selectedImmunizationOption.label} in{" "}
                  <span className="text-primary">{typedCountryName}</span>
                </h3>
                <p>{latestRecord.indicator.value}</p>

                <p className="mt-8">Latest Record:</p>
                <h1 className="text-primary sm:mx-10 wrap-break-word">
                  {latestRecord.value}
                  {selectedImmunizationOption.unit}
                </h1>

                {/* --- Table of Historical coverage --- */}
                <Table
                  data={data}
                  selectedImmunization={selectedImmunization}
                />
              </div>
            )}
          </section>
        )}
      </section>

      {/* ===== FOOTER ===== */}
      <Footer />
    </main>
  );
};

export default Vaccinations;
