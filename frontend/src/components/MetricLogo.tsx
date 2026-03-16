import clsx from "clsx";
import metricLogo from "@/assets/metric-logo.svg";

export function MetricLogo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <img
      src={metricLogo}
      alt="METRIC"
      className={clsx(compact ? "h-6 w-auto" : "h-7 w-auto", className)}
    />
  );
}
