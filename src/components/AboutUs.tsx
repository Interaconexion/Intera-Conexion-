import { ShieldCheck, Truck, BarChart3, Building2, CheckCircle2 } from "lucide-react";

export default function AboutUs() {
  const pillars = [
    {
      icon: <ShieldCheck className="h-5 w-5 text-amber-600" />,
      title: "Control Analítico & Fichas Técnicas",
      description: "Cada insumo —desde materias primas gastronómicas de grano hasta amonios cuaternarios y fórmulas cosméticas de grooming— cuenta con trazabilidad de origen y certificado técnico por lote.",
    },
    {
      icon: <Truck className="h-5 w-5 text-amber-600" />,
      title: "Logística y Despachos Programados",
      description: "Operamos con infraestructura de almacenamiento y distribución ágil para garantizar continuidad operativa a industrias, cadenas de restaurantes, laboratorios y distribuidoras.",
    },
    {
      icon: <BarChart3 className="h-5 w-5 text-amber-600" />,
      title: "Escalabilidad & Contratos de Suministro",
      description: "Estructuramos acuerdos de volumen fijo anual y entregas periódicas para blindar a nuestros clientes institucionales de la volatilidad de precios y desabastecimiento.",
    },
  ];

  return (
    <section id="nosotros" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Narrative Column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="text-xs font-semibold tracking-wider text-amber-700 uppercase">
              <span>Sobre INTERA</span>
              <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
              <span>Distribución Comercial B2B</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
              Articulamos la cadena de valor entre los fabricantes y la industria.
            </h2>

            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
              En INTERA consolidamos la distribución comercial de insumos estratégicos. Nuestra operación abarca desde materias primas gastronómicas de alta precisión (arroz Koshihikari y café de especialidad), soluciones químicas certificadas para higiene y desinfección, dermocosmética veterinaria para pet grooming, hasta empaques y suministros para la industria manufacturera.
            </p>

            <p className="text-sm text-slate-600 font-normal leading-relaxed">
              No nos limitamos a un único rubro: entendemos los rigurosos estándares normativos de cada sector. Ya sea en inocuidad alimentaria (HACCP), bioseguridad sanitaria hospitalaria o cuidado dérmico veterinario, suministramos con respaldo documental y compromiso ético.
            </p>

            {/* Quick Proof Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200">
              <div>
                <span className="text-2xl sm:text-3xl font-bold text-slate-900 block tabular-nums">4</span>
                <span className="text-xs text-slate-500 font-medium mt-1 block">Líneas de Negocio</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-bold text-slate-900 block tabular-nums">100%</span>
                <span className="text-xs text-slate-500 font-medium mt-1 block">Trazabilidad Técnica</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-bold text-slate-900 block tabular-nums">Bogotá</span>
                <span className="text-xs text-slate-500 font-medium mt-1 block">Calle 100 # 11 - 41</span>
              </div>
            </div>
          </div>

          {/* Pillars Column */}
          <div className="lg:col-span-6 space-y-4">
            {pillars.map((pillar, index) => (
              <div 
                key={index} 
                className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-left space-y-2 hover:border-slate-300 transition-colors"
                id={`about-pillar-${index}`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg border border-slate-200 shrink-0">
                    {pillar.icon}
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-normal pl-11">
                  {pillar.description}
                </p>
              </div>
            ))}

            {/* Operational Location Card */}
            <div className="bg-slate-900 text-white rounded-xl p-5 text-left space-y-2">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                <Building2 className="h-4 w-4" />
                <span>Sede y Centro de Despachos</span>
              </div>
              <p className="text-xs text-slate-300">
                Ubicados en <strong className="text-white">Calle 100 # 11 - 41</strong>, Bogotá. Despachos locales e intermunicipales programados.
              </p>
              <div className="pt-2 text-xs text-slate-400 font-mono">
                Línea comercial: +57 311 5246939 · interaconexion@gmail.com
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
