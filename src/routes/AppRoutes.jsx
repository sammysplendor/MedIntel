import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../features/layouts/Dashboard";
import Overview from "../features/layouts/Overview";
import Health_Analytics from "../features/layouts/Health_Analytics";
import Countries from "../features/layouts/Countries";
import Vaccinations from "../features/layouts/Vaccinations";
import Health_news from "../features/layouts/Health_news";
import { Toaster } from "sonner";
import SeachResult from "@/features/layouts/Search_Result";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Overview />} />
          <Route path="Health_Analytics" element={<Health_Analytics />} />
          <Route path="Countries" element={<Countries />} />
          <Route path="Vaccinations" element={<Vaccinations />} />
          <Route path="Health_news" element={<Health_news />} />
          <Route path="Search_Result" element={<SeachResult />} />
        </Route>
      </Routes>

      <Toaster position="bottom-right" richColors />
    </BrowserRouter>
  );
};

export default AppRoutes;
