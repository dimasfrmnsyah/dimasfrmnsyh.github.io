import { Container } from "@/components/container";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
export function About() {
  return (
    <Section id="about">
      <Container>
        <div className="about-grid">
          <div>
            <SectionHeading
              eyebrow="01 / PLAYER PROFILE"
              title="A developer. A builder. A lifelong learner."
            />
            <div className="about-stats">
              <div>
                <strong>5+</strong>
                <span>YEARS OF EXPERIENCE</span>
              </div>
              <div>
                <strong>WEB + AI</strong>
                <span>CONNECTED BY CODE</span>
              </div>
            </div>
          </div>
          <div className="about-copy">
            <p>
              I’m Dimas, a fullstack and backend developer based in Bandung,
              Indonesia. I build scalable applications, RESTful APIs, and the
              services that keep digital products running.
            </p>
            <p>
              My work spans system architecture, microservices, and end-to-end
              software development. I also integrate LLMs and generative AI into
              applications, from chatbots to workflow automation.
            </p>
            <p>
              Alongside building software, I teach Software Engineering, Web
              Development, and Database Systems at Satu University.
            </p>
            <a className="text-link" href="/book/">
              OPEN MY RESEARCH BOOK <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
