import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number | string;
  trend?: "up" | "down" | "neutral";
}

export const StatCard = ({ icon: Icon, label, value, trend = "neutral" }: StatCardProps) => {
  const trendColors = {
    up: "text-success",
    down: "text-destructive",
    neutral: "text-muted-foreground",
  };

  return (
    <div className="bg-secondary rounded-xl p-4 border border-border hover:border-primary/50 transition-all duration-300">
      <div className="flex items-start justify-between mb-2">
        <Icon className="w-5 h-5 text-primary" strokeWidth={2} />
      </div>
      
      <div className="space-y-1">
        <p className={`text-2xl font-bold ${trendColors[trend]}`}>{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
};
