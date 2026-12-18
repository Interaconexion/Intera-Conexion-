import { HERO_CATALOG_WHATSAPP_URL } from "../data";
import { WhatsAppIcon } from "./SocialIcons";

export default function WhatsAppFloat() {
  return (
    <a
      href={HERO_CATALOG_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Cotizar por WhatsApp con INTERA"
      title="Cotizar por WhatsApp"
      id="floating-whatsapp-btn"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center gap-2.5 h-12 w-12 sm:h-13 sm:w-auto sm:px-5 rounded-full bg-[#2E9E8F] hover:bg-[#0E3B43] text-white shadow-lg shadow-[#0E3B43]/25 border border-white/15 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B43]"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
