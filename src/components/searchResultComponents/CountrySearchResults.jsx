import { useSearchResults } from "@/hooks/useSearchResults";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Globe } from "lucide-react";

const CountrySearchResults = ({ query }) => {
  const { countries, isLoading } = useSearchResults(query);

  return (
    <section className="w-full border border-border flex flex-col gap-6">
      <div>
        <h3 className="text-text-primary">Countries ({countries.length})</h3>
        <p className="text-text-secondary mt-4">
          Explore countries and discover their health statistics and development
          indicators.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {isLoading ? (
          <p className="text-center text-4xl mt-16">
            Loading Country Results...
          </p>
        ) : (
          <div>
            {countries.map((country) => (
              <Card key={country.id || country.iso2Code}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-start gap-8">
                    <span className="p-4 sm:p-6 rounded-full bg-surface-hover text-primary">
                      <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>{" "}
                    {country.name}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <CardDescription>{country.region.value}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CountrySearchResults;
