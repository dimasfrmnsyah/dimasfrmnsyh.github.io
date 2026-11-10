"use client";
import { useEffect, useState } from "react";
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 600);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return visible ? (
    <a
      className="back-top pixel-button secondary"
      href="#home"
      aria-label="Back to top"
    >
      ↑
    </a>
  ) : null;
}
