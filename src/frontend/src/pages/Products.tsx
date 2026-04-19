import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Filter, LayoutGrid } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { useProducts } from "../hooks/useBackend";
import type { Product } from "../types";

// ─── Static seed data ──────────────────────────────────────────────────────
const STATIC_PRODUCTS: Product[] = [
  {
    id: "pollywrap-hv20",
    name: "PollyWrap HV-20",
    sku: "PM-HV20",
    description:
      "General-purpose high-voltage PVC insulation tape for primary insulation, phase identification, and harness bundling.",
    voltageRating: "600V",
    temperatureRange: "-18°C to 105°C",
    width: "19mm",
    length: "20m",
    thickness: "0.18mm",
    colors: ["Black", "Red", "Green", "Amber"],
    applications: ["Primary Insulation", "Phase ID", "Wire Harness"],
    certifications: ["UL 510", "CSA C22.2"],
    imageUrl: "/assets/generated/tape-black.dim_400x400.png",
    category: "Standard",
    featured: true,
  },
  {
    id: "pollyflex-fr15",
    name: "PollyFlex FR-15",
    sku: "PM-FR15",
    description:
      "Flame-retardant conformable tape offering superior stretch and adhesion for irregular surfaces.",
    voltageRating: "600V",
    temperatureRange: "-18°C to 105°C",
    width: "19mm",
    length: "20m",
    thickness: "0.20mm",
    colors: ["Black", "Red", "Green", "Amber"],
    applications: ["FR Insulation", "Cable Jointing", "Splicing"],
    certifications: ["UL 510", "IEC 60454"],
    imageUrl: "/assets/generated/tape-red.dim_400x400.png",
    category: "Flame Retardant",
    featured: true,
  },
  {
    id: "polyshield-xr5",
    name: "PolyShield XR-5",
    sku: "PM-XR5",
    description:
      "Extended-range outdoor tape with UV resistance and broad temperature tolerance for harsh environments.",
    voltageRating: "1000V",
    temperatureRange: "-40°C to 120°C",
    width: "25mm",
    length: "33m",
    thickness: "0.25mm",
    colors: ["Black", "Green"],
    applications: ["Outdoor Wiring", "UV Protection", "High Voltage"],
    certifications: ["UL 510", "CE", "RoHS"],
    imageUrl: "/assets/generated/tape-green.dim_400x400.png",
    category: "High Voltage",
    featured: true,
  },
  {
    id: "polycolor-id10",
    name: "PolyColor ID-10",
    sku: "PM-ID10",
    description:
      "Precision color-coded tape for phase identification, circuit tracing, and NFPA 70E color-coding.",
    voltageRating: "600V",
    temperatureRange: "-10°C to 90°C",
    width: "19mm",
    length: "20m",
    thickness: "0.15mm",
    colors: ["Black", "Red", "Green", "Amber", "Blue", "White"],
    applications: ["Phase ID", "Circuit Tracing", "Color Coding"],
    certifications: ["UL 510", "RoHS"],
    imageUrl: "/assets/generated/tape-amber.dim_400x400.png",
    category: "Color Coded",
    featured: false,
  },
];

const COLOR_SWATCH: Record<string, string> = {
  Black: "#1a1a1a",
  Red: "#c0392b",
  Green: "#27ae60",
  Amber: "#e67e22",
  Blue: "#2980b9",
  White: "#d5d5d5",
};

// ─── Derived filter options ─────────────────────────────────────────────────
function deriveColorOptions(products: Product[]): string[] {
  const set = new Set<string>();
  for (const p of products) for (const c of p.colors) set.add(c);
  return Array.from(set).sort();
}

function deriveVoltageOptions(products: Product[]): string[] {
  const set = new Set<string>();
  for (const p of products) set.add(p.voltageRating);
  return Array.from(set).sort();
}

function deriveTempOptions(products: Product[]): string[] {
  const set = new Set<string>();
  for (const p of products) set.add(p.temperatureRange);
  return Array.from(set).sort();
}

// ─── ProductCard ────────────────────────────────────────────────────────────
function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
      data-ocid={`products.product_card.${index + 1}`}
      className="h-full"
    >
      <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevated transition-shadow duration-300 h-full flex flex-col">
        {/* Image */}
        <div className="bg-muted/30 flex items-center justify-center p-6 relative h-44 shrink-0">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-28 w-28 object-contain"
          />
          {product.featured && (
            <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-medium">
              Featured
            </Badge>
          )}
          <Badge
            variant="secondary"
            className="absolute top-3 right-3 text-xs font-mono"
          >
            {product.sku}
          </Badge>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display text-base font-semibold text-foreground mb-1 leading-tight">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed">
            {product.description}
          </p>

          {/* Specs grid */}
          <div className="grid grid-cols-3 gap-2 py-3 border-t border-b border-border text-xs mb-4">
            <div>
              <p className="text-muted-foreground mb-0.5 uppercase tracking-wide text-[10px]">
                Voltage
              </p>
              <p className="font-semibold font-mono text-foreground">
                {product.voltageRating}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground mb-0.5 uppercase tracking-wide text-[10px]">
                Temp
              </p>
              <p className="font-semibold font-mono text-foreground text-[10px] leading-tight">
                {product.temperatureRange}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground mb-0.5 uppercase tracking-wide text-[10px]">
                Width
              </p>
              <p className="font-semibold font-mono text-foreground">
                {product.width}
              </p>
            </div>
          </div>

          {/* Color swatches */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs text-muted-foreground shrink-0">
              Colors:
            </span>
            <div className="flex gap-1.5 flex-wrap">
              {product.colors.slice(0, 6).map((c) => (
                <span
                  key={c}
                  className="w-4 h-4 rounded-full border border-border shadow-sm"
                  style={{ backgroundColor: COLOR_SWATCH[c] ?? "#888" }}
                  title={c}
                  aria-label={c}
                />
              ))}
              {product.colors.length > 6 && (
                <span className="text-xs text-muted-foreground self-center">
                  +{product.colors.length - 6}
                </span>
              )}
            </div>
          </div>

          {/* Certifications */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.certifications.map((cert) => (
              <Badge
                key={cert}
                variant="outline"
                className="text-[10px] font-mono px-1.5 py-0.5 h-auto"
              >
                {cert}
              </Badge>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-auto">
            <Link
              to="/products/$productId"
              params={{ productId: product.id }}
              data-ocid={`products.view_detail_button.${index + 1}`}
            >
              <Button variant="outline" size="sm" className="w-full gap-1.5">
                View Details <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Loading skeleton ───────────────────────────────────────────────────────
function ProductSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <Skeleton className="h-44 w-full" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-8 w-full mt-4" />
      </div>
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────
export function Products() {
  const [colorFilter, setColorFilter] = useState("all");
  const [voltageFilter, setVoltageFilter] = useState("all");
  const [tempFilter, setTempFilter] = useState("all");

  const { data: backendProducts, isLoading } = useProducts();
  const allProducts =
    backendProducts && backendProducts.length > 0
      ? backendProducts
      : STATIC_PRODUCTS;

  const colorOptions = useMemo(
    () => deriveColorOptions(allProducts),
    [allProducts],
  );
  const voltageOptions = useMemo(
    () => deriveVoltageOptions(allProducts),
    [allProducts],
  );
  const tempOptions = useMemo(
    () => deriveTempOptions(allProducts),
    [allProducts],
  );

  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      const matchColor =
        colorFilter === "all" || p.colors.includes(colorFilter);
      const matchVoltage =
        voltageFilter === "all" || p.voltageRating === voltageFilter;
      const matchTemp =
        tempFilter === "all" || p.temperatureRange === tempFilter;
      return matchColor && matchVoltage && matchTemp;
    });
  }, [allProducts, colorFilter, voltageFilter, tempFilter]);

  const hasActiveFilters =
    colorFilter !== "all" || voltageFilter !== "all" || tempFilter !== "all";

  function clearFilters() {
    setColorFilter("all");
    setVoltageFilter("all");
    setTempFilter("all");
  }

  return (
    <div data-ocid="products.page">
      {/* Page Header */}
      <section className="bg-card border-b border-border py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground">Products</span>
          </div>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground mb-2">
                Product Catalog
              </h1>
              <p className="text-muted-foreground max-w-lg">
                High-performance PVC electrical tapes for every application. All
                products tested to international standards.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <LayoutGrid className="w-4 h-4" />
              <span>
                {filtered.length}{" "}
                {filtered.length === 1 ? "product" : "products"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section
        className="bg-muted/30 border-b border-border py-4"
        data-ocid="products.filters_section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider shrink-0">
              <Filter className="w-3.5 h-3.5" />
              <span>Filter:</span>
            </div>

            {/* Color filter */}
            <Select value={colorFilter} onValueChange={setColorFilter}>
              <SelectTrigger
                className="h-8 text-xs w-36 bg-card"
                data-ocid="products.color_filter_select"
              >
                <SelectValue placeholder="Color" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Colors</SelectItem>
                {colorOptions.map((c) => (
                  <SelectItem key={c} value={c}>
                    <span className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full border border-border shrink-0"
                        style={{ backgroundColor: COLOR_SWATCH[c] ?? "#888" }}
                      />
                      {c}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Voltage filter */}
            <Select value={voltageFilter} onValueChange={setVoltageFilter}>
              <SelectTrigger
                className="h-8 text-xs w-36 bg-card"
                data-ocid="products.voltage_filter_select"
              >
                <SelectValue placeholder="Voltage Rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Voltages</SelectItem>
                {voltageOptions.map((v) => (
                  <SelectItem key={v} value={v}>
                    {v}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Temperature filter */}
            <Select value={tempFilter} onValueChange={setTempFilter}>
              <SelectTrigger
                className="h-8 text-xs w-48 bg-card"
                data-ocid="products.temp_filter_select"
              >
                <SelectValue placeholder="Temperature Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Temp Ranges</SelectItem>
                {tempOptions.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs text-accent hover:text-accent/80 transition-colors underline underline-offset-2"
                data-ocid="products.clear_filters_button"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-background py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="text-center py-20 max-w-sm mx-auto"
              data-ocid="products.empty_state"
            >
              <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Filter className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="font-display font-semibold text-foreground mb-1">
                No products match your filters
              </p>
              <p className="text-sm text-muted-foreground mb-5">
                Try adjusting or clearing your filters to see more results.
              </p>
              <Button variant="outline" size="sm" onClick={clearFilters}>
                Clear All Filters
              </Button>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              data-ocid="products.products_list"
            >
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
