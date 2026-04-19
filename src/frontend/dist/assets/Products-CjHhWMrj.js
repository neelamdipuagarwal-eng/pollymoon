import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, S as Skeleton } from "./index-BXuQFdl_.js";
import { B as Badge } from "./badge-sI16Wn8c.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-C5iLUDZB.js";
import { u as useProducts, m as motion } from "./useBackend-v6_Vp127.js";
import { C as ChevronRight } from "./chevron-right-BbcMC6MA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode);
const STATIC_PRODUCTS = [
  {
    id: "pollywrap-hv20",
    name: "PollyWrap HV-20",
    sku: "PM-HV20",
    description: "General-purpose high-voltage PVC insulation tape for primary insulation, phase identification, and harness bundling.",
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
    featured: true
  },
  {
    id: "pollyflex-fr15",
    name: "PollyFlex FR-15",
    sku: "PM-FR15",
    description: "Flame-retardant conformable tape offering superior stretch and adhesion for irregular surfaces.",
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
    featured: true
  },
  {
    id: "polyshield-xr5",
    name: "PolyShield XR-5",
    sku: "PM-XR5",
    description: "Extended-range outdoor tape with UV resistance and broad temperature tolerance for harsh environments.",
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
    featured: true
  },
  {
    id: "polycolor-id10",
    name: "PolyColor ID-10",
    sku: "PM-ID10",
    description: "Precision color-coded tape for phase identification, circuit tracing, and NFPA 70E color-coding.",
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
    featured: false
  }
];
const COLOR_SWATCH = {
  Black: "#1a1a1a",
  Red: "#c0392b",
  Green: "#27ae60",
  Amber: "#e67e22",
  Blue: "#2980b9",
  White: "#d5d5d5"
};
function deriveColorOptions(products) {
  const set = /* @__PURE__ */ new Set();
  for (const p of products) for (const c of p.colors) set.add(c);
  return Array.from(set).sort();
}
function deriveVoltageOptions(products) {
  const set = /* @__PURE__ */ new Set();
  for (const p of products) set.add(p.voltageRating);
  return Array.from(set).sort();
}
function deriveTempOptions(products) {
  const set = /* @__PURE__ */ new Set();
  for (const p of products) set.add(p.temperatureRange);
  return Array.from(set).sort();
}
function ProductCard({ product, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35, delay: index * 0.07 },
      "data-ocid": `products.product_card.${index + 1}`,
      className: "h-full",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevated transition-shadow duration-300 h-full flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 flex items-center justify-center p-6 relative h-44 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.imageUrl,
              alt: product.name,
              className: "h-28 w-28 object-contain"
            }
          ),
          product.featured && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-medium", children: "Featured" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "secondary",
              className: "absolute top-3 right-3 text-xs font-mono",
              children: product.sku
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground mb-1 leading-tight", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed", children: product.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 py-3 border-t border-b border-border text-xs mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-0.5 uppercase tracking-wide text-[10px]", children: "Voltage" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold font-mono text-foreground", children: product.voltageRating })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-0.5 uppercase tracking-wide text-[10px]", children: "Temp" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold font-mono text-foreground text-[10px] leading-tight", children: product.temperatureRange })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-0.5 uppercase tracking-wide text-[10px]", children: "Width" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold font-mono text-foreground", children: product.width })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: "Colors:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 flex-wrap", children: [
              product.colors.slice(0, 6).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "w-4 h-4 rounded-full border border-border shadow-sm",
                  style: { backgroundColor: COLOR_SWATCH[c] ?? "#888" },
                  title: c,
                  "aria-label": c
                },
                c
              )),
              product.colors.length > 6 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground self-center", children: [
                "+",
                product.colors.length - 6
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mb-4", children: product.certifications.map((cert) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "text-[10px] font-mono px-1.5 py-0.5 h-auto",
              children: cert
            },
            cert
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products/$productId",
              params: { productId: product.id },
              "data-ocid": `products.view_detail_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", className: "w-full gap-1.5", children: [
                "View Details ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" })
              ] })
            }
          ) })
        ] })
      ] })
    }
  );
}
function ProductSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full mt-4" })
    ] })
  ] });
}
function Products() {
  const [colorFilter, setColorFilter] = reactExports.useState("all");
  const [voltageFilter, setVoltageFilter] = reactExports.useState("all");
  const [tempFilter, setTempFilter] = reactExports.useState("all");
  const { data: backendProducts, isLoading } = useProducts();
  const allProducts = backendProducts && backendProducts.length > 0 ? backendProducts : STATIC_PRODUCTS;
  const colorOptions = reactExports.useMemo(
    () => deriveColorOptions(allProducts),
    [allProducts]
  );
  const voltageOptions = reactExports.useMemo(
    () => deriveVoltageOptions(allProducts),
    [allProducts]
  );
  const tempOptions = reactExports.useMemo(
    () => deriveTempOptions(allProducts),
    [allProducts]
  );
  const filtered = reactExports.useMemo(() => {
    return allProducts.filter((p) => {
      const matchColor = colorFilter === "all" || p.colors.includes(colorFilter);
      const matchVoltage = voltageFilter === "all" || p.voltageRating === voltageFilter;
      const matchTemp = tempFilter === "all" || p.temperatureRange === tempFilter;
      return matchColor && matchVoltage && matchTemp;
    });
  }, [allProducts, colorFilter, voltageFilter, tempFilter]);
  const hasActiveFilters = colorFilter !== "all" || voltageFilter !== "all" || tempFilter !== "all";
  function clearFilters() {
    setColorFilter("all");
    setVoltageFilter("all");
    setTempFilter("all");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "products.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-foreground transition-colors", children: "Home" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Products" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground mb-2", children: "Product Catalog" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-lg", children: "High-performance PVC electrical tapes for every application. All products tested to international standards." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            filtered.length,
            " ",
            filtered.length === 1 ? "product" : "products"
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-muted/30 border-b border-border py-4",
        "data-ocid": "products.filters_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Filter:" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: colorFilter, onValueChange: setColorFilter, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "h-8 text-xs w-36 bg-card",
                "data-ocid": "products.color_filter_select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Color" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Colors" }),
              colorOptions.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "w-3 h-3 rounded-full border border-border shrink-0",
                    style: { backgroundColor: COLOR_SWATCH[c] ?? "#888" }
                  }
                ),
                c
              ] }) }, c))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: voltageFilter, onValueChange: setVoltageFilter, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "h-8 text-xs w-36 bg-card",
                "data-ocid": "products.voltage_filter_select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Voltage Rating" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Voltages" }),
              voltageOptions.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: v, children: v }, v))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: tempFilter, onValueChange: setTempFilter, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "h-8 text-xs w-48 bg-card",
                "data-ocid": "products.temp_filter_select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Temperature Range" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Temp Ranges" }),
              tempOptions.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t, children: t }, t))
            ] })
          ] }),
          hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: clearFilters,
              className: "text-xs text-accent hover:text-accent/80 transition-colors underline underline-offset-2",
              "data-ocid": "products.clear_filters_button",
              children: "Clear filters"
            }
          )
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductSkeleton, {}, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 max-w-sm mx-auto",
        "data-ocid": "products.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-muted rounded-full flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-6 h-6 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-1", children: "No products match your filters" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "Try adjusting or clearing your filters to see more results." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", onClick: clearFilters, children: "Clear All Filters" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
        "data-ocid": "products.products_list",
        children: filtered.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i }, product.id))
      }
    ) }) })
  ] });
}
export {
  Products
};
