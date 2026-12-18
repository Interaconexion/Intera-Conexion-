import { ArrowUpRight } from "lucide-react";
import { DISTRIBUTION_LINES, buildWhatsAppUrl } from "../data";
import { WhatsAppIcon } from "./SocialIcons";

export default function DistributionLines() {
  return (
    <section
      id="lineas"
      className="bg-white py-16 md:py-24 border-b border-[#0E3B43]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className="max-w-2xl mb-12 md:mb-14 space-y-3 text-left">
          <p className="text-xs font-semibold tracking-[0.06em] text-[#237F73]">
            Portafolio B2B
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#0E3B43] [text-wrap:balance]">
            Nuestras Líneas de Distribución
          </h2>
          <p className="text-sm sm:text-base text-[#5C6F73] leading-relaxed">
            Cuatro divisiones especializadas para abastecer operaciones
            institucionales, técnicas y marcas propias en toda Colombia.
          </p>
        </div>

        {/* Grilla 2x2 de tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {DISTRIBUTION_LINES.map((line) => (
            <article
              key={line.id}
              id={`linea-${line.id}`}
              className="group bg-[#F7F9FA] rounded-xl border border-[#0E3B43]/10 overflow-hidden flex flex-col transition-colors duration-200 hover:border-[#2E9E8F]/60"
            >
              {/* Fotografía 4:3 */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#0E3B43] to-[#16515B]">
                <img
                  src={line.image}
                  alt={line.imageAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              {/* Contenido */}
              <div className="p-6 md:p-7 flex flex-col flex-1 justify-between gap-6">
                <div className="space-y-3 text-left">
                  <div className="text-xs font-medium text-[#5C6F73] tabular-nums">
                    <span className="font-semibold text-[#0E3B43]">
                      {line.index}
                    </span>
                    <span className="mx-2 text-[#2E9E8F]" aria-hidden="true">
                      ·
                    </span>
                    <span>{line.category}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-[#1A2B2E] leading-snug tracking-[-0.01em]">
                    {line.title}
                  </h3>

                  <p className="text-sm text-[#5C6F73] leading-relaxed">
                    {line.description}
                  </p>

                  <div className="pt-3 border-t border-[#0E3B43]/10 space-y-1 text-xs text-[#5C6F73]">
                    <p>
                      <span className="font-medium text-[#1A2B2E]">
                        Aplicaciones:{" "}
                      </span>
                      {line.applications}
                    </p>
                    <p className="tabular-nums">
                      <span className="font-medium text-[#1A2B2E]">
                        Formatos:{" "}
                      </span>
                      {line.formats}
                    </p>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(line.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto self-start inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0E3B43] bg-white hover:bg-[#0E3B43] hover:text-white border border-[#0E3B43]/20 hover:border-[#0E3B43] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E9E8F]"
                  style={{ minHeight: "44px" }}
                  id={`btn-consultar-${line.id}`}
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Consultar línea</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
