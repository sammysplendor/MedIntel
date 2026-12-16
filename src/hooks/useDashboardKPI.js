import { useEffect, useState } from "react";
import {
  getCountries,
  getHealthExpenditure,
  getInfantMortality,
  getLifeExpectancy,
} from "../api/worldbankApi";

const useDashboardKPI = () => {
  const [KPIData, setKPIData] = useState({
    countries: [],
    lifeExpectancy: "",
    infantMortality: "",
    healthExpenditure: "",
  });

  useEffect(() => {
    const fetchAllKPIData = async () => {
      try {
        const [
          countriesResponse,
          lifeExpectancyResponse,
          infantMortalityResponse,
          healthExpenditureResponse,
        ] = await Promise.allSettled([
          getCountries(),
          getLifeExpectancy(),
          getInfantMortality(),
          getHealthExpenditure(),
        ]);

        console.log({
          countries: countriesResponse.total,
          lifeExpectancy: lifeExpectancyResponse,
          infantMortality: infantMortalityResponse,
          healthExpenditure: healthExpenditureResponse,
        });

        setKPIData({
          countries:
            countriesResponse.status === "fulfilled"
              ? countriesResponse.value.total
              : 0,

          lifeExpectancy:
            lifeExpectancyResponse.status === "fulfilled"
              ? lifeExpectancyResponse.value
              : [],

          infantMortality:
            infantMortalityResponse.status === "fulfilled"
              ? infantMortalityResponse.value
              : [],

          healthExpenditure:
            healthExpenditureResponse.status === "fulfilled"
              ? healthExpenditureResponse.value
              : [],
        });
      } catch (error) {
        console.error("Error in hook fetching all KPI data:", error);
        throw error;
      }
    };

    fetchAllKPIData();
  }, []);

  return { KPIData };
};

export default useDashboardKPI;
