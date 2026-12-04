import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";

const links = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Cities", to: "/packers-and-movers" },
  { label: "Routes", to: "/routes" },
  { label: "Track", to: "/track" },
  { label: "Enquiry", to: "/enquiry" },
] as const;

const homeLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/", hash: "about" },
  { label: "Track Order", to: "/track" },
  { label: "Reviews", to: "/", hash: "reviews" },
  { label: "Contact", to: "/", hash: "contact" },
] as const;

export function Navbar({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const navigation = home ? homeLinks : links;
  return (
    <header
      className={home ? "home-header" : "fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"}
    >
      <div
        className={
          home ? "home-nav-surface" : "site-nav mx-auto max-w-7xl rounded-2xl sm:rounded-3xl"
        }
      >
        <nav
          className={
            home
              ? "home-nav"
              : "mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8"
          }
        >
          <Link
            to="/"
            className={home ? "home-brand" : "flex shrink-0 items-center"}
            aria-label="Zymar Movers & Packers — Home"
          >
            <img
              src="/zymar-logo.png"
              alt="Zymar"
              width={510}
              height={150}
              className={home ? "" : "h-9 w-auto max-w-full sm:h-11"}
            />
            {home && <span>Transport &amp; Logistics</span>}
          </Link>

          <ul
            className={
              home ? "home-nav-links" : "hidden items-center gap-5 text-sm font-semibold lg:flex"
            }
          >
            {navigation.map((link) => (
              <li key={link.label}>
                {home && link.label === "Services" ? (
                  <details className="home-services-menu">
                    <summary>
                      Services <ChevronDown size={13} aria-hidden="true" />
                    </summary>
                    <div>
                      <Link to="/services">All Services</Link>
                      <Link to="/packers-and-movers">Cities We Serve</Link>
                      <Link to="/routes">Intercity Routes</Link>
                    </div>
                  </details>
                ) : (
                  <Link
                    to={link.to}
                    hash={"hash" in link ? link.hash : undefined}
                    className={
                      home && link.label === "Home"
                        ? "glossy-button home-nav-current"
                        : "transition-colors hover:text-red"
                    }
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className={home ? "home-nav-actions" : "hidden shrink-0 items-center gap-3 lg:flex"}>
            <a
              href="tel:+918439973125"
              className={
                home
                  ? "home-nav-phone"
                  : "glossy-button inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
              }
            >
              <Phone size={17} aria-hidden="true" /> {home ? "+91 84399 73125" : "24/7 Support"}
            </a>
            {home && (
              <Link to="/enquiry" className="glossy-button home-nav-quote">
                Get Quote <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>

          <button
            aria-label="Toggle menu"
            aria-controls="mobile-navigation"
            aria-expanded={open}
            className={home ? "home-menu-toggle" : "p-2 text-foreground lg:hidden"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className={
            home
              ? "home-mobile-nav card-surface"
              : "card-surface mx-4 mt-2 space-y-1 rounded-xl p-4 shadow-lg sm:mx-6 lg:hidden"
          }
        >
          {navigation.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              hash={"hash" in link ? link.hash : undefined}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-red/10 hover:text-red"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+918439973125"
            className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 font-semibold text-white"
          >
            <Phone size={16} aria-hidden="true" /> 24/7 Support · 8439973125
          </a>
        </div>
      )}
    </header>
  );
}
