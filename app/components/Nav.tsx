"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Wordmark } from "./Logo";
import { Close, Menu } from "./Icons";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/cybersecurity", label: "Cybersecurity" },
  { href: "/services", label: "Services" },
  { href: "/creative", label: "Creative" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/links", label: "Links" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`nav ${scrolled || open ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="/" aria-label="Dynatech Labs — back to top" onClick={() => setOpen(false)}>
          <Wordmark size={30} />
        </a>
        <nav aria-label="Main">
          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={(pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href+"/"))) ? "page" : undefined}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-primary btn-sm nav-cta" href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>
          Let&apos;s talk
        </a>
        <button
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? "open" : ""}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} aria-current={(pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href+"/"))) ? "page" : undefined} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="btn btn-primary" href="/contact" onClick={() => setOpen(false)}>
          Contact me
        </a>
      </div>
    </header>
  );
}
