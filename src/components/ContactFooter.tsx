import type { Dictionary } from "../i18n";
import { FiArrowUpRight } from "react-icons/fi";
export function ContactFooter({ copy }: { copy: Dictionary }) {
  return (
    <>
      <section className="contact-section" id="contacto">
        <p className="kicker">{copy.contact.kicker}</p>
        <h2 dangerouslySetInnerHTML={{ __html: copy.contact.title }} />
        <a className="primary-button light" href="mailto:hola@tenant.pe">
          {copy.contact.button} <FiArrowUpRight size={15} />
        </a>
        <span className="contact-note">{copy.contact.note}</span>
      </section>
      <footer>
        <span className="wordmark">
          TENART<span>/</span>01
        </span>
        <span>{copy.footer}</span>
        <span>© 2026</span>
      </footer>
    </>
  );
}
