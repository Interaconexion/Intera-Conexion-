import { ArrowUpRight } from "lucide-react";
import { SUPPLY_MODELS, buildWhatsAppUrl } from "../data";

export default function SupplyModels() {
  return (
    <section
      id="abastecimiento"
      className="bg-[#F7F9FA] py-16 md:py-24 border-b border-[#0E3B43]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl space-y-3 text-left">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#237F73]">
              Diferencial Comercial
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#0E3B43] [text-wrap:balance]">
              Modelos de Abastecimiento
            </h2>
            <p className="text-sm sm:text-base text-[#5C6F73] leading-relaxed">
              Estructuramos el suministro según la escala, ciudad y modelo de
              negocio de cada empresa o aliado comercial.
            </p>
          </div>

          <p className="text-xs font-medium text-[#5C6F73] tabular-nums md:text-right shrink-0">
            Envases base:{" "}
            <span className="text-[#0E3B43] font-semibold">
              1 L · 3.8 L · 20 L
            </span>
          </p>
        </div>

        {/* Lista arquitectónica de 3 modelos */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {SUPPLY_MODELS.map((model) => (
            <div
              key={model.id}
              id={`modelo-${model.id}`}
              className="bg-white rounded-xl border border-[#0E3B43]/10 p-6 md:p-7 flex flex-col justify-between gap-8 text-left transition-colors duration-200 hover:border-[#2E9E8F]/60"
            >
              <div className="space-y-4">
                <span className="text-xs font-semibold text-[#237F73] tabular-nums block">
                  {model.index}.
                </span>

                <h3 className="text-lg font-semibold text-[#1A2B2E] leading-snug tracking-[-0.01em]">
                  {model.title}
                </h3>

                <p className="text-sm text-[#5C6F73] leading-relaxed">
                  {model.description}
                </p>
              </div>

              <div className="pt-5 border-t border-[#0E3B43]/10 space-y-4">
                <div className="flex items-baseline justify-between gap-4 text-xs">
                  <span className="text-[#5C6F73]">{model.detailLabel}</span>
                  <span className="font-semibold text-[#0E3B43] tabular-nums text-right">
                    {model.detailValue}
                  </span>
                </div>

                <a
                  href={buildWhatsAppUrl(model.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#237F73] hover:text-[#0E3B43] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E9E8F] rounded-sm"
                  style={{ minHeight: "40px" }}
                >
                  <span>Consultar este modelo</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
