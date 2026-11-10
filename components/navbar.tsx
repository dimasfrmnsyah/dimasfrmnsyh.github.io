"use client";
import { useEffect, useState } from "react";
import { navItems } from "@/data/navigation";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const update = () => {
      let current = "home";
      for (const item of navItems) {
        const element = document.querySelector(item.href);
        if (element && element.getBoundingClientRect().top <= 160)
          current = item.href.slice(1);
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className="pixel-nav">
      <div className="nav-inner">
        <a className="brand" href="#home" aria-label="Dimas Firmansyah home">
          <span aria-hidden="true">&gt;_</span> DIMAS
          <span className="brand-dot">.</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "CLOSE ×" : "MENU +"}
        </button>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={open ? "is-open" : ""}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              document
                .querySelector<HTMLButtonElement>(".menu-toggle")
                ?.focus();
            }
          }}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={
                active === item.href.slice(1) ? "location" : undefined
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
