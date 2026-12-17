import styles from "../../styles/features styles/Countries.module.css";
import { useEffect, useState } from "react";
import { getHealthNews } from "../../api/newsApi";
import NewsCard from "../../components/overviewComponents/NewsCard";
import Footer from "../../components/Footer";
import { RefreshCcw } from "lucide-react";

const Health_News = () => {
  const [healthNews, setHealthNews] = useState([]);
  const [isLoading, setIsloading] = useState(true);

  useEffect(() => {
    const fetchHealthNews = async () => {
      setIsloading(true);

      const newsData = await getHealthNews(10);

      console.log("HEALTH NEWS API RESPOSE:", newsData);

      setHealthNews(newsData.articles || []);
      setIsloading(false);
    };

    fetchHealthNews();
  }, []);

  return (
    <div className="mainContent">
      <section className={styles.pageHeader}>
        <h1>Health News</h1>
        <p>Latest developments in global health and medicine.</p>
        <span className="mt-8 py-2 px-4 bg-surface rounded-full border border-text-secondary w-fit">
          <small className="text-text-primary">Source: </small>
          <small className="text-text-secondary">GNews</small>
        </span>
      </section>

      {/* ===== NEWS SECTION ===== */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3>Latest Health News</h3>
          <button
            className="flex items-center justify-center gap-3 text-text-primary text-xl sm:text-2xl px-2 sm:px-6 cursor-pointer self-start sm:self-auto"
            onClick={() => window.location.reload()}
            title="Refresh News"
          >
            <RefreshCcw className="w-5 h-5 sm:w-7 sm:h-7" /> Refresh
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {isLoading ? (
            <p className="text-text-secondary text-center py-8 text-3xl">
              Loading Health News...
            </p>
          ) : (
            healthNews?.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))
          )}
        </div>
      </section>

      {/* ==== FOOTER ==== */}
      <Footer />
    </div>
  );
};

export default Health_News;
