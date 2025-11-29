export type ThreatLevel = "safe" | "suspicious" | "dangerous";

export interface SSLCertificate {
  valid: boolean;
  issuer: string;
  validFrom: Date;
  validTo: Date;
  protocol: string;
  cipher: string;
  keyStrength: number;
  hasHTTPS: boolean;
  daysUntilExpiry: number;
}

export interface SecurityAlert {
  id: string;
  url: string;
  domain: string;
  threatLevel: ThreatLevel;
  threats: string[];
  timestamp: Date;
  blocked: boolean;
  sslCertificate?: SSLCertificate;
}

export interface ThreatAnalysis {
  url: string;
  domain: string;
  threatLevel: ThreatLevel;
  score: number;
  threats: string[];
  recommendations: string[];
  sslCertificate?: SSLCertificate;
}
