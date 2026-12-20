import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { ArrowRight, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const CountrySearchResults = ({ countries, isLoading }) => {
  return (
    <section className="w-full flex flex-col gap-6">
      <div>
        <h3 className="text-text-primary">Countries ({countries.length})</h3>
        <p className="text-text-secondary">
          Explore countries and discover their health statistics and development
          indicators.
        </p>
      </div>

      <div>
        {isLoading ? (
          <p className="text-center text-4xl mt-16">
            Loading Country Results. Please wait...
          </p>
        ) : countries.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-6 p-4">
            {countries.map((country) => (
              <Card
                key={country.id || country.iso2Code}
                className="bg-surface border hover:border-primary p-4 sm:p-6"
              >
                <CardHeader>
                  <CardTitle className="flex items-center justify-start gap-4 sm:gap-8 text-xl sm:text-2xl">
                    <span className="p-2 sm:p-4 rounded-full bg-surface-hover text-primary">
                      <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>{" "}
                    {country.name} ({country.id})
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-lg sm:text-xl text-text-secondary">
                    Region: {country.region.value}
                  </CardDescription>
                  <Link
                    to={`/Dashboard/Countries/${country.id}`}
                    className="group inline-block"
                  >
                    <CardAction className="mt-6 text-text-primary hover:text-primary text-xl w-full flex justify-start items-center gap-4 transition-transform duration-200 ease-out group-hover:translate-x-1.5">
                      Explore health data of {country.name}{" "}
                      <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 ease-out group-hover:translate-x-1" />
                    </CardAction>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          // ----- Empty State ----- //
          <Card className="bg-surface border border-border p-6 w-full">
            <CardHeader>
              <CardTitle className="flex justify-center items-center w-full mb-4">
                <span className="p-2 sm:p-4 rounded-full bg-surface-hover text-primary">
                  <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardTitle className="text-2xl sm:text-3xl mb-4">
                No matching countries
              </CardTitle>
              <CardDescription className="text-lg sm:text-xl">
                We couldn't find a country matching your search. Try another
                country name.
              </CardDescription>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
};

export default CountrySearchResults;
