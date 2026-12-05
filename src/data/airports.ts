export interface Plan {
  name: string;
  billingCycle: "monthly" | "yearly" | "biannual" | "weekly" | "free";
  price: number;
  currency: "USD" | "EUR" | "CNY";
  trafficGB: number | null; // null 表示官方不限流量 (Unlimited)
  multiplierNote?: string;
  deviceLimit?: string;
  verified: boolean;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: "commercial-vpn" | "proxy-airport";
  officialUrl?: string;
  affiliateUrl?: string;

  startingPrice?: number;
  currency?: string;
  billingNote?: string;

  plans: Plan[];

  protocols: string[];
  regions: string[];
  lineType: string;

  deviceLimit?: string;

  aiSupport?: string[];
  streamingSupport?: string[];

  advantages: string[];
  disadvantages: string[];

  suitableFor: string[];

  sources: string[];

  lastVerified?: string;

  testStatus: "tested" | "official-data" | "unverified";
}
