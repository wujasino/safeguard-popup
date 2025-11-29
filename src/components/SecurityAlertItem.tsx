import { AlertTriangle, Shield, XCircle } from "lucide-react";
import { SecurityAlert } from "@/types/security";
import { cn } from "@/lib/utils";

interface SecurityAlertItemProps {
  alert: SecurityAlert;
}

export const SecurityAlertItem = ({ alert }: SecurityAlertItemProps) => {
  const getIcon = () => {
    switch (alert.threatLevel) {
      case "dangerous":
        return XCircle;
      case "suspicious":
        return AlertTriangle;
      default:
        return Shield;
    }
  };

  const getColor = () => {
    switch (alert.threatLevel) {
      case "dangerous":
        return "text-red-500";
      case "suspicious":
        return "text-yellow-500";
      default:
        return "text-green-500";
    }
  };

  const Icon = getIcon();
  const timeAgo = Math.floor((Date.now() - alert.timestamp.getTime()) / 60000);

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border hover:bg-accent/50 transition-colors">
      <Icon className={cn("w-5 h-5 mt-0.5 flex-shrink-0", getColor())} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="font-medium text-sm truncate">{alert.domain}</div>
          {alert.blocked && (
            <div className="text-xs bg-red-500/10 text-red-500 px-2 py-0.5 rounded-full flex-shrink-0">
              Zablokowane
            </div>
          )}
        </div>
        <div className="text-xs text-muted-foreground truncate mb-1">
          {alert.url}
        </div>
        {alert.threats.length > 0 && (
          <div className="text-xs text-muted-foreground">
            {alert.threats[0]}
          </div>
        )}
        <div className="text-xs text-muted-foreground mt-1">
          {timeAgo === 0 ? "Teraz" : `${timeAgo} min temu`}
        </div>
      </div>
    </div>
  );
};
