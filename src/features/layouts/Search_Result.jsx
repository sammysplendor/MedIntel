import styles from "../../styles/features styles/Countries.module.css";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useSearchResults } from "@/hooks/useSearchResults";
import CountrySearchResults from "@/components/searchResultComponents/countrySearchResults";
import IndicatorSearchResults from "@/components/searchResultComponents/IndicatorSearchResults";
import NewsSearchResults from "@/components/searchResultComponents/NewsSearchResults";
import { Separator } from "@/components/ui/separator";

const SeachResult = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");

  const [activeTab, setActiveTab] = useState("all");

  const { countries, indicators, news, tabs, isLoading } =
    useSearchResults(query);

  return (
    <main className="mainContent">
      {/* HEADER */}
      <section className={styles.pageHeader}>
        <h1>Search Results</h1>
        <p>
          Find health information, explore global health indicators, discover
          countries and stay informed with the latest health news.
        </p>
      </section>

      {/* SEARCH CATEGORIES */}
      <section>
        <h3 className="mb-8 wrap-break-word">
          Showing results for <strong className="text-primary">{query}</strong>
        </h3>
        <div className="flex items-center gap-8 sm:gap-16 overflow-x-auto">
          {tabs.map((tab) => (
            <Button
              key={tab.value}
              variant={activeTab === tab.value ? "default" : "outline"}
              onClick={() => setActiveTab(tab.value)}
              className="text-xl sm:text-2xl rounded-full text-white p-4 sm:p-8 cursor-pointer"
            >
              {tab.label}
            </Button>
          ))}
        </div>
      </section>

      {/* SEARCH RESULTS DISPLAY */}
      {activeTab === "all" && (
        <>
          <CountrySearchResults countries={countries} isLoading={isLoading} />

          <Separator />

          <IndicatorSearchResults
            indicators={indicators}
            isLoading={isLoading}
          />

          <Separator />

          <NewsSearchResults news={news} isLoading={isLoading} />

          <Separator />
        </>
      )}

      {activeTab === "country" && (
        <CountrySearchResults countries={countries} isLoading={isLoading} />
      )}

      {activeTab === "indicators" && (
        <IndicatorSearchResults indicators={indicators} isLoading={isLoading} />
      )}

      {activeTab === "news" && (
        <>
          <NewsSearchResults news={news} isLoading={isLoading} />
          <br />
        </>
      )}
    </main>
  );
};

export default SeachResult;
