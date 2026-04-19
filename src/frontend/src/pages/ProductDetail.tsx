import { SpecTable } from "@/components/ui/SpecTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowRight, CheckCircle, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useProduct } from "../hooks/useBackend";
import type { Product } from "../types";

const COLOR_SWATCH: Record<string, string> = {
  Black: "#1a1a1a",
  Red: "#c0392b",
  Green: "#27ae60",
  Amber: "#e67e22",
  Blue: "#2980b9",
  White: "#d5d5d5",
};

// Static fallback data with material composition added
const STATIC_PRODUCTS: Record<
  string,
  Product & { materialComposition?: string }
> = {
  "black-pvc-electrical-tape": {
    id: "black-pvc-electrical-tape",
    name: "Black PVC Electrical Tape",
    sku: "PM-BLK",
    description:
      "General-purpose black PVC insulation tape for primary insulation, phase identification, and harness bundling. Manufactured from premium-grade PVC compound with a rubber-based adhesive system that provides strong, clean removal.",
    voltageRating: "600V",
    temperatureRange: "-18°C to 105°C",
    width: "19mm",
    length: "20m",
    thickness: "0.18mm",
    colors: ["Black"],
    applications: [
      "Primary Insulation",
      "Phase Identification",
      "Wire Harness Bundling",
      "Cable Marking",
    ],
    certifications: ["UL 510", "CSA C22.2 No.197", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-black.dim_400x400.png",
    category: "Standard",
    featured: true,
    materialComposition: "Premium PVC backing, rubber-based adhesive",
  },
  "green-pvc-electrical-tape": {
    id: "green-pvc-electrical-tape",
    name: "Green PVC Electrical Tape",
    sku: "PM-GRN",
    description:
      "Earth/ground identification green PVC tape with UV resistance and broad temperature tolerance for indoor and outdoor installations. Stabilised PVC compound with acrylic adhesive ensures long-term performance.",
    voltageRating: "1000V",
    temperatureRange: "-40°C to 120°C",
    width: "19mm",
    length: "20m",
    thickness: "0.20mm",
    colors: ["Green"],
    applications: [
      "Earth / Ground Identification",
      "Outdoor Wiring",
      "UV-Exposed Installations",
      "High-Voltage Insulation",
    ],
    certifications: ["UL 510", "CE Marked", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-green.dim_400x400.png",
    category: "High Voltage",
    featured: true,
    materialComposition: "UV-stabilised PVC backing, acrylic adhesive",
  },
  "white-pvc-electrical-tape": {
    id: "white-pvc-electrical-tape",
    name: "White PVC Electrical Tape",
    sku: "PM-WHT",
    description:
      "Bright white PVC tape for neutral conductor identification, clean labeling, and color-coding compliance. Fade-resistant pigments maintain color integrity across ambient UV and temperature cycling.",
    voltageRating: "600V",
    temperatureRange: "-10°C to 90°C",
    width: "19mm",
    length: "20m",
    thickness: "0.15mm",
    colors: ["White"],
    applications: [
      "Neutral Conductor Identification",
      "Circuit Tracing",
      "Color Coding Compliance",
      "Panel Labeling",
    ],
    certifications: ["UL 510", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-black.dim_400x400.png",
    category: "Color Coded",
    featured: false,
    materialComposition: "Color-pigmented PVC backing, rubber-based adhesive",
  },
  "red-pvc-electrical-tape": {
    id: "red-pvc-electrical-tape",
    name: "Red PVC Electrical Tape",
    sku: "PM-RED",
    description:
      "Flame-retardant red PVC tape offering superior stretch and adhesion for irregular surfaces and tight radius bends. Self-extinguishing PVC formulation with consistent bond strength across temperature extremes.",
    voltageRating: "600V",
    temperatureRange: "-18°C to 105°C",
    width: "19mm",
    length: "20m",
    thickness: "0.20mm",
    colors: ["Red"],
    applications: [
      "Phase Identification (L2/B Phase)",
      "Flame-Retardant Insulation",
      "Cable Jointing",
      "Splicing",
    ],
    certifications: ["UL 510", "IEC 60454-3-1", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-red.dim_400x400.png",
    category: "Flame Retardant",
    featured: true,
    materialComposition: "FR-grade PVC backing, synthetic rubber adhesive",
  },
  "yellow-pvc-electrical-tape": {
    id: "yellow-pvc-electrical-tape",
    name: "Yellow PVC Electrical Tape",
    sku: "PM-YLW",
    description:
      "High-visibility yellow PVC tape for caution marking, phase identification, and safety color-coding applications. Fade-resistant pigments maintain vivid color integrity under UV exposure and temperature cycling.",
    voltageRating: "600V",
    temperatureRange: "-10°C to 90°C",
    width: "19mm",
    length: "20m",
    thickness: "0.15mm",
    colors: ["Yellow"],
    applications: [
      "Caution / Warning Marking",
      "Phase Identification",
      "Safety Color Coding",
      "Circuit Tracing",
    ],
    certifications: ["UL 510", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-black.dim_400x400.png",
    category: "Color Coded",
    featured: false,
    materialComposition: "Color-pigmented PVC backing, rubber-based adhesive",
  },
  "blue-pvc-electrical-tape": {
    id: "blue-pvc-electrical-tape",
    name: "Blue PVC Electrical Tape",
    sku: "PM-BLU",
    description:
      "Precision blue PVC tape for neutral/cold conductor identification, circuit tracing, and NFPA 70E color-coding compliance. Strong adhesive bond ensures reliable insulation across demanding electrical environments.",
    voltageRating: "600V",
    temperatureRange: "-10°C to 90°C",
    width: "19mm",
    length: "20m",
    thickness: "0.15mm",
    colors: ["Blue"],
    applications: [
      "Neutral Conductor Identification",
      "Phase Identification (L3/Y Phase)",
      "Color Coding Compliance",
      "Panel Labeling",
    ],
    certifications: ["UL 510", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-black.dim_400x400.png",
    category: "Color Coded",
    featured: false,
    materialComposition: "Color-pigmented PVC backing, rubber-based adhesive",
  },
};

// ─── Loading Skeleton ────────────────────────────────────────────────────────
function DetailSkeleton() {
  return (
    <div
      className="container mx-auto px-4 sm:px-6 lg:px-8 py-12"
      data-ocid="product_detail.loading_state"
    >
      <Skeleton className="h-5 w-52 mb-10" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <Skeleton className="aspect-square rounded-lg max-w-md" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-44 w-full rounded" />
          <div className="flex gap-3">
            <Skeleton className="h-11 w-40" />
            <Skeleton className="h-11 w-36" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
export function ProductDetail() {
  const { productId } = useParams({ strict: false }) as { productId: string };
  const { data: backendProduct, isLoading } = useProduct(productId);
  const staticProduct = STATIC_PRODUCTS[productId] ?? null;
  const product = backendProduct ?? staticProduct;

  if (isLoading) return <DetailSkeleton />;

  if (!product) {
    return (
      <div
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center"
        data-ocid="product_detail.error_state"
      >
        <h2 className="font-display text-2xl font-bold text-foreground mb-3">
          Product Not Found
        </h2>
        <p className="text-muted-foreground mb-6">
          The product you're looking for doesn't exist or has been discontinued.
        </p>
        <Link to="/products">
          <Button
            variant="outline"
            data-ocid="product_detail.back_to_products_button"
          >
            Back to Catalog
          </Button>
        </Link>
      </div>
    );
  }

  const materialComposition =
    (product as Product & { materialComposition?: string })
      .materialComposition ?? "PVC backing, rubber-based adhesive";

  const specs = [
    { label: "SKU", value: product.sku },
    { label: "Material Composition", value: materialComposition },
    { label: "Voltage Rating", value: product.voltageRating },
    { label: "Temp. Range", value: product.temperatureRange },
    { label: "Width", value: product.width },
    { label: "Roll Length", value: product.length },
    { label: "Thickness", value: product.thickness },
    { label: "Category", value: product.category },
  ];

  // Build productInterest string to pass via search params
  const productInterest = `${product.name} (${product.sku})`;

  return (
    <div data-ocid="product_detail.page">
      {/* Breadcrumb */}
      <section className="bg-card border-b border-border py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              to="/products"
              className="hover:text-foreground transition-colors"
            >
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium truncate max-w-[200px]">
              {product.name}
            </span>
          </div>
        </div>
      </section>

      {/* Main Product Section */}
      <section className="bg-background py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="bg-muted/30 border border-border rounded-lg flex items-center justify-center p-10 aspect-square max-w-md mx-auto w-full lg:max-w-none"
            >
              <img
                src={product.imageUrl}
                alt={product.name}
                className="max-h-64 w-auto object-contain"
              />
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
            >
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="secondary" className="font-mono text-xs">
                  {product.category}
                </Badge>
                {product.featured && (
                  <Badge className="bg-accent text-accent-foreground text-xs">
                    Featured
                  </Badge>
                )}
              </div>

              <p className="text-xs text-muted-foreground font-mono mb-1">
                {product.sku}
              </p>
              <h1 className="font-display text-3xl font-bold text-foreground mb-3 leading-tight">
                {product.name}
              </h1>

              {/* Key specs callout */}
              <div className="flex flex-wrap gap-4 mb-4 py-3 border-y border-border">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">
                    Voltage
                  </p>
                  <p className="font-mono font-bold text-foreground text-lg">
                    {product.voltageRating}
                  </p>
                </div>
                <div className="w-px bg-border" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">
                    Temp. Range
                  </p>
                  <p className="font-mono font-bold text-foreground text-lg">
                    {product.temperatureRange}
                  </p>
                </div>
                <div className="w-px bg-border" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">
                    Width
                  </p>
                  <p className="font-mono font-bold text-foreground text-lg">
                    {product.width}
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
                {product.description}
              </p>

              {/* Full Spec Table */}
              <div className="mb-6" data-ocid="product_detail.spec_table">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                  Technical Specifications
                </p>
                <SpecTable specs={specs} />
              </div>

              {/* Available Colors */}
              <div className="mb-6">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                  Available Colors
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <div
                      key={c}
                      className="flex items-center gap-2 bg-muted/30 border border-border rounded px-3 py-1.5"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-border shrink-0"
                        style={{ backgroundColor: COLOR_SWATCH[c] ?? "#888" }}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-foreground">
                        {c}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  search={{ productInterest }}
                  data-ocid="product_detail.request_quote_button"
                >
                  <Button
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 font-semibold"
                  >
                    Request a Quote <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link
                  to="/products"
                  data-ocid="product_detail.back_to_products_button"
                >
                  <Button size="lg" variant="outline">
                    Back to Catalog
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Applications & Certifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-border pt-10">
            {/* Use Cases / Applications */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-card border border-border rounded-lg p-6"
              data-ocid="product_detail.use_cases_section"
            >
              <h2 className="font-display text-base font-semibold text-foreground mb-4">
                Use Cases &amp; Applications
              </h2>
              <ul className="space-y-2.5">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    {app}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="bg-card border border-border rounded-lg p-6"
              data-ocid="product_detail.certifications_section"
            >
              <h2 className="font-display text-base font-semibold text-foreground mb-4">
                Certifications &amp; Compliance
              </h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {product.certifications.map((cert) => (
                  <Badge
                    key={cert}
                    variant="secondary"
                    className="font-mono text-xs px-3 py-1.5 h-auto"
                  >
                    {cert}
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All Pollymoon products undergo rigorous third-party testing.
                Certificates of conformance available upon request.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
