import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { cn } from "@/utils/cn";

interface StatsCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  tone?: "accent" | "flame";
}

export function StatsCard({ title, value, description, icon: Icon, tone = "accent" }: StatsCardProps) {
  return (
    <Card className="min-h-[152px]">
      <CardHeader className="border-b-0 pb-1">
        <div>
          <CardDescription className="uppercase tracking-[0.08em]">{title}</CardDescription>
          <CardTitle className="mt-3 text-[30px] tracking-[-0.04em]">{value}</CardTitle>
        </div>
        <Badge variant={tone === "accent" ? "accent" : "danger"} className="h-fit">
          <Icon className="h-3.5 w-3.5" />
        </Badge>
      </CardHeader>
      <CardContent className="pt-0">
        <p className={cn("text-[13px] leading-6 text-secondary")}>{description}</p>
      </CardContent>
    </Card>
  );
}
