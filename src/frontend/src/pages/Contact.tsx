import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Link, useSearch } from "@tanstack/react-router";
import {
  Building2,
  CheckCircle,
  ChevronRight,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useProducts, useSubmitInquiry } from "../hooks/useBackend";
import type { InquiryFormData } from "../types";

// ─── Static contact details ───────────────────────────────────────────────────

const CONTACT_DETAILS = [
  {
    icon: Building2,
    label: "Company",
    value: "Pollymoon Electrical Solutions",
  },
  {
    icon: MapPin,
    label: "Address",
    value:
      "Plot no. 2, Karni Vihar Road 17\nVishwakarma Industrial Area\nJaipur, Rajasthan",
  },
  {
    icon: Mail,
    label: "Email ID",
    value: "sales@pollymoon.com",
    href: "mailto:sales@pollymoon.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 94138 77998",
    href: "tel:+919413877998",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Mon – Fri: 9:00 AM – 6:00 PM IST\nSat: 9:00 AM – 1:00 PM IST",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function emptyForm(productInterest = ""): InquiryFormData {
  return {
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    productInterest,
    message: "",
  };
}

type FieldErrors = Partial<Record<keyof InquiryFormData, string>>;

function validate(form: InquiryFormData): FieldErrors {
  const errs: FieldErrors = {};
  if (!form.contactName.trim()) errs.contactName = "Name is required.";
  if (!form.companyName.trim()) errs.companyName = "Company name is required.";
  if (!form.email.trim()) errs.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errs.email = "Enter a valid email address.";
  if (!form.message.trim()) errs.message = "Message is required.";
  return errs;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function Contact() {
  const { data: products = [] } = useProducts();
  const submitInquiry = useSubmitInquiry();

  // Pre-fill from URL search param
  const search = useSearch({ strict: false }) as { productInterest?: string };
  const prefilledProduct = search?.productInterest ?? "";

  const [form, setForm] = useState<InquiryFormData>(() =>
    emptyForm(prefilledProduct),
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledProduct) {
      setForm((prev) => ({ ...prev, productInterest: prefilledProduct }));
    }
  }, [prefilledProduct]);

  function setField(key: keyof InquiryFormData, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleBlur() {
    setErrors(validate(form));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    try {
      await submitInquiry.mutateAsync(form);
      setSubmitted(true);
    } catch {
      // error surfaced via submitInquiry.isError
    }
  }

  // Build product options — merge backend products with prefilled value if needed
  const STATIC_PRODUCT_OPTIONS = [
    "Black PVC Electrical Tape",
    "Green PVC Electrical Tape",
    "White PVC Electrical Tape",
    "Red PVC Electrical Tape",
    "Yellow PVC Electrical Tape",
    "Blue PVC Electrical Tape",
    "Other/General Inquiry",
  ];
  const backendOptions = products.map((p) => p.name);
  const productOptions =
    backendOptions.length > 0
      ? [
          ...backendOptions,
          ...(prefilledProduct && !backendOptions.includes(prefilledProduct)
            ? [prefilledProduct]
            : []),
          "Other/General Inquiry",
        ]
      : STATIC_PRODUCT_OPTIONS;

  return (
    <div data-ocid="contact.page">
      {/* ── Page header ── */}
      <section className="bg-card border-b border-border py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground">Contact</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Request a Quote
          </h1>
          <p className="text-muted-foreground max-w-lg font-body">
            Submit your requirements and a Pollymoon sales engineer will respond
            within one business day with specifications, samples, and pricing.
          </p>
        </div>
      </section>

      {/* ── Two-column layout ── */}
      <section className="bg-background py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* ── Form (left / 2-cols) ── */}
            <div className="lg:col-span-2">
              {submitted ? (
                <SuccessState
                  onReset={() => {
                    setForm(emptyForm());
                    setErrors({});
                    setSubmitted(false);
                    submitInquiry.reset();
                  }}
                />
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-card border border-border rounded-lg p-6 sm:p-8 space-y-5"
                  data-ocid="contact.inquiry_form"
                >
                  {/* Row 1: Company + Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField
                      id="companyName"
                      label="Company Name"
                      required
                      error={errors.companyName}
                    >
                      <Input
                        id="companyName"
                        value={form.companyName}
                        onChange={(e) =>
                          setField("companyName", e.target.value)
                        }
                        onBlur={handleBlur}
                        placeholder="Acme Electrical Corp."
                        required
                        data-ocid="contact.company_name_input"
                        aria-invalid={!!errors.companyName}
                      />
                    </FormField>

                    <FormField
                      id="contactName"
                      label="Full Name"
                      required
                      error={errors.contactName}
                    >
                      <Input
                        id="contactName"
                        value={form.contactName}
                        onChange={(e) =>
                          setField("contactName", e.target.value)
                        }
                        onBlur={handleBlur}
                        placeholder="Jane Smith"
                        required
                        data-ocid="contact.contact_name_input"
                        aria-invalid={!!errors.contactName}
                      />
                    </FormField>
                  </div>

                  {/* Row 2: Email + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField
                      id="email"
                      label="Email Address"
                      required
                      error={errors.email}
                    >
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setField("email", e.target.value)}
                        onBlur={handleBlur}
                        placeholder="jane@acme.com"
                        required
                        data-ocid="contact.email_input"
                        aria-invalid={!!errors.email}
                      />
                    </FormField>

                    <FormField
                      id="phone"
                      label="Phone Number"
                      error={errors.phone}
                    >
                      <Input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setField("phone", e.target.value)}
                        placeholder="+91 98765 43210"
                        data-ocid="contact.phone_input"
                      />
                    </FormField>
                  </div>

                  {/* Product Interest */}
                  <FormField
                    id="productInterest"
                    label="Product of Interest"
                    error={errors.productInterest}
                  >
                    <Select
                      value={form.productInterest}
                      onValueChange={(v) => setField("productInterest", v)}
                    >
                      <SelectTrigger
                        id="productInterest"
                        data-ocid="contact.product_interest_select"
                      >
                        <SelectValue placeholder="Select a product…" />
                      </SelectTrigger>
                      <SelectContent>
                        {productOptions.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormField>

                  {/* Message */}
                  <FormField
                    id="message"
                    label="Message / Requirements"
                    required
                    error={errors.message}
                  >
                    <Textarea
                      id="message"
                      value={form.message}
                      onChange={(e) => setField("message", e.target.value)}
                      onBlur={handleBlur}
                      placeholder="Describe your requirements: monthly volume, specifications, delivery location, timeline, etc."
                      rows={5}
                      required
                      data-ocid="contact.message_textarea"
                      aria-invalid={!!errors.message}
                    />
                  </FormField>

                  {/* Submission error */}
                  {submitInquiry.isError && (
                    <div
                      data-ocid="contact.error_state"
                      className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-md text-sm text-destructive"
                      role="alert"
                    >
                      <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <p>
                        There was a problem submitting your inquiry. Please try
                        again or contact us directly at{" "}
                        <a
                          href="mailto:sales@pollymoon.com"
                          className="underline underline-offset-2"
                        >
                          sales@pollymoon.com
                        </a>
                        .
                      </p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2"
                    disabled={submitInquiry.isPending}
                    data-ocid="contact.submit_button"
                  >
                    {submitInquiry.isPending ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          data-ocid="contact.loading_state"
                        />
                        Submitting…
                      </>
                    ) : (
                      "Submit Inquiry"
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* ── Contact info (right) ── */}
            <aside className="space-y-5" data-ocid="contact.info_panel">
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-card border border-border rounded-lg p-6"
              >
                <h3 className="font-display font-semibold text-foreground mb-4">
                  Company Contact
                </h3>
                <div className="space-y-4">
                  {CONTACT_DETAILS.map((item) => (
                    <ContactRow key={item.label} {...item} />
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-muted/30 border border-border rounded-lg p-6"
              >
                <h3 className="font-display font-semibold text-foreground mb-3">
                  What to Include
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground font-body">
                  {[
                    "Product SKU or category",
                    "Estimated monthly volume",
                    "Required colors and widths",
                    "Delivery location and terms",
                    "Certifications required",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function FormField({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label
        htmlFor={id}
        className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
      >
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
      </Label>
      {children}
      {error && (
        <p
          data-ocid={`contact.${id}.field_error`}
          className="text-xs text-destructive font-body"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 w-7 h-7 rounded bg-accent/10 flex items-center justify-center shrink-0">
        <Icon className="w-3.5 h-3.5 text-accent" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5 font-body">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className="text-sm text-foreground font-body hover:text-accent transition-colors duration-200 break-words"
          >
            {value}
          </a>
        ) : (
          <p className="text-sm text-foreground font-body whitespace-pre-line break-words">
            {value}
          </p>
        )}
      </div>
    </div>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-lg p-10 text-center"
      data-ocid="contact.success_state"
    >
      <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-5">
        <CheckCircle className="w-8 h-8 text-accent" />
      </div>
      <h2 className="font-display text-2xl font-bold text-foreground mb-3">
        Inquiry Received!
      </h2>
      <p className="text-muted-foreground mb-6 max-w-md mx-auto font-body text-sm">
        Thank you for your interest in Pollymoon products. Our sales team will
        review your requirements and respond within one business day.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Button
          variant="outline"
          onClick={onReset}
          data-ocid="contact.new_inquiry_button"
        >
          Submit Another Inquiry
        </Button>
        <Link to="/products">
          <Button
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            data-ocid="contact.browse_products_button"
          >
            Browse Products
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
