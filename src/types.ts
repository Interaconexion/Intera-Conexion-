export interface ReferencePresentation {
  label: string;
  container: string;
  closure: string;
  segment: string;
}

export interface LineReference {
  id: string;
  name: string;
  description: string;
  formats: string;
  whatsappMessage: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  tagline?: string;
  fullDescription?: string;
  usageMode?: string;
  storage?: string;
  precautions?: string;
  keyIngredients?: string[];
  aromas?: string[];
  aromasNote?: string;
  presentations?: ReferencePresentation[];
}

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
  imageFit?: "cover" | "contain";
  whatsappMessage: string;
  references: LineReference[];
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
