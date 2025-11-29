import { useState } from "react";
import { SecurityStatus } from "@/components/SecurityStatus";
import { StatCard } from "@/components/StatCard";
import { ProtectionToggle } from "@/components/ProtectionToggle";
import { QuickAction } from "@/components/QuickAction";
import { ThreatScanner } from "@/components/ThreatScanner";
import { SecurityHistory } from "@/components/SecurityHistory";
import {
  Globe,
  Lock,
  Eye,
  Cookie,
  Scan,
  Settings,
  AlertTriangle,
  Shield,
  History,
} from "lucide-react";
import { toast } from "sonner";
import { SecurityAlert, ThreatAnalysis } from "@/types/security";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  const [status] = useState<"protected" | "scanning" | "warning">("protected");
  const [adBlocker, setAdBlocker] = useState(true);
  const [antiTracking, setAntiTracking] = useState(true);
  const [cookieProtection, setCookieProtection] = useState(false);
  const [securityAlerts, setSecurityAlerts] = useState<SecurityAlert[]>([]);

  const handleScan = () => {
    toast.info("Rozpoczynam głębokie skanowanie...", {
      description: "To może potrwać kilka sekund",
    });
  };

  const handleSettings = () => {
    toast.info("Otwieranie ustawień...");
  };

  const handleScanComplete = (analysis: ThreatAnalysis) => {
    const newAlert: SecurityAlert = {
      id: Date.now().toString(),
      url: analysis.url,
      domain: analysis.domain,
      threatLevel: analysis.threatLevel,
      threats: analysis.threats,
      timestamp: new Date(),
      blocked: analysis.threatLevel === "dangerous",
    };
    setSecurityAlerts((prev) => [newAlert, ...prev]);
  };

  return (
    <div className="min-h-screen w-full max-w-md mx-auto p-4 pb-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Shield className="w-6 h-6 text-primary" strokeWidth={2} />
            <div className="absolute inset-0 blur-lg opacity-50 bg-primary" />
          </div>
          <h1 className="text-xl font-bold">Security Guard</h1>
        </div>
        <div className="text-xs text-muted-foreground">v2.1.0</div>
      </div>

      {/* Status */}
      <SecurityStatus status={status} threatsBlocked={1247} />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard icon={Globe} label="Strony" value="342" trend="neutral" />
        <StatCard icon={Lock} label="Bezpieczne" value="98%" trend="up" />
        <StatCard icon={AlertTriangle} label="Alerty" value="12" trend="down" />
      </div>

      {/* Protection Features */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground px-1 mb-3">
          FUNKCJE OCHRONY
        </h3>
        
        <ProtectionToggle
          icon={Eye}
          label="Blokada reklam"
          description="Blokuje natarczywe reklamy i pop-upy"
          enabled={adBlocker}
          onToggle={() => setAdBlocker(!adBlocker)}
        />
        
        <ProtectionToggle
          icon={Lock}
          label="Ochrona przed śledzeniem"
          description="Zapobiega gromadzeniu danych przez strony"
          enabled={antiTracking}
          onToggle={() => setAntiTracking(!antiTracking)}
        />
        
        <ProtectionToggle
          icon={Cookie}
          label="Zarządzanie cookies"
          description="Automatycznie odrzuca niepotrzebne ciasteczka"
          enabled={cookieProtection}
          onToggle={() => setCookieProtection(!cookieProtection)}
        />
      </div>

      {/* Threat Detection */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground px-1 mb-3">
          WYKRYWANIE ZAGROŻEŃ
        </h3>
        
        <Tabs defaultValue="scanner" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="scanner">
              <Scan className="w-4 h-4 mr-2" />
              Skanuj URL
            </TabsTrigger>
            <TabsTrigger value="history">
              <History className="w-4 h-4 mr-2" />
              Historia
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="scanner" className="space-y-4 mt-4">
            <ThreatScanner onScanComplete={handleScanComplete} />
          </TabsContent>
          
          <TabsContent value="history" className="mt-4">
            <SecurityHistory alerts={securityAlerts} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Quick Actions */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground px-1 mb-3">
          SZYBKIE AKCJE
        </h3>
        
        <QuickAction
          icon={Scan}
          label="Głębokie skanowanie"
          onClick={handleScan}
        />
        
        <QuickAction
          icon={Settings}
          label="Ustawienia zaawansowane"
          onClick={handleSettings}
        />
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-muted-foreground pt-2">
        <p>Ostatnia aktualizacja: 2 minuty temu</p>
      </div>
    </div>
  );
};

export default Index;
