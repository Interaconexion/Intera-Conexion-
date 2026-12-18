import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_WHATSAPP_URL } from "../data";
import { WhatsAppIcon } from "./SocialIcons";
import BrandLogo from "./BrandLogo";

const NAV_LINKS = [
  { label: "Líneas", href: "#lineas" },
  { label: "Modelos de Abastecimiento", href: "#abastecimiento" },
  { label: "Por qué INTERA", href: "#por-que-intera" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#0E3B43]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-16 md:h-20">
          {/* Izquierda: Logo oficial + descriptor pequeño */}
          <a
            href="#inicio"
            className="inline-flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E9E8F] rounded-sm"
            id="header-brand-link"
            aria-label="INTERA Conexión — Inicio"
          >
            <BrandLogo className="h-7 sm:h-8 md:h-9" />
            <span
              className="hidden sm:block h-5 w-px bg-[#0E3B43]/15 shrink-0"
              aria-hidden="true"
            />
            <span className="hidden sm:inline text-[11px] font-medium tracking-[0.04em] text-[#5C6F73] whitespace-nowrap">
              Distribución Comercial
            </span>
          </a>

          {/* Centro: Enlaces de navegación */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#5C6F73] hover:text-[#0E3B43] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#2E9E8F] hover:after:w-full after:transition-[width] after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E9E8F] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Derecha: CTA principal WhatsApp */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href={NAV_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2E9E8F] hover:bg-[#237F73] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B43]"
              style={{ minHeight: "42px" }}
              id="header-cta-whatsapp"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Cotizar por WhatsApp</span>
            </a>
          </div>

          {/* Botón menú móvil */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#0E3B43] hover:bg-[#F7F9FA] transition-colors focus-visible:outline-2 focus-visible:outline-[#2E9E8F]"
            style={{ minWidth: "44px", minHeight: "44px" }}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            id="mobile-menu-toggle"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#0E3B43]/10">
          <nav
            className="px-4 pt-3 pb-5 space-y-1"
            aria-label="Navegación móvil"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center px-3 py-3 text-sm font-medium text-[#1A2B2E] hover:bg-[#F7F9FA] hover:text-[#0E3B43] rounded-lg transition-colors"
                style={{ minHeight: "44px" }}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href={NAV_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2E9E8F] hover:bg-[#237F73] rounded-lg transition-colors"
                style={{ minHeight: "44px" }}
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Cotizar por WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
