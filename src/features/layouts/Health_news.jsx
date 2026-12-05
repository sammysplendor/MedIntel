import styles from "../../styles/features styles/Health_News.module.css";
import { useEffect, useState } from "react";
import { getHealthNews } from "../../api/newsApi";
import NewsCard from "../../components/overviewComponents/NewsCard";
import Footer from "../../components/Footer";

const Health_News = () => {
  const [healthNews, setHealthNews] = useState([]);

  useEffect(() => {
    const fetchHealthNews = async () => {
      const newsData = await getHealthNews(10);

      console.log("HEALTH NEWS API RESPOSE:", newsData);

      setHealthNews(newsData.articles || []);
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
        <div>
          <h3>Latest Health News</h3>
        </div>

        <div className="flex flex-col gap-4">
          {healthNews?.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* ==== FOOTER ==== */}
      <Footer />
    </div>
  );
};

export default Health_News;
