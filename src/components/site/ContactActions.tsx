import { MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/data/seo";

const phoneHref = `tel:${SITE.phoneRaw}`;

function ContactLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      <a className="contact-button contact-call" href={phoneHref}>
        <Phone aria-hidden="true" />
        {mobile ? "CALL NOW" : "Call Now"}
      </a>
      <a
        className="contact-button contact-whatsapp"
        href={SITE.waLink}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle aria-hidden="true" />
        {mobile ? "WHATSAPP" : "WhatsApp"}
      </a>
    </>
  );
}

export function HeroContact() {
  return (
    <section className="hero-contact" aria-label="Contact Zymar">
      <ContactLinks />
    </section>
  );
}

export function MobileContactBar() {
  return (
    <nav className="mobile-contact-bar" aria-label="Quick contact">
      <ContactLinks mobile />
    </nav>
  );
}
