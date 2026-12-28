import { Card, CardContent } from "@/components/ui/card";
import { useTranslations } from "next-intl";

interface Props {
  value: string;
  subtitle?: string;
}

export const MarketValueCard = ({
  value,
  subtitle = "Latest Value",
}: Props) => {
  const t = useTranslations("common");

  return (
    <Card className="w-full max-w-72 bg-primary text-primary-foreground shadow-md lg:max-w-54">
      <CardContent className="flex h-full flex-col items-center justify-center gap-2 p-2">
        <p className="text-xs uppercase tracking-widest opacity-80">
          {t("labels.marketValue")}
        </p>

        <p className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight">{value}</p>

        <p className="text-xs opacity-70">{subtitle}</p>
      </CardContent>
    </Card>
  );
};
