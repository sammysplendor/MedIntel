import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import { Globe, RefreshCw } from "lucide-react";
import useCountriesDetails from "@/hooks/useCountriesDetails";

const ErrorState = () => {
  const { error } = useCountriesDetails();

  return (
    <main className="mainContent min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <Card className="w-full max-w-md rounded-2xl">
          <CardContent className="p-8 text-center space-y-4">
            <div className="mx-auto rounded-full bg-destructive/10 p-4 w-fit">
              <Globe className="h-7 w-7 text-destructive" />
            </div>

            <h2 className="text-xl font-semibold">
              Unable to load country data
            </h2>

            <p className="text-sm text-muted-foreground">{error}</p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={() => window.location.reload}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Try Again
              </Button>

              <Button variant="outline" asChild>
                <Link to="/Dashboard/Countries">Back to Countries</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </main>
  );
};

export default ErrorState;
