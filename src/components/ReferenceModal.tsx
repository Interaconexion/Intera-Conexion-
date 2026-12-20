import { useEffect, useState } from "react";
import { X, ArrowUpRight, ZoomIn } from "lucide-react";
import { LineReference } from "../types";
import { buildWhatsAppUrl } from "../data";
import { WhatsAppIcon } from "./SocialIcons";

interface ReferenceModalProps {
  reference: LineReference | null;
  lineTitle: string;
  onClose: () => void;
}

export default function ReferenceModal({
  reference,
  lineTitle,
  onClose,
}: ReferenceModalProps) {
  const [selectedPresentation, setSelectedPresentation] = useState<string>("");
  const [selectedAroma, setSelectedAroma] = useState<string>("");
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  useEffect(() => {
    if (!reference) {
      setIsImageExpanded(false);
      return;
    }
    setSelectedPresentation(reference.presentations?.[1]?.label ?? reference.presentations?.[0]?.label ?? "");
    setSelectedAroma(reference.aromas?.[0] ?? "");
    setIsImageExpanded(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [reference]);

  useEffect(() => {
    if (!reference) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (isImageExpanded) {
        setIsImageExpanded(false);
      } else {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [reference, isImageExpanded, onClose]);

  if (!reference) return null;

  const activePresentationObj = reference.presentations?.find(
    (p) => p.label === selectedPresentation
  );

  const dynamicMessage = (() => {
    const parts = [`Hola, quiero cotizar ${reference.name} (${lineTitle}).`];
    if (selectedPresentation) parts.push(`Presentación: ${selectedPresentation}.`);
    if (selectedAroma) parts.push(`Aroma de interés: ${selectedAroma}.`);
    parts.push("Agradezco lista de precios y disponibilidad.");
    return parts.join(" ");
  })();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reference-modal-title"
    >
      {/* Fondo oscuro */}
      <div
        className="fixed inset-0 bg-[#0E3B43]/65 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Contenedor */}
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl border border-[#0E3B43]/15 shadow-2xl flex flex-col overflow-hidden">
        {/* Encabezado */}
        <div className="px-6 py-4 border-b border-[#0E3B43]/10 flex items-start justify-between gap-4 bg-[#F7F9FA] shrink-0">
          <div className="space-y-1 text-left">
            <p className="text-xs font-medium text-[#237F73]">
              {lineTitle}
              {reference.tagline ? ` · ${reference.tagline}` : ""}
            </p>
            <h3
              id="reference-modal-title"
              className="text-lg sm:text-xl font-bold text-[#0E3B43] leading-snug"
            >
              {reference.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha"
            className="inline-flex items-center justify-center h-10 w-10 rounded-lg text-[#5C6F73] hover:text-[#0E3B43] hover:bg-white border border-transparent hover:border-[#0E3B43]/15 transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Contenido scrollable */}
        <div className="overflow-y-auto px-6 py-6 space-y-6 text-left">
          {/* Imagen + descripción */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {reference.image && (
              <div className="md:col-span-5 space-y-2">
                <button
                  type="button"
                  onClick={() => setIsImageExpanded(true)}
                  aria-label={`Ampliar foto de ${reference.name}`}
                  className="group relative block w-full rounded-xl overflow-hidden border border-[#0E3B43]/10 bg-[#F7F9FA] aspect-[4/3] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E9E8F]"
                >
                  <img
                    src={reference.image}
                    alt={reference.imageAlt ?? reference.name}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <span
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0E3B43]/80 text-white text-[11px] font-medium backdrop-blur-xs opacity-90 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>Ampliar</span>
                  </span>
                </button>
                {reference.imageCaption && (
                  <p className="text-[11px] text-[#5C6F73] leading-relaxed">
                    {reference.imageCaption}
                  </p>
                )}
              </div>
            )}

            <div
              className={`${
                reference.image ? "md:col-span-7" : "md:col-span-12"
              } space-y-4`}
            >
              <p className="text-sm text-[#1A2B2E] leading-relaxed">
                {reference.fullDescription ?? reference.description}
              </p>

              {/* Selector de presentación */}
              {reference.presentations && reference.presentations.length > 0 && (
                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-semibold text-[#0E3B43]">
                    Selecciona una presentación
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {reference.presentations.map((pres) => {
                      const active = selectedPresentation === pres.label;
                      return (
                        <button
                          key={pres.label}
                          type="button"
                          onClick={() => setSelectedPresentation(pres.label)}
                          className={`px-3 py-2 text-xs font-semibold rounded-lg border tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? "bg-[#0E3B43] text-white border-[#0E3B43]"
                              : "bg-white text-[#1A2B2E] border-[#0E3B43]/15 hover:border-[#2E9E8F]"
                          }`}
                          style={{ minHeight: "36px" }}
                        >
                          {pres.label}
                        </button>
                      );
                    })}
                  </div>

                  {activePresentationObj && (
                    <p className="text-xs text-[#5C6F73] bg-[#F7F9FA] border border-[#0E3B43]/10 rounded-lg px-3.5 py-2.5 leading-relaxed">
                      <span className="font-semibold text-[#0E3B43]">
                        {activePresentationObj.label}
                      </span>{" "}
                      · {activePresentationObj.container} ·{" "}
                      {activePresentationObj.closure} ·{" "}
                      <span>{activePresentationObj.segment}</span>
                    </p>
                  )}
                </div>
              )}

              {/* Aroma(s) */}
              {reference.aromas && reference.aromas.length > 1 ? (
                <div className="space-y-2 pt-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-semibold text-[#0E3B43]">
                      Aromas de referencia ({reference.aromas.length})
                    </p>
                    {reference.aromasNote && (
                      <span className="text-[11px] text-[#5C6F73]">
                        {reference.aromasNote}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {reference.aromas.map((aroma) => {
                      const active = selectedAroma === aroma;
                      return (
                        <button
                          key={aroma}
                          type="button"
                          onClick={() => setSelectedAroma(aroma)}
                          className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? "bg-[#2E9E8F] text-white border-[#2E9E8F]"
                              : "bg-[#F7F9FA] text-[#5C6F73] border-[#0E3B43]/10 hover:border-[#2E9E8F] hover:text-[#0E3B43]"
                          }`}
                        >
                          {aroma}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : reference.aromas && reference.aromas.length === 1 ? (
                <p className="text-xs text-[#5C6F73] pt-1">
                  <span className="font-semibold text-[#0E3B43]">Aroma: </span>
                  {reference.aromas[0]}
                </p>
              ) : null}
            </div>
          </div>

          {/* Ficha técnica compacta */}
          <div className="border-t border-[#0E3B43]/10 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            {reference.usageMode && (
              <div className="space-y-1">
                <p className="font-semibold text-[#0E3B43]">Modo de empleo</p>
                <p className="text-[#5C6F73] leading-relaxed">
                  {reference.usageMode}
                </p>
              </div>
            )}

            {reference.storage && (
              <div className="space-y-1">
                <p className="font-semibold text-[#0E3B43]">Almacenamiento</p>
                <p className="text-[#5C6F73] leading-relaxed">
                  {reference.storage}
                </p>
              </div>
            )}

            {reference.precautions && (
              <div className="space-y-1">
                <p className="font-semibold text-[#0E3B43]">Precauciones</p>
                <p className="text-[#5C6F73] leading-relaxed">
                  {reference.precautions}
                </p>
              </div>
            )}

            {reference.keyIngredients && reference.keyIngredients.length > 0 && (
              <div className="space-y-1">
                <p className="font-semibold text-[#0E3B43]">
                  Componentes declarados en etiqueta
                </p>
                <p className="text-[#5C6F73] leading-relaxed">
                  {reference.keyIngredients.join(" · ")}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Pie fijo con CTA WhatsApp */}
        <div className="px-6 py-4 border-t border-[#0E3B43]/10 bg-[#F7F9FA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-[#5C6F73]">
            Cotización directa para{" "}
            <strong className="text-[#0E3B43] font-semibold">
              {selectedPresentation || reference.formats}
              {selectedAroma ? ` · ${selectedAroma}` : ""}
            </strong>
          </p>

          <a
            href={buildWhatsAppUrl(dynamicMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2E9E8F] hover:bg-[#237F73] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E3B43]"
            style={{ minHeight: "44px" }}
            id="modal-cta-whatsapp"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Cotizar por WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </div>

      {/* Visor ampliado de fotografía */}
      {isImageExpanded && reference.image && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8 bg-[#0A2B31]/90 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada de ${reference.name}`}
          onClick={() => setIsImageExpanded(false)}
        >
          <button
            type="button"
            onClick={() => setIsImageExpanded(false)}
            aria-label="Cerrar imagen ampliada"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center justify-center h-11 w-11 rounded-lg bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-5 w-5" />
          </button>

          <figure
            className="relative max-w-5xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={reference.image}
              alt={reference.imageAlt ?? reference.name}
              className="max-h-[80vh] w-auto max-w-full rounded-xl bg-white object-contain shadow-2xl border border-white/15"
              referrerPolicy="no-referrer"
            />
            <figcaption className="text-center text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
              <strong className="font-semibold text-white">
                {reference.name}
              </strong>
              {reference.imageCaption ? ` — ${reference.imageCaption}` : ""}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
