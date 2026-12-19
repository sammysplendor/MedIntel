import NewsCard from "./NewsCard";
import { useState, useEffect } from "react";
import { getHealthNews } from "../../api/newsApi";
import { ArrowRight, RefreshCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HealthNews = () => {
  const navigate = useNavigate();

  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      const newsArticles = await getHealthNews(3);

      console.log("Full newsApi response:", newsArticles);

      setNews(newsArticles.articles || []);
    };

    fetchNews();
  }, []);
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3>Global Health Intelligence</h3>
          <p>
            Latest outbreaks, medical breakthroughs, policy updates, and public
            health alerts from around the world.
          </p>
        </div>

        <button
          className="flex items-center justify-center gap-3 text-text-primary text-xl sm:text-2xl px-2 sm:px-6 cursor-pointer self-start sm:self-auto"
          onClick={() => window.location.reload()}
          title="Refresh News"
        >
          <RefreshCcw className="w-5 h-5 sm:w-7 sm:h-7" /> Refresh
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {news?.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>

      <div>
        <button
          className="w-full rounded-xl border border-border text-2xl text-text-primary hover:bg-primary p-4 cursor-pointer"
          onClick={() => navigate("/Dashboard/Health_news")}
        >
          <span className="inline-flex items-center gap-4 animate-shift-right">
            More News <ArrowRight className="w-5 h-5 sm:w-7 sm:h-7" />
          </span>
        </button>
      </div>
    </section>
  );
};

export default HealthNews;
