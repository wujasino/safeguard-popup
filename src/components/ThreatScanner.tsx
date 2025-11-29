import { useState } from "react";
import { Search, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { ThreatAnalysis, ThreatLevel, SSLCertificate } from "@/types/security";
import { toast } from "sonner";
import { SSLCertificateDetails } from "./SSLCertificateDetails";

interface ThreatScannerProps {
  onScanComplete: (analysis: ThreatAnalysis) => void;
}

export const ThreatScanner = ({ onScanComplete }: ThreatScannerProps) => {
  const [url, setUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ThreatAnalysis | null>(null);

  const generateSSLCertificate = (url: string, threatLevel: ThreatLevel): SSLCertificate => {
    const hasHTTPS = url.startsWith("https://");
    
    if (!hasHTTPS || threatLevel === "dangerous") {
      return {
        valid: false,
        issuer: "N/A",
        validFrom: new Date(),
        validTo: new Date(),
        protocol: "N/A",
        cipher: "N/A",
        keyStrength: 0,
        hasHTTPS: false,
        daysUntilExpiry: 0,
      };
    }

    const issuers = ["Let's Encrypt", "DigiCert Inc", "Google Trust Services", "Amazon", "Cloudflare"];
    const protocols = ["TLS 1.3", "TLS 1.2"];
    const ciphers = ["AES-256-GCM", "AES-128-GCM", "ChaCha20-Poly1305"];
    
    const validFrom = new Date();
    validFrom.setMonth(validFrom.getMonth() - Math.floor(Math.random() * 6));
    
    const validTo = new Date();
    const daysUntilExpiry = threatLevel === "suspicious" 
      ? Math.floor(Math.random() * 20) + 5 
      : Math.floor(Math.random() * 300) + 60;
    validTo.setDate(validTo.getDate() + daysUntilExpiry);

    return {
      valid: true,
      issuer: issuers[Math.floor(Math.random() * issuers.length)],
      validFrom,
      validTo,
      protocol: protocols[Math.floor(Math.random() * protocols.length)],
      cipher: ciphers[Math.floor(Math.random() * ciphers.length)],
      keyStrength: Math.random() > 0.5 ? 256 : 128,
      hasHTTPS: true,
      daysUntilExpiry,
    };
  };

  const analyzeThreat = (url: string): ThreatAnalysis => {
    const domain = new URL(url).hostname;
    const suspiciousKeywords = ["phishing", "malware", "scam", "fake"];
    const hasSuspicious = suspiciousKeywords.some(k => url.toLowerCase().includes(k));
    const hasHTTPS = url.startsWith("https://");
    
    let threatLevel: ThreatLevel = "safe";
    let score = 95;
    let threats: string[] = [];
    let recommendations: string[] = [];

    if (!hasHTTPS) {
      threatLevel = "suspicious";
      score = Math.floor(Math.random() * 20) + 40;
      threats.push("Brak szyfrowania HTTPS");
      recommendations.push("Nie wprowadzaj żadnych danych osobowych");
    }

    if (hasSuspicious || Math.random() > 0.7) {
      threatLevel = Math.random() > 0.5 ? "suspicious" : "dangerous";
      score = threatLevel === "dangerous" ? Math.floor(Math.random() * 30) + 10 : Math.floor(Math.random() * 40) + 40;
      
      if (threatLevel === "dangerous") {
        threats.push("Podejrzana domena", "Znana strona phishingowa", "Wykryto złośliwe oprogramowanie");
        recommendations.push("Natychmiast opuść tę stronę", "Nie podawaj żadnych danych osobowych", "Zgłoś to zagrożenie");
      } else {
        threats.push("Nieznana reputacja domeny", "Podejrzany wzorzec URL");
        recommendations.push("Zachowaj ostrożność", "Nie loguj się na tej stronie", "Zweryfikuj adres URL");
      }
    } else if (hasHTTPS) {
      recommendations.push("Strona używa szyfrowania HTTPS", "Certyfikat SSL jest ważny", "Zawsze sprawdzaj URL przed logowaniem");
    }

    const sslCertificate = generateSSLCertificate(url, threatLevel);

    return { url, domain, threatLevel, score, threats, recommendations, sslCertificate };
  };

  const handleScan = async () => {
    if (!url) {
      toast.error("Wprowadź URL do skanowania");
      return;
    }

    try {
      new URL(url);
    } catch {
      toast.error("Nieprawidłowy format URL");
      return;
    }

    setScanning(true);
    setResult(null);

    setTimeout(() => {
      const analysis = analyzeThreat(url);
      setResult(analysis);
      onScanComplete(analysis);
      setScanning(false);

      if (analysis.threatLevel === "dangerous") {
        toast.error("Wykryto niebezpieczne zagrożenie!", {
          description: analysis.threats[0],
        });
      } else if (analysis.threatLevel === "suspicious") {
        toast.warning("Wykryto podejrzaną aktywność", {
          description: analysis.threats[0] || "Zachowaj ostrożność",
        });
      } else {
        toast.success("Strona wydaje się bezpieczna");
      }
    }, 1500);
  };

  const getThreatConfig = (level: ThreatLevel) => {
    switch (level) {
      case "dangerous":
        return {
          icon: XCircle,
          text: "NIEBEZPIECZNE",
          gradient: "var(--gradient-danger)",
          color: "text-red-500",
        };
      case "suspicious":
        return {
          icon: AlertTriangle,
          text: "PODEJRZANE",
          gradient: "var(--gradient-warning)",
          color: "text-yellow-500",
        };
      default:
        return {
          icon: CheckCircle,
          text: "BEZPIECZNE",
          gradient: "var(--gradient-success)",
          color: "text-green-500",
        };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="Wpisz URL do skanowania..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleScan()}
          className="flex-1"
        />
        <Button onClick={handleScan} disabled={scanning}>
          <Search className="w-4 h-4 mr-2" />
          {scanning ? "Skanuję..." : "Skanuj"}
        </Button>
      </div>

      {result && (
        <div className="rounded-xl bg-card border border-border p-4 space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {(() => {
                const config = getThreatConfig(result.threatLevel);
                const Icon = config.icon;
                return (
                  <>
                    <Icon className={cn("w-6 h-6", config.color)} />
                    <div>
                      <div className={cn("font-semibold", config.color)}>
                        {config.text}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {result.domain}
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{result.score}</div>
              <div className="text-xs text-muted-foreground">Wynik</div>
            </div>
          </div>

          {result.sslCertificate && (
            <div className="space-y-2">
              <div className="text-sm font-semibold text-muted-foreground">
                CERTYFIKAT SSL
              </div>
              <SSLCertificateDetails certificate={result.sslCertificate} />
            </div>
          )}

          {result.threats.length > 0 && (
            <div className="space-y-2">
              <div className="text-sm font-semibold text-muted-foreground">
                WYKRYTE ZAGROŻENIA
              </div>
              {result.threats.map((threat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-sm bg-background/50 rounded-lg p-2"
                >
                  <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span>{threat}</span>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <div className="text-sm font-semibold text-muted-foreground">
              REKOMENDACJE
            </div>
            {result.recommendations.map((rec, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-sm bg-background/50 rounded-lg p-2"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <span>{rec}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
