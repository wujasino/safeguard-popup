import { SecurityAlert } from "@/types/security";
import { SecurityAlertItem } from "./SecurityAlertItem";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SecurityHistoryProps {
  alerts: SecurityAlert[];
}

export const SecurityHistory = ({ alerts }: SecurityHistoryProps) => {
  if (alerts.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p className="text-sm">Brak historii alertów</p>
        <p className="text-xs mt-1">Zeskanuj URL aby rozpocząć</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[300px] pr-4">
      <div className="space-y-2">
        {alerts.map((alert) => (
          <SecurityAlertItem key={alert.id} alert={alert} />
        ))}
      </div>
    </ScrollArea>
  );
};
