import { experiences } from "@/data/experience";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Container } from "@/components/container";
export function Experience() {
  return (
    <Section id="experience">
      <Container>
        <SectionHeading
          eyebrow="03 / THE JOURNEY"
          title="Experience, earned."
          description="Building products, solving problems, and sharing what I learn."
        />
        <div className="experience-list">
          {experiences.map((item, index) => (
            <article className="experience-item" key={item.company}>
              <div className="experience-meta">
                <span className="experience-number">0{index + 1}</span>
                <p>{item.period}</p>
                <span>{item.location}</span>
              </div>
              <div className="experience-body">
                <p className="small-label">{item.company}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul>
                  {item.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
