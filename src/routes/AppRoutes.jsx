import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../features/layouts/Dashboard";
import Overview from "../features/layouts/Overview";
import Health_Analytics from "../features/layouts/Health_Analytics";
import Countries from "../features/layouts/Countries";
import CountryDetails from "../features/layouts/CountryDetails";
import Vaccinations from "../features/layouts/Vaccinations";
import Health_News from "../features/layouts/Health_News";
import SeachResult from "@/features/layouts/Search_Result";
import { Toaster } from "sonner";
import WelcomeScreen from "@/features/WelcomeScreen";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />

        <Route path="/Dashboard" element={<MainLayout />}>
          <Route index element={<Overview />} />
          <Route path="Health_Analytics" element={<Health_Analytics />} />
          <Route path="Countries" element={<Countries />} />
          <Route path="Countries/:countryCode" element={<CountryDetails />} />
          <Route path="Vaccinations" element={<Vaccinations />} />
          <Route path="Health_News" element={<Health_News />} />
          <Route path="Search_Result" element={<SeachResult />} />
        </Route>
      </Routes>

      <Toaster position="bottom-right" richColors />
    </BrowserRouter>
  );
};

export default AppRoutes;
