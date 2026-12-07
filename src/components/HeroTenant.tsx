import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import type { Dictionary } from "../i18n";

export const brands = [
  { name: "RASS", color: "#d4473e", ink: "#f7f4ef", label: "Streetwear" },
  { name: "NÓMADA", color: "#8d6870", ink: "#f7f4ef", label: "Luxury" },
  { name: "LIMA 1998", color: "#a7b7a0", ink: "#242321", label: "Minimal" },
];

export function HeroTenant({
  copy,
  index,
  onThemeChange,
}: {
  copy: Dictionary;
  index: number;
  onThemeChange: (index: number) => void;
}) {
  const brand = brands[index];
  return (
    <section className="hero" id="inicio">
      <div className="hero-copy">
        <p className="kicker">
          <span className="pulse" /> {copy.hero.kicker}
        </p>
        <h1 dangerouslySetInnerHTML={{ __html: copy.hero.title }} />
        <p className="hero-lede">{copy.hero.lede}</p>
        <div className="hero-actions">
          <a className="primary-button" href="#contacto">
            {copy.hero.primary} <FiArrowUpRight size={15} />
          </a>
          <a className="quiet-link" href="#producto">
            {copy.hero.secondary} <FiArrowDown size={14} />
          </a>
        </div>
        <div className="hero-proof">
          <strong>{copy.hero.proof}</strong>
          <span>{copy.hero.proofText}</span>
        </div>
      </div>
      <div className="showcase">
        <div className="showcase-head">
          <span>{copy.hero.preview}</span>
          <span>{copy.hero.online}</span>
        </div>
        <div
          className="storefront"
          style={{ backgroundColor: brand.color, color: brand.ink }}
        >
          <div className="storefront-top">
            <strong>{brand.name}</strong>
            <span>{copy.hero.shop}</span>
            <b>{copy.hero.bag}</b>
          </div>
          <div className="storefront-main">
            <p>{copy.hero.collection}</p>
            <h2>
              Wear
              <br />
              <em>your point</em>
              <br />
              of view.
            </h2>
            <button>
              {copy.hero.explore} <FiArrowUpRight size={14} />
            </button>
          </div>
          <div className="storefront-image">
            <div className="garment" />
            <span>01 / 04</span>
          </div>
        </div>
        <div className="brand-picker">
          <span>{copy.hero.tryIdentity}</span>
          <div>
            {brands.map((item, itemIndex) => (
              <button
                key={item.name}
                aria-label={item.label}
                className={itemIndex === index ? "selected" : ""}
                style={{ background: item.color }}
                onClick={() => onThemeChange(itemIndex)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
