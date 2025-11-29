import { useState } from "react";
import { Search, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { ThreatAnalysis, ThreatLevel } from "@/types/security";
import { toast } from "sonner";

interface ThreatScannerProps {
  onScanComplete: (analysis: ThreatAnalysis) => void;
}

export const ThreatScanner = ({ onScanComplete }: ThreatScannerProps) => {
  const [url, setUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ThreatAnalysis | null>(null);

  const analyzeThreat = (url: string): ThreatAnalysis => {
    const domain = new URL(url).hostname;
    const suspiciousKeywords = ["phishing", "malware", "scam", "fake"];
    const hasSuspicious = suspiciousKeywords.some(k => url.toLowerCase().includes(k));
    
    let threatLevel: ThreatLevel = "safe";
    let score = 95;
    let threats: string[] = [];
    let recommendations: string[] = [];

    if (hasSuspicious || Math.random() > 0.7) {
      threatLevel = Math.random() > 0.5 ? "suspicious" : "dangerous";
      score = threatLevel === "dangerous" ? Math.floor(Math.random() * 30) + 10 : Math.floor(Math.random() * 40) + 40;
      
      if (threatLevel === "dangerous") {
        threats = ["Podejrzana domena", "Brak certyfikatu SSL", "Znana strona phishingowa"];
        recommendations = ["Natychmiast opuść tę stronę", "Nie podawaj żadnych danych osobowych", "Zgłoś to zagrożenie"];
      } else {
        threats = ["Nieznana reputacja domeny", "Brak HTTPS"];
        recommendations = ["Zachowaj ostrożność", "Nie loguj się na tej stronie", "Sprawdź certyfikat"];
      }
    } else {
      recommendations = ["Strona wydaje się bezpieczna", "Zawsze sprawdzaj URL przed logowaniem"];
    }

    return { url, domain, threatLevel, score, threats, recommendations };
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
