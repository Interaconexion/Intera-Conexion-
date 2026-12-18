import { FileText, TrendingDown, MessageCircle } from "lucide-react";
import { VALUE_PILLARS } from "../data";
import { ValuePillar } from "../types";

function renderPillarIcon(icon: ValuePillar["icon"]) {
  switch (icon) {
    case "FileText":
      return <FileText className="h-5 w-5 text-[#2E9E8F]" />;
    case "TrendingDown":
      return <TrendingDown className="h-5 w-5 text-[#2E9E8F]" />;
    case "MessageCircle":
      return <MessageCircle className="h-5 w-5 text-[#2E9E8F]" />;
  }
}

export default function WhyIntera() {
  return (
    <section id="por-que-intera" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="max-w-2xl mb-12 md:mb-14 space-y-3 text-left">
          <p className="text-xs font-semibold tracking-[0.06em] text-[#237F73]">
            Por qué INTERA
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#0E3B43] [text-wrap:balance]">
            Respaldo técnico y eficiencia en cada despacho
          </h2>
          <p className="text-sm sm:text-base text-[#5C6F73] leading-relaxed">
            Conectamos industria, rendimiento y abastecimiento directo con
            estándares claros para compras corporativas.
          </p>
        </div>

        {/* 3 pilares separados por filetes limpios */}
        <div className="border-t border-b border-[#0E3B43]/10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0E3B43]/10">
          {VALUE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 text-left space-y-4"
            >
              <div className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-[#F7F9FA] border border-[#0E3B43]/10">
                {renderPillarIcon(pillar.icon)}
              </div>

              <h3 className="text-lg font-semibold text-[#1A2B2E] tracking-[-0.01em]">
                {pillar.title}
              </h3>

              <p className="text-sm text-[#5C6F73] leading-relaxed max-w-sm">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
