import { useSearchResults } from "@/hooks/useSearchResults";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Link } from "react-router-dom";
import { ChartNoAxesCombined, ArrowRight } from "lucide-react";

const IndicatorSearchResults = ({ query }) => {
  const { indicators, isLoading } = useSearchResults(query);

  return (
    <section className="w-full flex flex-col gap-6">
      <div>
        <h3 className="text-text-primary">
          Health Indicators ({indicators.length})
        </h3>
        <p className="text-text-secondary">
          Explore health metrics used to understand population health,
          healthcare performance and global health trends.
        </p>
      </div>

      <div>
        {isLoading ? (
          <p className="text-center text-4xl mt-16">
            Loading Indicator Results. Please wait...
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6 p-4">
            {indicators.map((indicator) => (
              <Card
                key={indicator.value}
                className="bg-surface border hover:border-primary p-6"
              >
                <CardHeader>
                  <CardTitle className="flex items-center justify-start gap-8 text-xl sm:text-2xl">
                    <span className="p-2 sm:p-4 rounded-full bg-surface-hover text-primary">
                      <ChartNoAxesCombined className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>{" "}
                    HEALTH INDICATOR
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <div>
                    <h4>{indicator.label}</h4>
                  </div>
                  <CardDescription className="text-lg sm:text-xl text-text-secondary my-4">
                    {indicator.description}
                  </CardDescription>
                  <div>
                    <small className="text-sm">Code: {indicator.code}</small>
                  </div>
                  <Link to="" className="group inline-block">
                    <CardAction className="mt-6 text-text-primary hover:text-primary text-xl w-full flex justify-start items-center gap-4 transition-transform duration-200 ease-out group-hover:translate-x-1.5">
                      Explore {indicator.label}{" "}
                      <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 ease-out group-hover:translate-x-1" />
                    </CardAction>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default IndicatorSearchResults;
