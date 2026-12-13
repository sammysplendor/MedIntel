import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const StatCard = ({
  title,
  value,
  unit,
  year,
  description,
  icon: Icon,
}) => {
  return (
    <Card className="bg-surface border border-border shadow-sm rounded-2xl">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-sm sm:text-lg font-medium text-muted-foreground">
          {title}
        </CardTitle>

        <div className="rounded-xl bg-primary/10 p-2.5">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-bold tracking-tight">
            {value}
          </span>

          {unit && (
            <span className="text-lg text-muted-foreground">{unit}</span>
          )}
        </div>

        <p className="mt-2 text-sm sm:text-lg text-muted-foreground">
          {description}
        </p>

        {year && (
          <Badge variant="secondary" className="mt-4">
            Reporting year: {year}
          </Badge>
        )}
      </CardContent>
    </Card>
  );
};
