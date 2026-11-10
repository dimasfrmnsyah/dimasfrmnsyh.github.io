import { Container } from "@/components/container";
export function Footer() {
  return (
    <footer className="pixel-footer">
      <Container>
        <a className="brand" href="#home">
          &gt;_ DIMAS.
        </a>
        <p>© {new Date().getFullYear()} Dimas Firmansyah</p>
        <span>BUILT WITH PURPOSE. AND PIXELS.</span>
      </Container>
    </footer>
  );
}
