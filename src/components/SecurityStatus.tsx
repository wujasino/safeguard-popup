import { Shield, ShieldCheck, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface SecurityStatusProps {
  status: "protected" | "scanning" | "warning";
  threatsBlocked: number;
}

export const SecurityStatus = ({ status, threatsBlocked }: SecurityStatusProps) => {
  const statusConfig = {
    protected: {
      icon: ShieldCheck,
      text: "Jesteś chroniony",
      gradient: "var(--gradient-success)",
      animation: "",
    },
    scanning: {
      icon: Shield,
      text: "Skanowanie...",
      gradient: "var(--gradient-primary)",
      animation: "animate-pulse-glow",
    },
    warning: {
      icon: ShieldAlert,
      text: "Wykryto zagrożenie",
      gradient: "var(--gradient-danger)",
      animation: "animate-pulse",
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-card p-6 border border-border">
      <div className="absolute inset-0 opacity-10" style={{ background: config.gradient }} />
      
      <div className="relative z-10 flex flex-col items-center text-center gap-4">
        <div className={cn("relative", config.animation)}>
          <Icon className="w-16 h-16 text-primary" strokeWidth={1.5} />
          <div className="absolute inset-0 blur-xl opacity-50" style={{ background: config.gradient }} />
        </div>
        
        <div>
          <h2 className="text-2xl font-bold mb-1">{config.text}</h2>
          <p className="text-sm text-muted-foreground">
            Zablokowano <span className="text-primary font-semibold">{threatsBlocked}</span> zagrożeń
          </p>
        </div>
      </div>
    </div>
  );
};
