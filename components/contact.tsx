import { contactEmail, contactLocation, whatsappHref } from "@/data/contact";
import { socials } from "@/data/socials";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { ContactForm } from "@/components/contact-form";
export function Contact() {
  return (
    <Section id="contact" className="contact-section">
      <Container>
        <div className="contact-grid">
          <div>
            <p className="eyebrow">06 / START A CONVERSATION</p>
            <h2>
              GREAT THINGS
              <br />
              START WITH
              <br />
              <span>“HELLO.”</span>
            </h2>
            <p>
              Have a project in mind, a role to discuss, or an idea worth
              building? Let’s connect.
            </p>
            <div className="contact-links">
              <a href={`mailto:${contactEmail}`}>{contactEmail} ↗</a>
              <a href={whatsappHref} target="_blank" rel="noreferrer">
                +62 899 4106 932 ↗
              </a>
              {socials
                .filter((s) => s.label === "LinkedIn")
                .map((s) => (
                  <a
                    href={s.href}
                    key={s.label}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {s.label} ↗
                  </a>
                ))}
            </div>
            <p className="contact-location">
              <span className="status-square" />
              {contactLocation}
            </p>
          </div>
          <div className="pixel-card contact-panel">
            <h3>LET’S BUILD SOMETHING.</h3>
            <ContactForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
