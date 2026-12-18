import { NAV_WHATSAPP_URL } from "../data";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./SocialIcons";
import BrandLogo from "./BrandLogo";

const FOOTER_LINKS = [
  { label: "Líneas de distribución", href: "#lineas" },
  { label: "Modelos de abastecimiento", href: "#abastecimiento" },
  { label: "Por qué INTERA", href: "#por-que-intera" },
  { label: "Contacto", href: "#contacto" },
];

const SOCIAL_CHANNELS = [
  {
    name: "WhatsApp",
    href: NAV_WHATSAPP_URL,
    icon: WhatsAppIcon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: InstagramIcon,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/",
    icon: TikTokIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: FacebookIcon,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A2B31] text-white/80 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/10">
          {/* Marca */}
          <div className="space-y-3 text-left max-w-md">
            <div className="inline-flex items-center bg-white rounded-lg px-3.5 py-2">
              <BrandLogo className="h-7 sm:h-8" />
            </div>
            <p className="text-xs font-semibold text-white/90 tracking-wide">
              INTERA — Distribución Comercial de Insumos Industriales • Colombia
            </p>
            <p className="text-xs text-white/65 leading-relaxed">
              Conectamos industria, rendimiento y abastecimiento directo.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            aria-label="Enlaces del pie de página"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Canales sociales discretos */}
          <div className="flex items-center gap-2">
            {SOCIAL_CHANNELS.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-white/5 hover:bg-[#2E9E8F] text-white/80 hover:text-white border border-white/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E9E8F]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Línea legal */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/55">
          <p className="tabular-nums">
            © {year} INTERA. Todos los derechos reservados.
          </p>
          <p className="tabular-nums">
            Ventas directas: +57 312 555 9990
          </p>
        </div>
      </div>
    </footer>
  );
}
