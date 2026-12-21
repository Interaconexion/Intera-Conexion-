import { useState } from "react";
import { ArrowUpRight, ChevronDown, FileText } from "lucide-react";
import { DISTRIBUTION_LINES, buildWhatsAppUrl } from "../data";
import { LineReference } from "../types";
import { WhatsAppIcon } from "./SocialIcons";
import ReferenceModal from "./ReferenceModal";

export default function DistributionLines() {
  const [openLineId, setOpenLineId] = useState<string | null>(null);
  const [activeRef, setActiveRef] = useState<{
    reference: LineReference;
    lineTitle: string;
  } | null>(null);

  const toggleLine = (id: string) => {
    setOpenLineId((prev) => (prev === id ? null : id));
  };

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
            Haz clic en cualquier línea para desplegar el menú con sus
            referencias disponibles, revisar fichas de producto y cotizar por
            WhatsApp.
          </p>
        </div>

        {/* Grilla 2x2 alineada arriba para que solo crezca la tarjeta abierta */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {DISTRIBUTION_LINES.map((line) => {
            const isOpen = openLineId === line.id;
            const menuId = `referencias-${line.id}`;

            return (
              <article
                key={line.id}
                id={`linea-${line.id}`}
                className={`bg-[#F7F9FA] rounded-xl border overflow-hidden flex flex-col transition-colors duration-200 ${
                  isOpen
                    ? "border-[#2E9E8F]"
                    : "border-[#0E3B43]/10 hover:border-[#2E9E8F]/60"
                }`}
              >
                {/* Área clicable principal para desplegar referencias */}
                <button
                  type="button"
                  onClick={() => toggleLine(line.id)}
                  aria-expanded={isOpen}
                  aria-controls={menuId}
                  id={`toggle-${line.id}`}
                  className="group w-full text-left flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2E9E8F]"
                >
                  {/* Fotografía 4:3 */}
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden ${
                      line.imageFit === "contain"
                        ? "bg-[#EAE5DE]"
                        : "bg-gradient-to-br from-[#0E3B43] to-[#16515B]"
                    }`}
                  >
                    <img
                      src={line.image}
                      alt={line.imageAlt}
                      className={`w-full h-full ${
                        line.imageFit === "contain"
                          ? "object-contain"
                          : "object-cover"
                      } object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>

                  {/* Información de la línea */}
                  <div className="p-6 md:p-7 pb-5 space-y-3 w-full">
                    <div className="flex items-center justify-between gap-4">
                      <div className="text-xs font-medium text-[#5C6F73] tabular-nums">
                        <span className="font-semibold text-[#0E3B43]">
                          {line.index}
                        </span>
                        <span className="mx-2 text-[#2E9E8F]" aria-hidden="true">
                          ·
                        </span>
                        <span>{line.category}</span>
                      </div>

                      <span className="text-xs font-medium text-[#5C6F73] tabular-nums whitespace-nowrap">
                        {line.references.length} referencias
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold text-[#1A2B2E] leading-snug tracking-[-0.01em] group-hover:text-[#0E3B43] transition-colors">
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
                </button>

                {/* Barra de acciones */}
                <div className="px-6 md:px-7 pb-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleLine(line.id)}
                    aria-expanded={isOpen}
                    aria-controls={menuId}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E9E8F] ${
                      isOpen
                        ? "bg-[#0E3B43] text-white border-[#0E3B43]"
                        : "bg-white text-[#0E3B43] border-[#0E3B43]/20 hover:border-[#0E3B43]"
                    }`}
                    style={{ minHeight: "44px" }}
                  >
                    <span>
                      {isOpen ? "Ocultar referencias" : "Ver referencias"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <a
                    href={buildWhatsAppUrl(line.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#237F73] hover:text-[#0E3B43] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E9E8F] rounded-lg"
                    style={{ minHeight: "44px" }}
                    id={`btn-consultar-${line.id}`}
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Consultar línea</span>
                  </a>
                </div>

                {/* Menú desplegable de referencias */}
                {isOpen && (
                  <div
                    id={menuId}
                    role="region"
                    aria-label={`Referencias de ${line.title}`}
                    className="bg-white border-t border-[#0E3B43]/10 px-6 md:px-7 py-5"
                  >
                    <p className="text-xs font-semibold text-[#0E3B43] mb-3">
                      Referencias disponibles
                    </p>

                    <ul className="divide-y divide-[#0E3B43]/10">
                      {line.references.map((ref) => {
                        const hasSheet = Boolean(
                          ref.fullDescription || ref.presentations || ref.image
                        );

                        return (
                          <li
                            key={ref.id}
                            className="py-4 first:pt-1 last:pb-1 flex flex-col gap-3"
                          >
                            <div className="flex items-start gap-3.5 text-left">
                              {ref.image && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActiveRef({
                                      reference: ref,
                                      lineTitle: line.title,
                                    })
                                  }
                                  className="shrink-0 w-20 h-16 rounded-lg overflow-hidden border border-[#0E3B43]/10 bg-[#F7F9FA] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2E9E8F]"
                                  aria-label={`Ver ficha de ${ref.name}`}
                                >
                                  <img
                                    src={ref.image}
                                    alt={ref.imageAlt ?? ref.name}
                                    className="w-full h-full object-cover object-center"
                                    referrerPolicy="no-referrer"
                                    loading="lazy"
                                  />
                                </button>
                              )}

                              <div className="space-y-1 min-w-0 flex-1">
                                <h4 className="text-sm font-semibold text-[#1A2B2E] leading-snug">
                                  {ref.name}
                                </h4>
                                <p className="text-xs text-[#5C6F73] leading-relaxed">
                                  {ref.description}
                                </p>
                                <p className="text-xs font-medium text-[#237F73] tabular-nums">
                                  Presentaciones: {ref.formats}
                                  {ref.aromas && ref.aromas.length > 1
                                    ? ` · ${ref.aromas.length} aromas`
                                    : ref.aromas && ref.aromas.length === 1
                                      ? ` · Aroma ${ref.aromas[0]}`
                                      : ""}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                              {hasSheet && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActiveRef({
                                      reference: ref,
                                      lineTitle: line.title,
                                    })
                                  }
                                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0E3B43] bg-[#F7F9FA] hover:bg-[#0E3B43]/10 border border-[#0E3B43]/15 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E9E8F]"
                                  style={{ minHeight: "36px" }}
                                  id={`btn-ficha-${ref.id}`}
                                >
                                  <FileText className="h-3.5 w-3.5 shrink-0" />
                                  <span>Ver ficha</span>
                                </button>
                              )}

                              <a
                                href={buildWhatsAppUrl(ref.whatsappMessage)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2E9E8F] hover:bg-[#237F73] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B43]"
                                style={{ minHeight: "36px" }}
                                id={`btn-ref-${ref.id}`}
                              >
                                <span>Cotizar</span>
                                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                              </a>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Modal de ficha de producto */}
      <ReferenceModal
        reference={activeRef?.reference ?? null}
        lineTitle={activeRef?.lineTitle ?? ""}
        onClose={() => setActiveRef(null)}
      />
    </section>
  );
}
