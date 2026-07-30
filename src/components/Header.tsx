"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { siteContent } from "@/content/siteContent";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const closeMenu = (returnFocus = false) => {
    setIsOpen(false);
    if (returnFocus) {
      requestAnimationFrame(() => menuButtonRef.current?.focus());
    }
  };

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        انتقل إلى المحتوى
      </a>
      <div className="header-inner">
        <a className="brand-link" href="#top" aria-label="العودة إلى بداية الصفحة">
          <Image
            src="/brand/aura-logo.png"
            alt="شعار AURA"
            width={146}
            height={41}
            priority
          />
        </a>

        <nav className="desktop-navigation" aria-label="التنقل الرئيسي">
          {siteContent.header.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a className="header-cta" href="#contact">
            {siteContent.header.cta}
          </a>
        </nav>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label="فتح قائمة التنقل"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(true)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      <div
        className={`mobile-menu ${isOpen ? "is-open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!isOpen}
      >
        <div className="mobile-menu-heading">
          <span>القائمة</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="menu-close"
            aria-label="إغلاق قائمة التنقل"
            onClick={() => closeMenu(true)}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <nav aria-label="التنقل على الهاتف">
          {siteContent.header.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => closeMenu()}
              tabIndex={isOpen ? 0 : -1}
            >
              {link.label}
            </a>
          ))}
          <a
            className="header-cta"
            href="#contact"
            onClick={() => closeMenu()}
            tabIndex={isOpen ? 0 : -1}
          >
            {siteContent.header.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}
