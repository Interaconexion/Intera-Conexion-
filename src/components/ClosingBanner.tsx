import { ADVISOR_WHATSAPP_URL } from "../data";
import { WhatsAppIcon } from "./SocialIcons";

export default function ClosingBanner() {
  return (
    <section
      id="contacto"
      className="bg-[#0E3B43] text-white py-16 md:py-24 relative overflow-hidden"
    >
      {/* Sutil textura reticular de fondo */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-6 text-left">
          <p className="text-xs font-semibold tracking-[0.06em] text-[#7BD3C7]">
            Atención Comercial Directa
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] leading-[1.18] text-white [text-wrap:balance]">
            ¿Buscas un proveedor confiable o quieres consolidar tus insumos en
            un solo aliado?
          </h2>

          <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
            Compártenos tu ciudad, sector y volumen estimado. Te enviamos fichas
            técnicas, lista de precios y opciones de despacho directo.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={ADVISOR_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#2E9E8F] hover:bg-[#237F73] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{ minHeight: "48px" }}
              id="closing-cta-advisor"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Hablar con un asesor</span>
            </a>

            <span className="text-xs text-white/70 tabular-nums">
              WhatsApp Business: +57 312 555 9990 · Cobertura en Colombia
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
