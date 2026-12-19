import { Link } from "react-router-dom";
import { StatCard } from "@/components/countryDetailsComponents/StatCard";
import { CountryDetailsSkeleton } from "@/components/countryDetailsComponents/Skeleton";
import { ArrowLeft, Globe, MapPin, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import { useCountryDetails } from "@/hooks/useCountryDetails";
import ErrorState from "@/components/countryDetailsComponents/ErrorState";
import IndicatorsTable from "@/components/countryDetailsComponents/IndicatorsTable";

const CountryDetails = () => {
  const {
    countryData,
    countryCode,
    countryInfo,
    error,
    isLoading,
    statistics,
  } = useCountryDetails();

  // ===== ERROR STATE =====

  if (error && !isLoading) {
    return <ErrorState error={error} isLoading={isLoading} />;
  }

  // ===== PAGE =====
  return (
    <main className="mainContent min-h-screen">
      {/* ===== BACK NAVIGATION ===== */}

      <div className="mb-6 flex justify-start">
        <Button
          variant="ghost"
          nativeButton={false}
          render={<Link to="/Dashboard/Countries" />}
          className="self-start p-4 hover:bg-transparent text-lg sm:text-xl rounded-xl flex justify-start items-center gap-2"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Back to Countries
        </Button>
      </div>

      {isLoading ? (
        <CountryDetailsSkeleton />
      ) : (
        <div className="space-y-8 sm:space-y-10">
          {/* ===== COUNTRY HEADER ===== */}

          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-bold tracking-tight">
                    {countryData?.name}
                  </h1>

                  <Badge variant="outline" className="text-sm sm:text-lg">
                    {countryCode}
                  </Badge>
                </div>

                <p className="max-w-4xl sm:w-full">
                  A comprehensive overview of {countryData?.name}'s health
                  indicators, population statistics, and healthcare expenditure.
                </p>
              </div>

              <Badge className="w-fit flex items-center gap-2 p-3 text-sm sm:text-lg">
                <Globe className="h-4 w-4 sm:h-5 sm:w-5" />
                Country Profile
              </Badge>
            </div>

            {/* COUNTRY METADATA */}

            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
              {countryInfo?.region?.value && (
                <div className="flex items-center gap-2 text-sm sm:text-lg text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {countryInfo.region.value}
                </div>
              )}

              {countryInfo?.capitalCity && (
                <div className="flex items-center justify-center gap-2 text-sm sm:text-lg text-muted-foreground">
                  <Globe className="h-4 w-4" />
                  Capital: {countryInfo.capitalCity}
                </div>
              )}

              {countryInfo?.incomeLevel?.value && (
                <Badge variant="secondary" className="text-sm sm:text-lg">
                  {countryInfo.incomeLevel.value}
                </Badge>
              )}
            </div>
          </section>

          {/* ===== KEY HEALTH STATISTICS ===== */}

          <section className="space-y-4">
            <div>
              <h4>Key Health Statistics</h4>

              <p className="text-sm sm:text-lg mt-1">
                An overview of the country's latest reported health data.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {statistics.map((stat) => (
                <StatCard key={stat.title} {...stat} />
              ))}
            </div>
          </section>

          {/* ===== HEALTH INDICATORS TABLE ===== */}

          <section className="space-y-4">
            <div>
              <h4>Healthcare Performance</h4>

              <p className="text-sm sm:text-lg mt-1">
                Detailed breakdown of available health indicators.
              </p>
            </div>

            <IndicatorsTable />
          </section>

          {/* ===== ANALYTICS CTA ===== */}

          <section>
            <Card className="rounded-2xl border-primary/20 bg-primary/5">
              <CardContent className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />

                    <h5 className="font-semibold">Explore Health Analytics</h5>
                  </div>

                  <p className="max-w-xl text-lg">
                    Explore global health indicators, compare trends, and gain
                    deeper insights into healthcare outcomes.
                  </p>
                </div>

                <Button
                  nativeButton={false}
                  render={<Link to="/Dashboard/Health_Analytics" />}
                  className="w-full sm:w-fit text-sm sm:text-lg p-4"
                >
                  View Analytics
                </Button>
              </CardContent>
            </Card>
          </section>
        </div>
      )}

      {/* ===== FOOTER ===== */}

      <div className="mt-12">
        <Footer />
      </div>
    </main>
  );
};

export default CountryDetails;
