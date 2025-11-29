import { Shield, ShieldAlert, ShieldCheck, Calendar, Key, Lock } from "lucide-react";
import { SSLCertificate } from "@/types/security";
import { cn } from "@/lib/utils";

interface SSLCertificateDetailsProps {
  certificate: SSLCertificate;
}

export const SSLCertificateDetails = ({ certificate }: SSLCertificateDetailsProps) => {
  const getStatusConfig = () => {
    if (!certificate.hasHTTPS) {
      return {
        icon: ShieldAlert,
        text: "BRAK HTTPS",
        color: "text-red-500",
        bgColor: "bg-red-500/10",
      };
    }
    if (!certificate.valid) {
      return {
        icon: ShieldAlert,
        text: "CERTYFIKAT NIEWAŻNY",
        color: "text-red-500",
        bgColor: "bg-red-500/10",
      };
    }
    if (certificate.daysUntilExpiry < 30) {
      return {
        icon: ShieldAlert,
        text: "CERTYFIKAT WKRÓTCE WYGAŚNIE",
        color: "text-yellow-500",
        bgColor: "bg-yellow-500/10",
      };
    }
    return {
      icon: ShieldCheck,
      text: "CERTYFIKAT WAŻNY",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    };
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  if (!certificate.hasHTTPS) {
    return (
      <div className={cn("rounded-lg p-4 space-y-3", config.bgColor)}>
        <div className="flex items-center gap-2">
          <Icon className={cn("w-5 h-5", config.color)} />
          <span className={cn("font-semibold text-sm", config.color)}>
            {config.text}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          Strona nie używa szyfrowanego połączenia HTTPS. Twoje dane mogą być narażone na przechwycenie.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-card border border-border p-4 space-y-4">
      <div className="flex items-center gap-2">
        <Icon className={cn("w-5 h-5", config.color)} />
        <span className={cn("font-semibold text-sm", config.color)}>
          {config.text}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Shield className="w-3.5 h-3.5" />
            WYSTAWCA
          </div>
          <div className="text-sm font-medium">{certificate.issuer}</div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Lock className="w-3.5 h-3.5" />
            PROTOKÓŁ
          </div>
          <div className="text-sm font-medium">{certificate.protocol}</div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Key className="w-3.5 h-3.5" />
            SZYFROWANIE
          </div>
          <div className="text-sm font-medium">
            {certificate.cipher} ({certificate.keyStrength}-bit)
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            WAŻNOŚĆ
          </div>
          <div className="text-sm font-medium">
            {certificate.daysUntilExpiry} dni
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-border space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Ważny od:</span>
          <span className="font-medium">{formatDate(certificate.validFrom)}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Ważny do:</span>
          <span className={cn("font-medium", certificate.daysUntilExpiry < 30 && "text-yellow-500")}>
            {formatDate(certificate.validTo)}
          </span>
        </div>
      </div>
    </div>
  );
};
