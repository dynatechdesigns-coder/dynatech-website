"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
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
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuTrigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuTrigger.current?.focus();
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled || open ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <Link href="/" aria-label="Dynatech Labs — back to top" onClick={() => setOpen(false)}>
          <Wordmark size={30} />
        </Link>
        <nav aria-label="Main">
          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={(pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href+"/"))) ? "page" : undefined}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <Link className="btn btn-primary btn-sm nav-cta" href="/hire-me" aria-current={pathname === "/hire-me" ? "page" : undefined}>
          Hire Me
        </Link>
        <button
          ref={menuTrigger}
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
        <Link className="btn btn-primary" href="/hire-me" aria-current={pathname === "/hire-me" ? "page" : undefined} onClick={() => setOpen(false)}>
          Hire Me
        </Link>
      </div>
    </header>
  );
}
