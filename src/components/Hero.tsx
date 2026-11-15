import { ArrowRight, Box, Sparkles, Building2, ShieldCheck } from "lucide-react";
import heroIndustrialSupplyImg from "../assets/images/hero_industrial_supply_1792779360059.jpg";

interface HeroProps {
  onExploreProducts: () => void;
  onExploreSectors: () => void;
}

export default function Hero({ onExploreProducts, onExploreSectors }: HeroProps) {
  return (
    <section id="inicio" className="relative bg-slate-950 text-white overflow-hidden">
      {/* Background Hero Photography with Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroIndustrialSupplyImg}
          alt="Centro de distribución y almacenamiento de insumos comerciales e industriales INTERA"
          className="w-full h-full object-cover object-center opacity-30 scale-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="max-w-3xl space-y-8 text-left">
          
          {/* Subtle Editorial Kicker (No pills) */}
          <div className="text-xs font-medium tracking-wide text-amber-400 uppercase">
            <span>Distribución Comercial B2B</span>
            <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
            <span>Abastecimiento Multidisciplinario</span>
          </div>

          {/* Headline with text-wrap: balance */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]">
            Distribución estratégica de insumos para la industria y el comercio.
          </h1>

          {/* Value proposition paragraph */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
            Suministramos materias primas de precisión para gastronomía (arroz para sushi y café de especialidad), soluciones certificadas de limpieza y desinfección, formulaciones cosméticas para pet grooming y suministros para la industria en general.
          </p>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={onExploreProducts}
              className="px-6 py-3.5 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              id="hero-explore-btn"
              style={{ minHeight: "48px" }}
            >
              <span>Explorar Catálogo General</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={onExploreSectors}
              className="px-6 py-3.5 text-sm font-semibold text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
              id="hero-sectors-btn"
              style={{ minHeight: "48px" }}
            >
              <span>Ver Líneas de Negocio</span>
            </button>
          </div>

          {/* 4 Pillars Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 border-t border-slate-800 text-left">
            <div>
              <span className="text-xs font-semibold text-white block">Gastronomía & Grano</span>
              <p className="text-xs text-slate-400 mt-1">Sushi Koshihikari & Café SCA +86</p>
            </div>
            <div>
              <span className="text-xs font-semibold text-white block">Limpieza & Desinfección</span>
              <p className="text-xs text-slate-400 mt-1">Grado hospitalario y alimentario</p>
            </div>
            <div>
              <span className="text-xs font-semibold text-white block">Cosmética Grooming</span>
              <p className="text-xs text-slate-400 mt-1">Dermocosmética profesional pet</p>
            </div>
            <div>
              <span className="text-xs font-semibold text-white block">Industria General</span>
              <p className="text-xs text-slate-400 mt-1">Empaques, resinas & alcoholes</p>
            </div>
          </div>

        </div>
      </div>

      {/* Verified Logistics Trust Strip */}
      <div className="relative z-10 border-t border-slate-800 bg-slate-900/90 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-y-4 gap-x-8 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-amber-400 shrink-0" />
              <span>Sede Central: <strong className="text-slate-200 font-medium">Calle 100 # 11 - 41</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0" />
              <span>Atención Comercial: <strong className="text-slate-200 font-medium">+57 311 5246939</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Box className="h-4 w-4 text-amber-400 shrink-0" />
              <span>Ventas B2B: <strong className="text-slate-200 font-medium">interaconexion@gmail.com</strong></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
