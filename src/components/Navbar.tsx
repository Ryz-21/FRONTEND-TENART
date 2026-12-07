import { useEffect, useState } from "react";
import type { Language, Dictionary } from "../i18n";
import { FiArrowUpRight } from "react-icons/fi";

type Props = {
  copy: Dictionary;
  language: Language;
  activeSection: string;
  onLanguageChange: (language: Language) => void;
};

export function Navbar({
  copy,
  language,
  activeSection,
  onLanguageChange,
}: Props) {
  const next = language === "es" ? "EN" : language === "en" ? "RU" : "ES";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`topbar${scrolled ? " is-scrolled" : ""}`}>
      <a className="wordmark" href="#inicio">
        TENART<span>/</span>01
      </a>
      <div className="nav-links">
        <a
          className={activeSection === "inicio" ? "active" : ""}
          href="#inicio"
        >
          {copy.nav.home}
        </a>
        <a
          className={activeSection === "producto" ? "active" : ""}
          href="#producto"
        >
          {copy.nav.product}
        </a>
        <a className={activeSection === "pagos" ? "active" : ""} href="#pagos">
          {copy.nav.payments}
        </a>
        <a
          className={activeSection === "proceso" ? "active" : ""}
          href="#proceso"
        >
          {copy.nav.process}
        </a>
      </div>
      <div className="nav-tools">
        <a className="nav-cta" href="#contacto">
          {copy.nav.contact} <FiArrowUpRight size={14} />
        </a>
        <button
          className="language-button"
          onClick={() => onLanguageChange(next.toLowerCase() as Language)}
          aria-label="Change language"
        >
          {language.toUpperCase()}
        </button>
      </div>
    </nav>
  );
}
