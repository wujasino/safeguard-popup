export type ThreatLevel = "safe" | "suspicious" | "dangerous";

export interface SecurityAlert {
  id: string;
  url: string;
  domain: string;
  threatLevel: ThreatLevel;
  threats: string[];
  timestamp: Date;
  blocked: boolean;
}

export interface ThreatAnalysis {
  url: string;
  domain: string;
  threatLevel: ThreatLevel;
  score: number;
  threats: string[];
  recommendations: string[];
}
