import {
  CONTACT_CTA_DESCRIPTION,
  CONTACT_CTA_EMAIL,
  CONTACT_CTA_PHONE,
} from "./contactCtaContent";

const phoneHref = `tel:${CONTACT_CTA_PHONE.replace(/[^\d+]/g, "")}`;

export function ContactCtaSection() {
  return (
    <section
      id="contact"
      className="contact-cta w-full"
      aria-labelledby="contact-cta-heading"
    >
      <div className="contact-cta-inner">
        <h2 id="contact-cta-heading" className="contact-cta-heading">
          <span className="contact-cta-heading-solid">Contact With</span>
          <span className="contact-cta-heading-outline"> Us.</span>
        </h2>

        <div className="contact-cta-foot">
          <p className="contact-cta-description">{CONTACT_CTA_DESCRIPTION}</p>
          <p className="contact-cta-channels">
            <a href={`mailto:${CONTACT_CTA_EMAIL}`}>{CONTACT_CTA_EMAIL}</a>
            <span className="contact-cta-sep" aria-hidden>
              ·
            </span>
            <a href={phoneHref}>{CONTACT_CTA_PHONE}</a>
          </p>
        </div>
      </div>
    </section>
  );
}