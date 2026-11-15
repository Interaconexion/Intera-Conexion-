export interface Product {
  id: string;
  name: string;
  category: "gastronomia" | "limpieza" | "grooming" | "industria";
  sectorName: string;
  description: string;
  benefits: string[];
  image: string;
  origin: string;
  packaging: string;
  minOrder: string;
  technicalSpecs?: { label: string; value: string }[];
  priceEstimate?: { pricePerUnit: number; unitName: string };
  isAvailable: boolean;
}

export interface Category {
  id: "gastronomia" | "limpieza" | "grooming" | "industria";
  name: string;
  shortName: string;
  description: string;
  tagline: string;
  icon: string;
}

export interface QuoteRequest {
  companyName: string;
  contactName: string;
  sector: string;
  phone: string;
  email: string;
  product: string;
  quantity: number;
  unit: string;
  notes?: string;
}
