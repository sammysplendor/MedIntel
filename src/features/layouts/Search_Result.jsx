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

  const { tabs } = useSearchResults(query);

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
        <h3 className="mb-8">
          Showing results for <strong className="text-primary">{query}</strong>
        </h3>
        <div className="flex items-center gap-8 sm:gap-16 overflow-x-auto">
          {tabs.map((tab) => (
            <Button
              key={tab.value}
              variant={activeTab === tab.value ? "default" : "outline"}
              onClick={() => setActiveTab(tab.value)}
              className="text-xl sm:text-2xl rounded-full text-white p-8"
            >
              {tab.label}
            </Button>
          ))}
        </div>
      </section>

      {/* SEARCH RESULTS DISPLAY */}
      <CountrySearchResults query={query} />

      <Separator />

      <IndicatorSearchResults query={query} />

      <Separator />

      <NewsSearchResults query={query} />

      <Separator />
    </main>
  );
};

export default SeachResult;
