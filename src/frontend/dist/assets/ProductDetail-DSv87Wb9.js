import { j as jsxRuntimeExports, u as useParams, L as Link, B as Button, S as Skeleton } from "./index-BXuQFdl_.js";
import { B as Badge } from "./badge-sI16Wn8c.js";
import { a as useProduct, m as motion } from "./useBackend-v6_Vp127.js";
import { C as ChevronRight } from "./chevron-right-BbcMC6MA.js";
import { A as ArrowRight } from "./arrow-right-CKEtnMsU.js";
import { C as CircleCheckBig } from "./circle-check-big-a--EMYdW.js";
function SpecTable({ specs, className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `rounded border border-border overflow-hidden ${className}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "w-full text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: specs.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: i % 2 === 0 ? "bg-muted/40" : "bg-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium text-foreground/70 w-2/5 border-r border-border whitespace-nowrap", children: row.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-foreground font-mono text-xs", children: row.value })
          ]
        },
        row.label
      )) }) })
    }
  );
}
const COLOR_SWATCH = {
  Black: "#1a1a1a",
  Red: "#c0392b",
  Green: "#27ae60",
  Amber: "#e67e22",
  Blue: "#2980b9",
  White: "#d5d5d5"
};
const STATIC_PRODUCTS = {
  "black-pvc-electrical-tape": {
    id: "black-pvc-electrical-tape",
    name: "Black PVC Electrical Tape",
    sku: "PM-BLK",
    description: "General-purpose black PVC insulation tape for primary insulation, phase identification, and harness bundling. Manufactured from premium-grade PVC compound with a rubber-based adhesive system that provides strong, clean removal.",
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
      "Cable Marking"
    ],
    certifications: ["UL 510", "CSA C22.2 No.197", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-black.dim_400x400.png",
    category: "Standard",
    featured: true,
    materialComposition: "Premium PVC backing, rubber-based adhesive"
  },
  "green-pvc-electrical-tape": {
    id: "green-pvc-electrical-tape",
    name: "Green PVC Electrical Tape",
    sku: "PM-GRN",
    description: "Earth/ground identification green PVC tape with UV resistance and broad temperature tolerance for indoor and outdoor installations. Stabilised PVC compound with acrylic adhesive ensures long-term performance.",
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
      "High-Voltage Insulation"
    ],
    certifications: ["UL 510", "CE Marked", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-green.dim_400x400.png",
    category: "High Voltage",
    featured: true,
    materialComposition: "UV-stabilised PVC backing, acrylic adhesive"
  },
  "white-pvc-electrical-tape": {
    id: "white-pvc-electrical-tape",
    name: "White PVC Electrical Tape",
    sku: "PM-WHT",
    description: "Bright white PVC tape for neutral conductor identification, clean labeling, and color-coding compliance. Fade-resistant pigments maintain color integrity across ambient UV and temperature cycling.",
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
      "Panel Labeling"
    ],
    certifications: ["UL 510", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-black.dim_400x400.png",
    category: "Color Coded",
    featured: false,
    materialComposition: "Color-pigmented PVC backing, rubber-based adhesive"
  },
  "red-pvc-electrical-tape": {
    id: "red-pvc-electrical-tape",
    name: "Red PVC Electrical Tape",
    sku: "PM-RED",
    description: "Flame-retardant red PVC tape offering superior stretch and adhesion for irregular surfaces and tight radius bends. Self-extinguishing PVC formulation with consistent bond strength across temperature extremes.",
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
      "Splicing"
    ],
    certifications: ["UL 510", "IEC 60454-3-1", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-red.dim_400x400.png",
    category: "Flame Retardant",
    featured: true,
    materialComposition: "FR-grade PVC backing, synthetic rubber adhesive"
  },
  "yellow-pvc-electrical-tape": {
    id: "yellow-pvc-electrical-tape",
    name: "Yellow PVC Electrical Tape",
    sku: "PM-YLW",
    description: "High-visibility yellow PVC tape for caution marking, phase identification, and safety color-coding applications. Fade-resistant pigments maintain vivid color integrity under UV exposure and temperature cycling.",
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
      "Circuit Tracing"
    ],
    certifications: ["UL 510", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-black.dim_400x400.png",
    category: "Color Coded",
    featured: false,
    materialComposition: "Color-pigmented PVC backing, rubber-based adhesive"
  },
  "blue-pvc-electrical-tape": {
    id: "blue-pvc-electrical-tape",
    name: "Blue PVC Electrical Tape",
    sku: "PM-BLU",
    description: "Precision blue PVC tape for neutral/cold conductor identification, circuit tracing, and NFPA 70E color-coding compliance. Strong adhesive bond ensures reliable insulation across demanding electrical environments.",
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
      "Panel Labeling"
    ],
    certifications: ["UL 510", "RoHS Compliant"],
    imageUrl: "/assets/generated/tape-black.dim_400x400.png",
    category: "Color Coded",
    featured: false,
    materialComposition: "Color-pigmented PVC backing, rubber-based adhesive"
  }
};
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container mx-auto px-4 sm:px-6 lg:px-8 py-12",
      "data-ocid": "product_detail.loading_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-52 mb-10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-lg max-w-md" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-3/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5/6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 w-full rounded" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-11 w-40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-11 w-36" })
            ] })
          ] })
        ] })
      ]
    }
  );
}
function ProductDetail() {
  const { productId } = useParams({ strict: false });
  const { data: backendProduct, isLoading } = useProduct(productId);
  const staticProduct = STATIC_PRODUCTS[productId] ?? null;
  const product = backendProduct ?? staticProduct;
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {});
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center",
        "data-ocid": "product_detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-3", children: "Product Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "The product you're looking for doesn't exist or has been discontinued." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              "data-ocid": "product_detail.back_to_products_button",
              children: "Back to Catalog"
            }
          ) })
        ]
      }
    );
  }
  const materialComposition = product.materialComposition ?? "PVC backing, rubber-based adhesive";
  const specs = [
    { label: "SKU", value: product.sku },
    { label: "Material Composition", value: materialComposition },
    { label: "Voltage Rating", value: product.voltageRating },
    { label: "Temp. Range", value: product.temperatureRange },
    { label: "Width", value: product.width },
    { label: "Roll Length", value: product.length },
    { label: "Thickness", value: product.thickness },
    { label: "Category", value: product.category }
  ];
  const productInterest = `${product.name} (${product.sku})`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "product_detail.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-foreground transition-colors", children: "Home" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/products",
          className: "hover:text-foreground transition-colors",
          children: "Products"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate max-w-[200px]", children: product.name })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: -20 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.45 },
            className: "bg-muted/30 border border-border rounded-lg flex items-center justify-center p-10 aspect-square max-w-md mx-auto w-full lg:max-w-none",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: product.imageUrl,
                alt: product.name,
                className: "max-h-64 w-auto object-contain"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.45, delay: 0.05 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "font-mono text-xs", children: product.category }),
                product.featured && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent text-accent-foreground text-xs", children: "Featured" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono mb-1", children: product.sku }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground mb-3 leading-tight", children: product.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 mb-4 py-3 border-y border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5", children: "Voltage" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-foreground text-lg", children: product.voltageRating })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5", children: "Temp. Range" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-foreground text-lg", children: product.temperatureRange })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5", children: "Width" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-foreground text-lg", children: product.width })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-6 text-sm", children: product.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", "data-ocid": "product_detail.spec_table", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-muted-foreground mb-3", children: "Technical Specifications" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SpecTable, { specs })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-muted-foreground mb-3", children: "Available Colors" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: product.colors.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2 bg-muted/30 border border-border rounded px-3 py-1.5",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "w-3.5 h-3.5 rounded-full border border-border shrink-0",
                          style: { backgroundColor: COLOR_SWATCH[c] ?? "#888" },
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: c })
                    ]
                  },
                  c
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/contact",
                    search: { productInterest },
                    "data-ocid": "product_detail.request_quote_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "lg",
                        className: "bg-accent text-accent-foreground hover:bg-accent/90 gap-2 font-semibold",
                        children: [
                          "Request a Quote ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/products",
                    "data-ocid": "product_detail.back_to_products_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "lg", variant: "outline", children: "Back to Catalog" })
                  }
                )
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-border pt-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.4 },
            className: "bg-card border border-border rounded-lg p-6",
            "data-ocid": "product_detail.use_cases_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold text-foreground mb-4", children: "Use Cases & Applications" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: product.applications.map((app) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-start gap-2.5 text-sm text-muted-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-accent shrink-0 mt-0.5" }),
                    app
                  ]
                },
                app
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.4, delay: 0.08 },
            className: "bg-card border border-border rounded-lg p-6",
            "data-ocid": "product_detail.certifications_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold text-foreground mb-4", children: "Certifications & Compliance" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mb-4", children: product.certifications.map((cert) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "secondary",
                  className: "font-mono text-xs px-3 py-1.5 h-auto",
                  children: cert
                },
                cert
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "All Pollymoon products undergo rigorous third-party testing. Certificates of conformance available upon request." })
            ]
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  ProductDetail
};
