import { FaWhatsapp } from "react-icons/fa";
import type { Dictionary } from "../i18n";

export function WhatsAppButton({
  contact,
}: {
  contact: Dictionary["contact"];
}) {
  const message = encodeURIComponent(contact.whatsappMessage);
  const href = `https://wa.me/51950759293?text=${message}`;

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={contact.whatsappAria}
      title={contact.whatsappAria}
    >
      <span className="whatsapp-label">{contact.whatsappLabel}</span>
      <FaWhatsapp size={26} aria-hidden="true" />
    </a>
  );
}
