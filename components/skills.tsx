import { skillGroups } from "@/data/skills";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Container } from "@/components/container";
export function Skills() {
  return (
    <Section id="skills">
      <Container>
        <SectionHeading
          eyebrow="04 / INVENTORY"
          title="Tools of the trade."
          description="The technologies I use to turn requirements into working systems."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="pixel-card skill-card" key={group.title}>
              <div className="skill-title">
                <span className="skill-icon" aria-hidden="true">
                  {["{ }", "</>", "[=]", "# #", "*_* "][index]}
                </span>
                <h3>{group.title}</h3>
              </div>
              <div className="tags">
                {group.skills.map((skill) => (
                  <span key={skill.name}>{skill.name}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
