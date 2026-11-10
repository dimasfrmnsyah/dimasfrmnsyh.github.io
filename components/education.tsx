import { education, certifications } from "@/data/education";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Container } from "@/components/container";
export function Education() {
  return (
    <Section id="education">
      <Container>
        <SectionHeading
          eyebrow="05 / KNOWLEDGE UNLOCKED"
          title="Always leveling up."
        />
        <div className="education-grid">
          {education.map((item, index) => (
            <article
              className="pixel-card education-card"
              key={item.institution}
            >
              <div className="education-top">
                <span className="small-label">{item.period}</span>
                <span aria-hidden="true">{index === 0 ? "★★" : "★"}</span>
              </div>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
              <span>{item.location}</span>
            </article>
          ))}
        </div>
        <h3 className="cert-heading">CERTIFICATIONS & CREDENTIALS</h3>
        <div className="cert-grid">
          {certifications.map((c) => (
            <div className="certificate" key={c.title}>
              <span aria-hidden="true">✦</span>
              <div>
                <h4>{c.title}</h4>
                <p>{c.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
