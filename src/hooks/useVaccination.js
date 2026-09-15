import { useState, useEffect } from "react";
import { getVaccinationData } from "../api/worldbankApi";

const useVaccination = (countryCode, immunizationCode) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [latestRecord, setLatestRecord] = useState(null);

  useEffect(() => {
    const fetchVaccinationData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getVaccinationData(
          countryCode,
          immunizationCode,
        );

        const records = response ?? [];
        setData(records);

        const latestData = records?.find((item) => item?.value !== null);
        setLatestRecord(latestData ?? null);
      } catch (error) {
        console.error("Error fetching vaccination:", error);
      } finally {
        setLoading(false);
      }
    };

    if (!countryCode || !immunizationCode) {
      return;
    }

    fetchVaccinationData();
  }, [countryCode, immunizationCode]);

  return { data, loading, error, latestRecord };
};

export default useVaccination;
