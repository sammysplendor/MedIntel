import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCountryDetails } from "@/hooks/useCountryDetails";

const IndicatorsTable = () => {
  const { statistics } = useCountryDetails();

  return (
    <Card className="bg-surface rounded-2xl overflow-hidden border border-border">
      <CardHeader>
        <CardTitle className="text-xl sm:text-2xl">Health Indicators</CardTitle>

        <CardDescription className="text-lg">
          Latest available observations from the World Bank.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-0 pb-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm sm:text-lg">
            <thead className="bg-muted/50">
              <tr className="text-left">
                <th className="px-5 py-4 font-medium">Indicator</th>

                <th className="px-5 py-4 font-medium">Latest Value</th>

                <th className="px-5 py-4 font-medium whitespace-nowrap">
                  Reporting Year
                </th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {statistics.map((stat) => (
                <tr
                  key={stat.title}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <td className="px-5 py-4 font-medium whitespace-nowrap">
                    {stat.title}
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    {stat.value} {stat.unit}
                  </td>

                  <td className="px-5 py-4 text-muted-foreground">
                    {stat.year || "Not available"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default IndicatorsTable;
