import { useSearchResults } from "@/hooks/useSearchResults";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import NewsCard from "../overviewComponents/NewsCard";
import { Newspaper } from "lucide-react";

const NewsSearchResults = ({ query }) => {
  const { news, isLoading } = useSearchResults(query);

  return (
    <section className="w-full flex flex-col gap-6">
      <div>
        <h3 className="text-text-primary">Health News ({news?.length})</h3>
        <p className="text-text-secondary">
          Discover the latest health stories, medical breakthroughs and public
          health developments from around the world.
        </p>
      </div>

      <div>
        {isLoading ? (
          <p className="text-center text-4xl mt-16">
            Loading News Results. Please wait...
          </p>
        ) : news?.length > 0 ? (
          <div className="flex flex-col justify-center gap-4">
            {news.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          // ----- Empty State ----- //
          <Card className="bg-surface border border-border p-6 w-full">
            <CardHeader>
              <CardTitle className="flex justify-center items-center w-full mb-4">
                <span className="p-2 sm:p-4 rounded-full bg-surface-hover text-primary">
                  <Newspaper className="w-5 h-5 sm:w-6 sm:h-6" />
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardTitle className="text-2xl sm:text-3xl mb-4">
                No matching indicators
              </CardTitle>
              <CardDescription className="text-lg sm:text-xl">
                We couldn't find any health indicators matching your search. Try
                a different health metric or keyword.
              </CardDescription>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
};

export default NewsSearchResults;
