export interface DistributionLine {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  applications: string;
  formats: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface SupplyModel {
  id: string;
  index: string;
  title: string;
  description: string;
  detailLabel: string;
  detailValue: string;
  whatsappMessage: string;
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  icon: "FileText" | "TrendingDown" | "MessageCircle";
}
