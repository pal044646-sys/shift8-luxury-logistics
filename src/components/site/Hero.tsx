import {
  ArrowRight,
  Building2,
  Car,
  Crown,
  Handshake,
  Home,
  Images,
  MapPin,
  Route,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { HeroContact } from "./ContactActions";

const services = [
  { icon: Home, label: "House Shifting", slug: "house-shifting" },
  { icon: Building2, label: "Office Relocation", slug: "office-relocation" },
  { icon: Car, label: "Car & Bike Transport", slug: "car-transportation" },
  { icon: Route, label: "Intercity Moving", slug: "intercity-moving" },
];

export function Hero() {
  return (
    <section id="home" className="home-hero">
      <div className="home-corner home-corner-top" aria-hidden="true" />
      <div className="home-corner home-corner-bottom" aria-hidden="true" />
      <div className="home-hero-layout">
        <div className="home-hero-copy">
          <div className="home-hero-eyebrow">
            <span>
              India&apos;s Premiu
              <span className="home-premium-letter">
                m<Crown aria-hidden="true" />
              </span>
            </span>
          </div>
          <h1>
            Packers &amp;
            <br /> Movers{" "}
            <span className="home-headline-accent">
              Across <em>India</em>
            </span>
          </h1>
          <p className="home-hero-tagline">Move Smarter. Live Better.</p>
          <ul className="home-benefits">
            <li>
              <ShieldCheck aria-hidden="true" /> Safe &amp; Secure
            </li>
            <li>
              <Zap aria-hidden="true" /> Fast Delivery
            </li>
            <li>
              <Handshake aria-hidden="true" /> Reliable Service
            </li>
          </ul>

          <div className="home-hero-actions">
            <Link to="/enquiry" className="glossy-button home-quote">
              Get Free Quote <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/" hash="recent-moves" className="home-moves-link">
              <span>
                <Images aria-hidden="true" />
              </span>{" "}
              See Recent Moves
            </Link>
          </div>
          <HeroContact />
          <Link to="/" hash="reviews" className="home-review-link">
            <div className="home-stars" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} />
              ))}
            </div>
            <span>See what customers say</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="home-service-panel">
          <p className="home-location">
            <MapPin aria-hidden="true" />
            From Haridwar to Anywhere in India
          </p>
          <div className="home-service-links">
            {services.map(({ icon: Icon, label, slug }) => (
              <Link key={slug} to="/services/$service" params={{ service: slug }}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
