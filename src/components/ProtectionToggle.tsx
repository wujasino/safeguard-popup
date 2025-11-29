import { Switch } from "@/components/ui/switch";
import { LucideIcon } from "lucide-react";

interface ProtectionToggleProps {
  icon: LucideIcon;
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}

export const ProtectionToggle = ({
  icon: Icon,
  label,
  description,
  enabled,
  onToggle,
}: ProtectionToggleProps) => {
  return (
    <div className="flex items-center justify-between p-4 bg-secondary rounded-xl border border-border hover:border-primary/30 transition-all duration-300">
      <div className="flex items-start gap-3 flex-1">
        <div className="mt-0.5">
          <Icon className="w-5 h-5 text-primary" strokeWidth={2} />
        </div>
        <div className="flex-1">
          <p className="font-medium text-sm mb-0.5">{label}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
      
      <Switch checked={enabled} onCheckedChange={onToggle} />
    </div>
  );
};
