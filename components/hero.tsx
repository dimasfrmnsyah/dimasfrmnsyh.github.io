import { Container } from "@/components/container";
import { PixelScene } from "@/components/pixel-scene";
import { heroTechStack } from "@/data/hero";
export function Hero() {
  return (
    <section id="home" className="pixel-hero">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-square" /> WEB & BACKEND DEVELOPER
            </p>
            <h1>
              HI, I’M
              <br />
              <span>DIMAS</span>
              <br />
              FIRMANSYAH<span className="hero-period">.</span>
            </h1>
            <p className="hero-intro">
              Building the logic.
              <br />
              Connecting the possibilities.
            </p>
            <p className="hero-description">
              5+ years crafting web applications, backend services, and
              AI-powered solutions. From the first API to the final experience.
            </p>
            <div className="button-row">
              <a className="pixel-button" href="#projects">
                EXPLORE WORK <span aria-hidden="true">↘</span>
              </a>
              <a
                className="pixel-button secondary"
                href="/cv.pdf"
                download="Dimas_Firmansyah_CV_Oct-2026.pdf"
              >
                GET MY CV <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <PixelScene />
        </div>
        <div className="hero-bottom">
          <span className="small-label">MY EVERYDAY TOOLKIT</span>
          <div>
            {heroTechStack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <a href="#about" aria-label="Scroll to about">
            SCROLL TO EXPLORE ↓
          </a>
        </div>
      </Container>
    </section>
  );
}
