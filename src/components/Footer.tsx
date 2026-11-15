import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";

interface FooterProps {
  setActiveTab?: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleTabChange = (tabId: string) => {
    if (setActiveTab) {
      setActiveTab(tabId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer id="contacto" className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Wordmark & Corporate Mission */}
          <div className="space-y-4 text-left">
            <button
              onClick={() => handleTabChange("inicio")}
              className="text-xl font-bold tracking-tight text-white hover:text-amber-400 transition-colors cursor-pointer text-left block"
            >
              INTERA
            </button>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Empresa de distribución comercial estratégica de insumos para la industria en general, bioseguridad, cosmética de grooming y materias primas gastronómicas de precisión.
            </p>
            <div className="text-xs text-slate-500 font-mono">
              Distribución B2B · Suministro Institucional
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-4 text-left">
            <h4 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => handleTabChange("inicio")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabChange("productos")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Catálogo de Insumos
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabChange("sectores")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Sectores de Distribución
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabChange("nosotros")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Sobre la Empresa
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleTabChange("contacto")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Canales de Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Verified Sales & Contact */}
          <div className="space-y-4 text-left">
            <h4 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Ventas & Atención Comercial
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-500">Línea Comercial / WhatsApp:</span>
                  <a 
                    href="https://wa.me/573115246939" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="font-medium text-slate-200 hover:text-amber-400 transition-colors font-mono"
                  >
                    +57 311 5246939
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-500">Correo Ventas:</span>
                  <a 
                    href="mailto:interaconexion@gmail.com" 
                    className="font-medium text-slate-200 hover:text-amber-400 transition-colors font-mono break-all"
                  >
                    interaconexion@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Verified Logistics & Address */}
          <div className="space-y-4 text-left">
            <h4 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Sede & Despachos
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-500">Dirección Operativa:</span>
                  <span className="text-slate-200 font-medium">
                    Calle 100 # 11 - 41
                  </span>
                  <span className="block text-slate-500 text-[11px]">Bogotá D.C. — Cobertura Nacional</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-500">Horario de Despachos:</span>
                  <span className="text-slate-300">
                    Lunes a Viernes: 07:00 AM - 05:00 PM
                  </span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-slate-500 gap-4">
          <p>© {currentYear} INTERA. Distribución Comercial e Insumos Industriales. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4 text-slate-500">
            <span>Calle 100 # 11 - 41</span>
            <span aria-hidden="true">·</span>
            <span>+57 311 5246939</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
