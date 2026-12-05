import NewsCard from "./NewsCard";
import { useState, useEffect } from "react";
import { getHealthNews } from "../../api/newsApi";
import { ArrowRight } from "lucide-react";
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
      <div>
        <h3>Global Health Intelligence</h3>
        <p>
          Latest outbreaks, medical breakthroughs, policy updates, and public
          health alerts from around the world.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {news?.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>

      <div>
        <button
          className="w-full rounded-xl border border-border text-2xl text-text-primary hover:bg-primary p-4 cursor-pointer"
          onClick={() => navigate("/Health_News")}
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
