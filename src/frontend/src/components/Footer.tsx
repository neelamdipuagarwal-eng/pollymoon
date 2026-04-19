import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Zap } from "lucide-react";

const year = new Date().getFullYear();
const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "pollymoon")}`;

const PRODUCT_LINKS = [
  { label: "PVC Electrical Tape", href: "/products" },
  { label: "Flame-Retardant Tape", href: "/products" },
  { label: "High-Voltage Series", href: "/products" },
  { label: "Color-Coded Series", href: "/products" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "/#about" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Industries Served", href: "/#industries" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center shrink-0">
                <Zap
                  className="w-4 h-4 text-primary-foreground"
                  strokeWidth={2.5}
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-base font-semibold text-foreground">
                  Pollymoon
                </span>
                <span className="text-[9px] uppercase tracking-widest text-muted-foreground">
                  Electrical Solutions
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Industrial-grade PVC electrical tape engineered for
              high-performance applications. Trusted by contractors and OEMs
              worldwide.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-foreground mb-4">
              Products
            </h4>
            <ul className="space-y-2.5">
              {PRODUCT_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-foreground mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-foreground mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                <span>
                  Plot no. 2, Karni Vihar Road 17
                  <br />
                  Vishwakarma Industrial Area
                  <br />
                  Jaipur, Rajasthan
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 shrink-0 text-accent" />
                <a
                  href="tel:+919413877998"
                  className="hover:text-foreground transition-colors"
                >
                  +91 94138 77998
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 shrink-0 text-accent" />
                <a
                  href="mailto:sales@pollymoon.com"
                  className="hover:text-foreground transition-colors"
                >
                  sales@pollymoon.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {year} Pollymoon Electrical Solutions. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={utm}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
