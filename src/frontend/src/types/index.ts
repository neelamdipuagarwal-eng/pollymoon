export type InquiryStatus = "Pending" | "Reviewed" | "Quoted" | "Closed";

export interface Product {
  id: string;
  name: string;
  sku: string;
  description: string;
  voltageRating: string;
  temperatureRange: string;
  width: string;
  length: string;
  thickness: string;
  colors: string[];
  applications: string[];
  certifications: string[];
  imageUrl: string;
  category: string;
  featured: boolean;
}

export interface Inquiry {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  productInterest: string;
  message: string;
  status: InquiryStatus;
  notes: string[];
  createdAt: bigint;
  updatedAt: bigint;
}

export interface InquiryFormData {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  productInterest: string;
  message: string;
}
