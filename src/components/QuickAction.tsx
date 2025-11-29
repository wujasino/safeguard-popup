import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface QuickActionProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  variant?: "default" | "destructive";
}

export const QuickAction = ({ icon: Icon, label, onClick, variant = "default" }: QuickActionProps) => {
  return (
    <Button
      onClick={onClick}
      variant={variant === "destructive" ? "destructive" : "secondary"}
      className="w-full justify-start gap-3 h-auto py-3 px-4"
    >
      <Icon className="w-4 h-4" strokeWidth={2} />
      <span className="text-sm">{label}</span>
    </Button>
  );
};
