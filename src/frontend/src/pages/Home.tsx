import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Factory,
  Globe,
  HardHat,
  ShieldCheck,
  Sparkles,
  Star,
  Thermometer,
  Truck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useProducts } from "../hooks/useBackend";
import type { Product } from "../types";

// ─── Static data ─────────────────────────────────────────────────────────────

const FALLBACK_PRODUCTS = [
  {
    id: "black-pvc-electrical-tape",
    name: "Black PVC Electrical Tape",
    sku: "PM-BLK",
    tagline: "General-purpose primary insulation tape",
    voltageRating: "600V",
    temperatureRange: "-18°C to 105°C",
    colors: ["#1a1a1a"],
    imageUrl: "/assets/generated/tape-black.dim_400x400.png",
    badge: "Best Seller",
    featured: true,
  },
  {
    id: "red-pvc-electrical-tape",
    name: "Red PVC Electrical Tape",
    sku: "PM-RED",
    tagline: "Flame-retardant phase identification tape",
    voltageRating: "600V",
    temperatureRange: "-18°C to 105°C",
    colors: ["#c0392b"],
    imageUrl: "/assets/generated/tape-red.dim_400x400.png",
    badge: "UL Listed",
    featured: true,
  },
  {
    id: "green-pvc-electrical-tape",
    name: "Green PVC Electrical Tape",
    sku: "PM-GRN",
    tagline: "Earth/ground identification outdoor tape",
    voltageRating: "1000V",
    temperatureRange: "-40°C to 120°C",
    colors: ["#27ae60"],
    imageUrl: "/assets/generated/tape-green.dim_400x400.png",
    badge: "High Voltage",
    featured: true,
  },
];

const BADGE_MAP: Record<string, string> = {
  "PM-BLK": "Best Seller",
  "PM-RED": "UL Listed",
  "PM-GRN": "High Voltage",
  "PM-WHT": "New",
  "PM-YLW": "New",
  "PM-BLU": "New",
};

const COLOR_MAP: Record<string, string[]> = {
  "PM-BLK": ["#1a1a1a"],
  "PM-RED": ["#c0392b"],
  "PM-GRN": ["#27ae60"],
  "PM-WHT": ["#d5d5d5"],
  "PM-YLW": ["#f1c40f"],
  "PM-BLU": ["#2980b9"],
};

const IMAGE_MAP: Record<string, string> = {
  "PM-BLK": "/assets/generated/tape-black.dim_400x400.png",
  "PM-RED": "/assets/generated/tape-red.dim_400x400.png",
  "PM-GRN": "/assets/generated/tape-green.dim_400x400.png",
  "PM-WHT": "/assets/generated/tape-black.dim_400x400.png",
  "PM-YLW": "/assets/generated/tape-black.dim_400x400.png",
  "PM-BLU": "/assets/generated/tape-black.dim_400x400.png",
};

const BRAND_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Uncompromising Quality",
    desc: "Every batch undergoes rigorous QC testing against IEC 60454 and UL 510 standards. ISO 9001:2015 certified manufacturing ensures consistent performance across millions of rolls.",
    stat: "99.8% pass rate",
  },
  {
    icon: Sparkles,
    title: "Built-In Reliability",
    desc: "Our PVC compounds are formulated for superior elongation, high dielectric strength, and cold-weather flexibility — engineered to outlast the harshest field conditions.",
    stat: "25+ kV/mm dielectric",
  },
  {
    icon: Globe,
    title: "B2B Excellence",
    desc: "From sample requests to full container orders, our dedicated B2B team handles technical consultations, custom labeling, bulk pricing, and global logistics.",
    stat: "40+ countries served",
  },
];

const INDUSTRIES = [
  {
    icon: Zap,
    name: "Electrical Contractors",
    desc: "Phase identification, wire bundling, and primary insulation for commercial and residential projects.",
  },
  {
    icon: Factory,
    name: "OEM Manufacturers",
    desc: "Consistent specifications and private-label options for production-line integration at scale.",
  },
  {
    icon: HardHat,
    name: "Industrial Facilities",
    desc: "High-temperature and chemical-resistant grades for maintenance, repair, and plant operations.",
  },
  {
    icon: Truck,
    name: "Wholesale Distributors",
    desc: "Competitive bulk pricing, branded packaging, and reliable shipping schedules for re-distribution.",
  },
];

const CERTIFICATIONS = [
  "UL 510",
  "CSA C22.2",
  "IEC 60454",
  "RoHS Compliant",
  "CE Marked",
  "ISO 9001:2015",
];

const STATS = [
  { value: "30+", label: "Years in Business" },
  { value: "40+", label: "Countries Served" },
  { value: "200M+", label: "Rolls / Year" },
  { value: "5", label: "Product Lines" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function ProductCard({
  product,
  index,
}: {
  product:
    | (typeof FALLBACK_PRODUCTS)[0]
    | (Product & { badge?: string; tagline?: string });
  index: number;
}) {
  const sku = (product as Product).sku ?? "";
  const badge =
    (product as (typeof FALLBACK_PRODUCTS)[0]).badge ?? BADGE_MAP[sku] ?? "New";
  const tagline =
    (product as (typeof FALLBACK_PRODUCTS)[0]).tagline ??
    (product as Product).description ??
    "";
  const imageUrl =
    (product as Product).imageUrl ??
    IMAGE_MAP[sku] ??
    "/assets/images/placeholder.svg";
  const colorList = (product as (typeof FALLBACK_PRODUCTS)[0]).colors ??
    COLOR_MAP[sku] ?? ["#1a1a1a", "#c0392b", "#27ae60", "#e67e22"];
  const voltage = (product as Product).voltageRating ?? "600V";
  const temp = (product as Product).temperatureRange ?? "-18°C to 105°C";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevated hover:border-accent/30 transition-all duration-300 flex flex-col h-full"
      data-ocid={`home.product_card.${index + 1}`}
    >
      {/* Image area */}
      <div className="bg-muted/30 aspect-[4/3] flex items-center justify-center p-6 relative">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-36 w-36 object-contain drop-shadow-sm"
        />
        <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground text-[11px] font-semibold">
          {badge}
        </Badge>
      </div>

      {/* Details */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-[11px] text-muted-foreground font-mono tracking-wider mb-1">
          {sku}
        </p>
        <h3 className="font-display text-lg font-semibold text-foreground mb-1">
          {product.name}
        </h3>
        {tagline && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {tagline}
          </p>
        )}

        <div className="grid grid-cols-2 gap-2 py-3 border-t border-border text-xs mb-3">
          <div>
            <p className="text-muted-foreground mb-0.5">Voltage</p>
            <p className="font-semibold font-mono text-foreground">{voltage}</p>
          </div>
          <div>
            <p className="text-muted-foreground mb-0.5">Temperature</p>
            <p className="font-semibold font-mono text-foreground text-[11px]">
              {temp}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs text-muted-foreground">Colors:</span>
          <div className="flex gap-1.5">
            {colorList.map((c) => (
              <span
                key={c}
                className="w-4 h-4 rounded-full border border-border shadow-sm"
                style={{ backgroundColor: c }}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <div className="mt-auto">
          <Link
            to="/products/$productId"
            params={{ productId: product.id }}
            data-ocid={`home.product_detail_button.${index + 1}`}
          >
            <Button variant="outline" size="sm" className="w-full group">
              View Details
              <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function ProductsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-card border border-border rounded-lg overflow-hidden"
        >
          <Skeleton className="aspect-[4/3] w-full" />
          <div className="p-5 space-y-3">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-8 w-full mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function Home() {
  const { data: products, isLoading: productsLoading } = useProducts();
  const featuredProducts =
    products?.filter((p) => p.featured).slice(0, 3) ?? [];
  const displayProducts =
    featuredProducts.length > 0 ? featuredProducts : FALLBACK_PRODUCTS;

  return (
    <div data-ocid="home.page">
      {/* ── Hero ───────────────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-[600px] flex items-center bg-primary overflow-hidden"
        data-ocid="home.hero_section"
      >
        {/* Background image overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-electrical-tape.dim_1600x700.jpg')",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-primary via-primary/92 to-primary/50"
          aria-hidden="true"
        />
        {/* Diagonal accent stripe */}
        <div
          className="absolute -right-24 top-0 h-full w-64 bg-accent/8 -skew-x-12"
          aria-hidden="true"
        />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Pre-headline label */}
              <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 text-accent rounded px-3 py-1 text-xs font-semibold tracking-widest uppercase mb-6">
                <Zap className="w-3 h-3" />
                Industrial-Grade PVC Electrical Tape
              </div>

              {/* Tagline */}
              <p className="text-primary-foreground/60 text-sm font-semibold uppercase tracking-[0.2em] mb-3">
                Power Through Every Connection
              </p>

              {/* Headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-primary-foreground leading-[1.08] mb-5">
                Reliable Insulation.
                <br />
                <span className="text-accent">Industrial Strength.</span>
              </h1>

              <p className="text-primary-foreground/70 text-lg leading-relaxed mb-8 max-w-xl">
                Electrical tapes engineered for high-performance applications —
                tested to international standards and trusted by electricians
                and OEMs across 40+ countries.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <Link to="/products" data-ocid="home.hero_explore_button">
                  <Button
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2"
                  >
                    Explore Product Range
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link
                  to="/contact"
                  search={{ productInterest: undefined }}
                  data-ocid="home.hero_quote_button"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10 gap-2"
                  >
                    Request a Quote
                  </Button>
                </Link>
              </div>

              {/* Quick stats */}
              <div className="flex flex-wrap gap-6">
                {STATS.map((s) => (
                  <div key={s.value} className="text-center">
                    <p className="font-display text-2xl font-bold text-accent">
                      {s.value}
                    </p>
                    <p className="text-[11px] text-primary-foreground/55 uppercase tracking-widest mt-0.5">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Certifications bar ────────────────────────────────────────────────── */}
      <div
        className="bg-muted/40 border-b border-border py-4"
        data-ocid="home.certifications_section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold mr-2">
              Certifications &amp; Standards:
            </span>
            {CERTIFICATIONS.map((cert) => (
              <Badge
                key={cert}
                variant="secondary"
                className="font-mono text-[11px] px-2.5 py-0.5"
              >
                {cert}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* ── Brand Story ──────────────────────────────────────────────────────── */}
      <section
        className="bg-background py-16 lg:py-24"
        id="about"
        data-ocid="home.brand_section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-2">
              Why Pollymoon
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              30 Years of Precision Manufacturing
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Founded in 1994, Pollymoon operates a state-of-the-art ISO
              9001:2015 certified facility, delivering PVC electrical tapes that
              meet exact specifications every single run.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRAND_PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-border rounded-lg p-7 hover:border-accent/30 hover:shadow-elevated transition-all duration-300"
                data-ocid={`home.brand_pillar.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                  <pillar.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {pillar.desc}
                </p>
                <div className="flex items-center gap-2 pt-3 border-t border-border">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-xs font-semibold text-accent font-mono">
                    {pillar.stat}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────────────────────────── */}
      <section
        className="bg-muted/30 border-y border-border py-16 lg:py-24"
        data-ocid="home.products_section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-2">
                Product Range
              </p>
              <h2 className="font-display text-3xl font-bold text-foreground">
                Our Specialized Tapes
              </h2>
              <p className="text-muted-foreground mt-2 max-w-md text-sm">
                High-performance solutions for every electrical application —
                from 600V general-purpose to 1000V heavy-duty outdoor grades.
              </p>
            </div>
            <Link
              to="/products"
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80 transition-colors shrink-0"
              data-ocid="home.view_all_products_link"
            >
              View all products <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-ocid="home.products_list"
          >
            {productsLoading ? (
              <ProductsSkeleton />
            ) : (
              displayProducts.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product as (typeof FALLBACK_PRODUCTS)[0]}
                  index={i}
                />
              ))
            )}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link to="/products" data-ocid="home.mobile_view_all_link">
              <Button variant="outline" className="gap-2">
                View All Products <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Industries ───────────────────────────────────────────────────────── */}
      <section
        className="bg-background py-16 lg:py-24"
        id="industries"
        data-ocid="home.industries_section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-2">
              Who We Serve
            </p>
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Industries We Supply
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto text-sm">
              From commercial construction to precision manufacturing, our tapes
              meet the demands of every sector requiring reliable electrical
              insulation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((industry, i) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-card border border-border rounded-lg p-6 hover:border-accent/40 hover:shadow-subtle transition-all duration-200"
                data-ocid={`home.industry_card.${i + 1}`}
              >
                <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <industry.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {industry.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {industry.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust signals ────────────────────────────────────────────────────── */}
      <section
        className="bg-muted/30 border-t border-border py-12"
        data-ocid="home.trust_section"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Star, label: "ISO 9001:2015", sub: "Quality Certified" },
              {
                icon: ShieldCheck,
                label: "UL / CSA Listed",
                sub: "North America Ready",
              },
              {
                icon: Globe,
                label: "Global Logistics",
                sub: "Door-to-port delivery",
              },
              {
                icon: Award,
                label: "30+ Years",
                sub: "Manufacturing Heritage",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="flex flex-col items-center gap-2"
                data-ocid={`home.trust_badge.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-full bg-primary/8 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="font-display font-semibold text-foreground text-sm">
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground">{item.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────────── */}
      <section
        className="bg-primary py-16 relative overflow-hidden"
        data-ocid="home.cta_section"
      >
        {/* Decorative stripe */}
        <div
          className="absolute -left-16 top-0 h-full w-48 bg-accent/10 skew-x-12"
          aria-hidden="true"
        />
        <div
          className="absolute -right-16 bottom-0 h-full w-48 bg-primary-foreground/5 -skew-x-12"
          aria-hidden="true"
        />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">
              Get Started Today
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Place a Bulk Order?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto leading-relaxed">
              Our sales team is ready to provide specifications, samples, and
              competitive pricing tailored to your volume requirements.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                to="/contact"
                search={{ productInterest: undefined }}
                data-ocid="home.cta_quote_button"
              >
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2"
                >
                  Request a Quote <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/products" data-ocid="home.cta_products_button">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10 gap-2"
                >
                  Browse Products
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
