import type { backendInterface, Product, InquiryPublic, InquiryStatus, ProductId, InquiryId } from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

const sampleProducts: Product[] = [
  {
    id: BigInt(1),
    name: "PollymoonWrap HV-20",
    color: "Black",
    description: "High-voltage PVC electrical insulation tape designed for industrial and commercial applications.",
    voltageRating: "600V",
    temperatureRange: "-18°C to 105°C",
    width: "19mm",
    materialComposition: "PVC with rubber adhesive",
    useCases: ["Wire insulation", "Cable bundling", "Electrical splicing"],
    certifications: ["UL Listed", "CSA Certified", "RoHS Compliant"],
  },
  {
    id: BigInt(2),
    name: "PollymoonFlex FR-15",
    color: "Red",
    description: "Flame-retardant PVC tape for critical electrical applications requiring maximum safety.",
    voltageRating: "600V",
    temperatureRange: "-18°C to 105°C",
    width: "19mm",
    materialComposition: "FR-PVC with acrylic adhesive",
    useCases: ["Phase identification", "Fire-resistant wrapping", "Panel wiring"],
    certifications: ["UL 510", "IEC 60454", "RoHS Compliant"],
  },
  {
    id: BigInt(3),
    name: "PollymoonPro XT-30",
    color: "Green",
    description: "Extended-temperature range PVC tape for extreme environment industrial use.",
    voltageRating: "1000V",
    temperatureRange: "-40°C to 130°C",
    width: "25mm",
    materialComposition: "Cross-linked PVC with high-tack adhesive",
    useCases: ["Motor lead insulation", "Transformer winding", "Outdoor installations"],
    certifications: ["UL Listed", "VDE Approved", "CE Marked"],
  },
];

const sampleInquiries: InquiryPublic[] = [
  {
    id: BigInt(1),
    name: "John Martinez",
    email: "j.martinez@contractorsupply.com",
    company: "Martinez Electrical Contractors",
    message: "We need bulk pricing on HV-20 black tape for a commercial project.",
    productInterest: "PollymoonWrap HV-20",
    status: "new" as unknown as InquiryStatus,
    timestamp: BigInt(Date.now()),
    internalNotes: "",
  },
  {
    id: BigInt(2),
    name: "Sarah Chen",
    email: "s.chen@industrialtech.com",
    company: "IndustrialTech Solutions",
    message: "Looking for FR-rated tapes for a data center installation. Need 5000 units.",
    productInterest: "PollymoonFlex FR-15",
    status: "contacted" as unknown as InquiryStatus,
    timestamp: BigInt(Date.now() - 86400000),
    internalNotes: "Followed up via email on 2026-04-18",
  },
];

export const mockBackend: backendInterface = {
  addAdmin: async (_newAdmin: Principal): Promise<void> => {},
  addInquiryNote: async (_id: InquiryId, _note: string): Promise<boolean> => true,
  addProduct: async (_input): Promise<ProductId> => BigInt(4),
  deleteProduct: async (_id: ProductId): Promise<boolean> => true,
  getProduct: async (id: ProductId): Promise<Product | null> => {
    return sampleProducts.find(p => p.id === id) ?? null;
  },
  isAdmin: async (_principal: Principal): Promise<boolean> => false,
  listAdmins: async (): Promise<Principal[]> => [],
  listInquiries: async (): Promise<InquiryPublic[]> => sampleInquiries,
  listProducts: async (): Promise<Product[]> => sampleProducts,
  removeAdmin: async (_target: Principal): Promise<void> => {},
  submitInquiry: async (_input): Promise<InquiryId> => BigInt(3),
  updateInquiryStatus: async (_id: InquiryId, _status: InquiryStatus): Promise<boolean> => true,
  updateProduct: async (_id: ProductId, _input): Promise<boolean> => true,
};
