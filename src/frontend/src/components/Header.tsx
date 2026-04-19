import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Zap } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            data-ocid="header.logo_link"
          >
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center shrink-0 group-hover:bg-primary/90 transition-colors duration-200">
              <Zap
                className="w-4 h-4 text-primary-foreground"
                strokeWidth={2.5}
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-semibold tracking-tight text-foreground">
                Pollymoon
              </span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-body">
                Electrical Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 text-sm font-medium rounded transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-primary bg-primary/8"
                    : "text-foreground/70 hover:text-foreground hover:bg-muted"
                }`}
                data-ocid={`header.nav_${link.label.toLowerCase()}_link`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/admin" data-ocid="header.admin_link">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground text-xs"
              >
                Admin
              </Button>
            </Link>
            <Link
              to="/contact"
              search={{ productInterest: undefined }}
              data-ocid="header.request_quote_button"
            >
              <Button
                size="sm"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-medium"
              >
                Request a Quote
              </Button>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded text-foreground hover:bg-muted transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            data-ocid="header.mobile_menu_toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <nav className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="px-3 py-2.5 text-sm font-medium rounded text-foreground/80 hover:text-foreground hover:bg-muted transition-colors"
                onClick={() => setMobileOpen(false)}
                data-ocid={`header.mobile_nav_${link.label.toLowerCase()}_link`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/admin"
              className="px-3 py-2.5 text-sm font-medium rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              onClick={() => setMobileOpen(false)}
              data-ocid="header.mobile_admin_link"
            >
              Admin
            </Link>
            <div className="pt-2 pb-1">
              <Link
                to="/contact"
                search={{ productInterest: undefined }}
                onClick={() => setMobileOpen(false)}
              >
                <Button
                  size="sm"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Request a Quote
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
