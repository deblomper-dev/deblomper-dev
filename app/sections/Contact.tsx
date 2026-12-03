import { ContactForm } from "@/app/components/ContactForm";
import { CopyButton } from "@/app/components/CopyButton";
import { contactLinks, site } from "@/lib/data/site";
import "./story.css";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section contact-section reference-contact">
      <div className="container">
        {site.openToWork ? (
          <p className="avail reveal"><i aria-hidden="true" />Taking on backend roles and contract systems work</p>
        ) : null}
        <div className="contact-email-block reveal">
          <h2 id="contact-heading"><a href={`mailto:${site.email}`} className="mail">{site.email}</a></h2>
          <CopyButton text={site.email} label="Copy email" className="contact-copy" />
        </div>
        <div className="contact-layout">
          <div className="side">
            <p className="ask">Tell me about the system you’re building, or the one that keeps falling over. I’ll reply by email.</p>
            <div className="btns">
              {contactLinks.filter(({ label }) => label !== "Email").map(({ label, value, href }) => (
                <a key={label} className="reference-button" href={href} target="_blank" rel="noreferrer noopener">{label} / {value}</a>
              ))}
            </div>
          </div>
          <div className="contact-form-panel reference-form reveal">
            <h3>Drop me a note</h3>
            <p className="contact-form-intro">A question, an idea, or a simple hello.</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
