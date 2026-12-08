import styles from "../../styles/features styles/Countries.module.css";
import { searchHealthNews } from "@/api/searchApi";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const SeachResult = () => {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q");

  useEffect(() => {
    const fetchHealthNews = async () => {
      const news = await searchHealthNews(query);

      console.log("HEALTH NEWS:", news);
    };
    fetchHealthNews();
  }, [query]);

  return (
    <main className="mainContent">
      <section className={styles.pageHeader}>
        <h1>Search Results</h1>

        <p>
          Discover relevant healthcare news and insights from trusted sources.
        </p>
      </section>
    </main>
  );
};

export default SeachResult;
