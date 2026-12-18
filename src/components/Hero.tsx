import { ArrowDown } from "lucide-react";
import {
  HERO_CATALOG_WHATSAPP_URL,
  HERO_IMAGE,
  TARGET_SECTORS,
} from "../data";
import { WhatsAppIcon } from "./SocialIcons";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="bg-[#F7F9FA] border-b border-[#0E3B43]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Columna izquierda: Propuesta de valor */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 text-left">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#237F73]">
              <span>Intera Conexión</span>
              <span className="mx-2 text-[#5C6F73]/50" aria-hidden="true">
                ·
              </span>
              <span className="text-[#5C6F73] font-medium">
                Distribución Comercial en Colombia
              </span>
            </p>

            <h1 className="text-[clamp(2.2rem,3.9vw,3.5rem)] font-bold tracking-[-0.03em] text-[#0E3B43] leading-[1.08] [text-wrap:balance]">
              Abastecimiento directo en{" "}
              <span className="text-[#237F73]">insumos industriales</span> y
              líneas especializadas.
            </h1>

            <p className="text-base sm:text-[17px] text-[#5C6F73] leading-relaxed max-w-xl">
              Abastecimiento directo, lotes flexibles y respaldo técnico para
              empresas, instituciones y aliados en toda Colombia.
            </p>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={HERO_CATALOG_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#2E9E8F] hover:bg-[#237F73] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B43]"
                style={{ minHeight: "48px" }}
                id="hero-cta-catalog"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Solicitar catálogo y precios</span>
              </a>

              <a
                href="#lineas"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0E3B43] bg-white hover:bg-[#0E3B43]/5 border border-[#0E3B43]/20 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B43]"
                style={{ minHeight: "48px" }}
                id="hero-cta-lines"
              >
                <span>Explorar líneas</span>
                <ArrowDown className="h-4 w-4 shrink-0" />
              </a>
            </div>

            {/* Eslogan corporativo discreto */}
            <p className="pt-4 border-t border-[#0E3B43]/10 text-xs font-medium text-[#5C6F73] tracking-wide">
              “Conectamos industria, rendimiento y abastecimiento directo.”
            </p>
          </div>

          {/* Columna derecha: Fotografía arquitectónica de operación */}
          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-[#0E3B43]/10 bg-gradient-to-br from-[#0E3B43] to-[#16515B]">
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
                referrerPolicy="no-referrer"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0E3B43]/35 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Franja horizontal de sectores atendidos (metadata limpia sin píldoras) */}
        <div className="mt-10 pt-6 border-t border-[#0E3B43]/10 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
          <span className="text-xs font-semibold text-[#0E3B43] whitespace-nowrap shrink-0">
            Sectores que abastecemos
          </span>
          <p className="text-xs sm:text-[13px] text-[#5C6F73] leading-relaxed">
            {TARGET_SECTORS.map((sector, idx) => (
              <span key={sector}>
                {sector}
                {idx < TARGET_SECTORS.length - 1 && (
                  <span className="mx-2 text-[#2E9E8F]" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
