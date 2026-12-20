"use client";
import { useEffect, useRef, useState } from "react";
import Brand from "./Brand";
import Icon from "@/components/shared/Icon";
import { navigationItems } from "@/data/navigation";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 72);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (navRef.current?.contains(target) || menuToggleRef.current?.contains(target)) return;
      setMenuOpen(false);
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return <header className={"site-header" + (scrolled ? " site-header--scrolled" : "")}><div className="header-inner">
    <Brand />
    <nav ref={navRef} className={"main-nav" + (menuOpen ? " main-nav--open" : "")} aria-label="Main navigation">
      {navigationItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
      <a className="nav-book-mobile" href="/reservations" onClick={() => setMenuOpen(false)}>Make a reservation <Icon name="arrow" size={16} /></a>
    </nav>
    <a className="header-cta" href="/reservations">Make a reservation <Icon name="arrow" size={16} /></a>
    <button ref={menuToggleRef} className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}><Icon name={menuOpen ? "close" : "menu"} size={23} /></button>
  </div></header>;
}
