import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, r as reactExports, b as useSearch, L as Link, B as Button, M as MapPin, d as Mail, P as Phone } from "./index-BXuQFdl_.js";
import { P as Primitive, T as Textarea, L as LoaderCircle } from "./textarea-_m8uRu0I.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-C5iLUDZB.js";
import { u as useProducts, b as useSubmitInquiry, m as motion } from "./useBackend-v6_Vp127.js";
import { C as ChevronRight } from "./chevron-right-BbcMC6MA.js";
import { C as CircleCheckBig } from "./circle-check-big-a--EMYdW.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
const CONTACT_DETAILS = [
  {
    icon: Building2,
    label: "Company",
    value: "Pollymoon Electrical Solutions"
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Plot no. 2, Karni Vihar Road 17\nVishwakarma Industrial Area\nJaipur, Rajasthan"
  },
  {
    icon: Mail,
    label: "Email ID",
    value: "sales@pollymoon.com",
    href: "mailto:sales@pollymoon.com"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 94138 77998",
    href: "tel:+919413877998"
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Mon – Fri: 9:00 AM – 6:00 PM IST\nSat: 9:00 AM – 1:00 PM IST"
  }
];
function emptyForm(productInterest = "") {
  return {
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    productInterest,
    message: ""
  };
}
function validate(form) {
  const errs = {};
  if (!form.contactName.trim()) errs.contactName = "Name is required.";
  if (!form.companyName.trim()) errs.companyName = "Company name is required.";
  if (!form.email.trim()) errs.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errs.email = "Enter a valid email address.";
  if (!form.message.trim()) errs.message = "Message is required.";
  return errs;
}
function Contact() {
  const { data: products = [] } = useProducts();
  const submitInquiry = useSubmitInquiry();
  const search = useSearch({ strict: false });
  const prefilledProduct = (search == null ? void 0 : search.productInterest) ?? "";
  const [form, setForm] = reactExports.useState(
    () => emptyForm(prefilledProduct)
  );
  const [errors, setErrors] = reactExports.useState({});
  const [submitted, setSubmitted] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (prefilledProduct) {
      setForm((prev) => ({ ...prev, productInterest: prefilledProduct }));
    }
  }, [prefilledProduct]);
  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: void 0 }));
  }
  function handleBlur() {
    setErrors(validate(form));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    try {
      await submitInquiry.mutateAsync(form);
      setSubmitted(true);
    } catch {
    }
  }
  const STATIC_PRODUCT_OPTIONS = [
    "Black PVC Electrical Tape",
    "Green PVC Electrical Tape",
    "White PVC Electrical Tape",
    "Red PVC Electrical Tape",
    "Yellow PVC Electrical Tape",
    "Blue PVC Electrical Tape",
    "Other/General Inquiry"
  ];
  const backendOptions = products.map((p) => p.name);
  const productOptions = backendOptions.length > 0 ? [
    ...backendOptions,
    ...prefilledProduct && !backendOptions.includes(prefilledProduct) ? [prefilledProduct] : [],
    "Other/General Inquiry"
  ] : STATIC_PRODUCT_OPTIONS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "contact.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-foreground transition-colors", children: "Home" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Contact" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground mb-2", children: "Request a Quote" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-lg font-body", children: "Submit your requirements and a Pollymoon sales engineer will respond within one business day with specifications, samples, and pricing." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: submitted ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        SuccessState,
        {
          onReset: () => {
            setForm(emptyForm());
            setErrors({});
            setSubmitted(false);
            submitInquiry.reset();
          }
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          noValidate: true,
          className: "bg-card border border-border rounded-lg p-6 sm:p-8 space-y-5",
          "data-ocid": "contact.inquiry_form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                FormField,
                {
                  id: "companyName",
                  label: "Company Name",
                  required: true,
                  error: errors.companyName,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "companyName",
                      value: form.companyName,
                      onChange: (e) => setField("companyName", e.target.value),
                      onBlur: handleBlur,
                      placeholder: "Acme Electrical Corp.",
                      required: true,
                      "data-ocid": "contact.company_name_input",
                      "aria-invalid": !!errors.companyName
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                FormField,
                {
                  id: "contactName",
                  label: "Full Name",
                  required: true,
                  error: errors.contactName,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "contactName",
                      value: form.contactName,
                      onChange: (e) => setField("contactName", e.target.value),
                      onBlur: handleBlur,
                      placeholder: "Jane Smith",
                      required: true,
                      "data-ocid": "contact.contact_name_input",
                      "aria-invalid": !!errors.contactName
                    }
                  )
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                FormField,
                {
                  id: "email",
                  label: "Email Address",
                  required: true,
                  error: errors.email,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "email",
                      type: "email",
                      value: form.email,
                      onChange: (e) => setField("email", e.target.value),
                      onBlur: handleBlur,
                      placeholder: "jane@acme.com",
                      required: true,
                      "data-ocid": "contact.email_input",
                      "aria-invalid": !!errors.email
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                FormField,
                {
                  id: "phone",
                  label: "Phone Number",
                  error: errors.phone,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "phone",
                      type: "tel",
                      value: form.phone,
                      onChange: (e) => setField("phone", e.target.value),
                      placeholder: "+91 98765 43210",
                      "data-ocid": "contact.phone_input"
                    }
                  )
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FormField,
              {
                id: "productInterest",
                label: "Product of Interest",
                error: errors.productInterest,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: form.productInterest,
                    onValueChange: (v) => setField("productInterest", v),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectTrigger,
                        {
                          id: "productInterest",
                          "data-ocid": "contact.product_interest_select",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select a product…" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: productOptions.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt, children: opt }, opt)) })
                    ]
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FormField,
              {
                id: "message",
                label: "Message / Requirements",
                required: true,
                error: errors.message,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "message",
                    value: form.message,
                    onChange: (e) => setField("message", e.target.value),
                    onBlur: handleBlur,
                    placeholder: "Describe your requirements: monthly volume, specifications, delivery location, timeline, etc.",
                    rows: 5,
                    required: true,
                    "data-ocid": "contact.message_textarea",
                    "aria-invalid": !!errors.message
                  }
                )
              }
            ),
            submitInquiry.isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": "contact.error_state",
                className: "flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-md text-sm text-destructive",
                role: "alert",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4 mt-0.5 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                    "There was a problem submitting your inquiry. Please try again or contact us directly at",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: "mailto:sales@pollymoon.com",
                        className: "underline underline-offset-2",
                        children: "sales@pollymoon.com"
                      }
                    ),
                    "."
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                size: "lg",
                className: "w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2",
                disabled: submitInquiry.isPending,
                "data-ocid": "contact.submit_button",
                children: submitInquiry.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    LoaderCircle,
                    {
                      className: "w-4 h-4 animate-spin",
                      "data-ocid": "contact.loading_state"
                    }
                  ),
                  "Submitting…"
                ] }) : "Submit Inquiry"
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-5", "data-ocid": "contact.info_panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 16 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.4, delay: 0.1 },
            className: "bg-card border border-border rounded-lg p-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-4", children: "Company Contact" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: CONTACT_DETAILS.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(ContactRow, { ...item }, item.label)) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 16 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.4, delay: 0.2 },
            className: "bg-muted/30 border border-border rounded-lg p-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-3", children: "What to Include" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-sm text-muted-foreground font-body", children: [
                "Product SKU or category",
                "Estimated monthly volume",
                "Required colors and widths",
                "Delivery location and terms",
                "Certifications required"
              ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" }),
                item
              ] }, item)) })
            ]
          }
        )
      ] })
    ] }) }) })
  ] });
}
function FormField({
  id,
  label,
  required,
  error,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Label,
      {
        htmlFor: id,
        className: "text-xs font-medium uppercase tracking-wider text-muted-foreground",
        children: [
          label,
          required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive ml-0.5", children: "*" })
        ]
      }
    ),
    children,
    error && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        "data-ocid": `contact.${id}.field_error`,
        className: "text-xs text-destructive font-body",
        role: "alert",
        children: error
      }
    )
  ] });
}
function ContactRow({
  icon: Icon,
  label,
  value,
  href
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 w-7 h-7 rounded bg-accent/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-accent" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5 font-body", children: label }),
      href ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href,
          className: "text-sm text-foreground font-body hover:text-accent transition-colors duration-200 break-words",
          children: value
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-body whitespace-pre-line break-words", children: value })
    ] })
  ] });
}
function SuccessState({ onReset }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      className: "bg-card border border-border rounded-lg p-10 text-center",
      "data-ocid": "contact.success_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-8 h-8 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-3", children: "Inquiry Received!" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 max-w-md mx-auto font-body text-sm", children: "Thank you for your interest in Pollymoon products. Our sales team will review your requirements and respond within one business day." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: onReset,
              "data-ocid": "contact.new_inquiry_button",
              children: "Submit Another Inquiry"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "bg-accent text-accent-foreground hover:bg-accent/90",
              "data-ocid": "contact.browse_products_button",
              children: "Browse Products"
            }
          ) })
        ] })
      ]
    }
  );
}
export {
  Contact
};
