import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import AboutUs from "./components/AboutUs";
import QuoteModal from "./components/QuoteModal";
import Footer from "./components/Footer";
import { Product } from "./types";
import { PRODUCTS, CATEGORIES } from "./data";
import { motion, AnimatePresence } from "motion/react";
import sushiRiceImg from "./assets/images/sushi_rice_1784079930526.jpg";
import cleaningDisinfectionImg from "./assets/images/cleaning_disinfection_industrial_1792779359910.jpg";
import petGroomingImg from "./assets/images/pet_grooming_cosmetics_1792779360684.jpg";
import industrialRawImg from "./assets/images/industrial_raw_materials_1792779361809.jpg";
import { 
  Building2, 
  PhoneCall, 
  Mail, 
  MapPin, 
  Clock, 
  ClipboardCheck, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Utensils, 
  Sparkles, 
  HeartHandshake, 
  Factory,
  ChevronRight
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("inicio");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  // Form states for the multi-industry B2B inquiry on the contact tab
  const [contactForm, setContactForm] = useState({
    name: "",
    company: "",
    sector: "Gastronomía & Materias Primas",
    email: "",
    phone: "",
    message: ""
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleOpenGeneralQuote = () => {
    const featuredProduct = PRODUCTS.find((p) => p.id === "arroz-sushi-premium") || PRODUCTS[0];
    setSelectedProduct(featuredProduct);
    setIsQuoteModalOpen(true);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setIsQuoteModalOpen(false);
    setSelectedProduct(null);
  };

  const handleExploreProducts = () => {
    setActiveTab("productos");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExploreSectors = () => {
    setActiveTab("sectores");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({
        name: "",
        company: "",
        sector: "Gastronomía & Materias Primas",
        email: "",
        phone: "",
        message: ""
      });
    }, 6000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      {/* Top Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenQuote={handleOpenGeneralQuote} 
      />

      {/* Main Content Area */}
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {/* ===================================== */}
            {/* TAB: INICIO                           */}
            {/* ===================================== */}
            {activeTab === "inicio" && (
              <div className="space-y-0">
                <Hero 
                  onExploreProducts={handleExploreProducts} 
                  onExploreSectors={handleExploreSectors}
                />
                
                {/* Multi-Vertical Showcase Section */}
                <section className="py-20 bg-white border-b border-slate-200">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    <div className="max-w-3xl mb-14 text-left space-y-3">
                      <div className="text-xs font-semibold tracking-wider text-amber-700 uppercase">
                        <span>Líneas de Distribución Comercial</span>
                        <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
                        <span>Multi-Sector</span>
                      </div>
                      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                        Un socio de abastecimiento para cuatro industrias clave
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                        INTERA integra la cadena comercial suministrando insumos especializados con certificación técnica, almacenamiento controlado y entregas programadas.
                      </p>
                    </div>

                    {/* Bento Grid 4 Verticals */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                      
                      {/* Vertical 1: Gastronomía */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors shadow-xs">
                        <div>
                          <div className="aspect-4/3 relative overflow-hidden bg-slate-200">
                            <img 
                              src={sushiRiceImg} 
                              alt="Arroz Koshihikari para Sushi" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                            <div className="absolute bottom-3 left-4 text-white text-xs font-semibold flex items-center gap-1.5">
                              <Utensils className="h-4 w-4 text-amber-400" />
                              <span>Gastronomía & Grano</span>
                            </div>
                          </div>
                          <div className="p-5 space-y-2 text-left">
                            <h3 className="text-sm font-semibold text-slate-900">
                              Materias Primas Gastronómicas
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed font-normal">
                              Arroz para sushi Koshihikari de grano corto con calibración homogénea y cafés de especialidad Bourbon Rojo con tueste personalizado.
                            </p>
                            <div className="pt-2 text-[11px] text-slate-500 font-medium">
                              Barras de sushi · Alta cocina · Tostadurías
                            </div>
                          </div>
                        </div>
                        <div className="p-5 pt-0">
                          <button
                            onClick={() => {
                              setActiveTab("productos");
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="w-full py-2.5 px-3 bg-white hover:bg-slate-100 text-slate-900 border border-slate-200 rounded-lg text-xs font-medium transition-colors flex items-center justify-between cursor-pointer"
                          >
                            <span>Ver materias primas</span>
                            <ChevronRight className="h-4 w-4 text-slate-400" />
                          </button>
                        </div>
                      </div>

                      {/* Vertical 2: Limpieza y Desinfección */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors shadow-xs">
                        <div>
                          <div className="aspect-4/3 relative overflow-hidden bg-slate-200">
                            <img 
                              src={cleaningDisinfectionImg} 
                              alt="Productos de limpieza y desinfección industrial" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                            <div className="absolute bottom-3 left-4 text-white text-xs font-semibold flex items-center gap-1.5">
                              <Sparkles className="h-4 w-4 text-amber-400" />
                              <span>Limpieza & Desinfección</span>
                            </div>
                          </div>
                          <div className="p-5 space-y-2 text-left">
                            <h3 className="text-sm font-semibold text-slate-900">
                              Bioseguridad & Sanidad Industrial
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed font-normal">
                              Desinfectantes grado hospitalario y alimentario Clinic-Guard (amonio 5ta gen) y desengrasantes pesados biodegradables Bio-Pro.
                            </p>
                            <div className="pt-2 text-[11px] text-slate-500 font-medium">
                              Plantas de alimentos · Clínicas · Cocinas
                            </div>
                          </div>
                        </div>
                        <div className="p-5 pt-0">
                          <button
                            onClick={() => {
                              setActiveTab("productos");
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="w-full py-2.5 px-3 bg-white hover:bg-slate-100 text-slate-900 border border-slate-200 rounded-lg text-xs font-medium transition-colors flex items-center justify-between cursor-pointer"
                          >
                            <span>Ver químicos y sanidad</span>
                            <ChevronRight className="h-4 w-4 text-slate-400" />
                          </button>
                        </div>
                      </div>

                      {/* Vertical 3: Cosmética Pet Grooming */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors shadow-xs">
                        <div>
                          <div className="aspect-4/3 relative overflow-hidden bg-slate-200">
                            <img 
                              src={petGroomingImg} 
                              alt="Cosméticos para Pet Grooming y estética veterinaria" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                            <div className="absolute bottom-3 left-4 text-white text-xs font-semibold flex items-center gap-1.5">
                              <HeartHandshake className="h-4 w-4 text-amber-400" />
                              <span>Cosmética Grooming</span>
                            </div>
                          </div>
                          <div className="p-5 space-y-2 text-left">
                            <h3 className="text-sm font-semibold text-slate-900">
                              Dermocosmética Veterinaria
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed font-normal">
                              Líneas profesionales con pH balanceado 7.0: champús botánicos hipoalergénicos con avena, aloe y acondicionadores desenredantes con keratina.
                            </p>
                            <div className="pt-2 text-[11px] text-slate-500 font-medium">
                              Peluquerías caninas · Spas pet · Veterinarias
                            </div>
                          </div>
                        </div>
                        <div className="p-5 pt-0">
                          <button
                            onClick={() => {
                              setActiveTab("productos");
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="w-full py-2.5 px-3 bg-white hover:bg-slate-100 text-slate-900 border border-slate-200 rounded-lg text-xs font-medium transition-colors flex items-center justify-between cursor-pointer"
                          >
                            <span>Ver línea grooming</span>
                            <ChevronRight className="h-4 w-4 text-slate-400" />
                          </button>
                        </div>
                      </div>

                      {/* Vertical 4: Industria en General */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors shadow-xs">
                        <div>
                          <div className="aspect-4/3 relative overflow-hidden bg-slate-200">
                            <img 
                              src={industrialRawImg} 
                              alt="Suministros industriales y empaques de barrera" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                            <div className="absolute bottom-3 left-4 text-white text-xs font-semibold flex items-center gap-1.5">
                              <Factory className="h-4 w-4 text-amber-400" />
                              <span>Industria & Suministros</span>
                            </div>
                          </div>
                          <div className="p-5 space-y-2 text-left">
                            <h3 className="text-sm font-semibold text-slate-900">
                              Empaques, Resinas & MRO
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed font-normal">
                              Empaques multicapa de alta barrera grado alimento, alcoholes industriales de pureza certificada al 70%/99% y suministros de proceso.
                            </p>
                            <div className="pt-2 text-[11px] text-slate-500 font-medium">
                              Manufactura · Empacadoras · Laboratorios
                            </div>
                          </div>
                        </div>
                        <div className="p-5 pt-0">
                          <button
                            onClick={() => {
                              setActiveTab("productos");
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="w-full py-2.5 px-3 bg-white hover:bg-slate-100 text-slate-900 border border-slate-200 rounded-lg text-xs font-medium transition-colors flex items-center justify-between cursor-pointer"
                          >
                            <span>Ver insumos industriales</span>
                            <ChevronRight className="h-4 w-4 text-slate-400" />
                          </button>
                        </div>
                      </div>

                    </div>

                    {/* Operational Highlights Banner */}
                    <div className="mt-14 p-6 sm:p-8 bg-slate-900 text-white rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                      <div className="text-left space-y-1">
                        <span className="text-xs font-mono text-amber-400 uppercase tracking-wider font-semibold">
                          Logística Centralizada B2B
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-white">
                          ¿Requiere suministro institucional continuo o muestras técnicas?
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl font-light">
                          Despachamos desde nuestra sede en <strong>Calle 100 # 11 - 41</strong> con acompañamiento técnico directo al <strong>+57 311 5246939</strong>.
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
                        <button
                          onClick={handleOpenGeneralQuote}
                          className="w-full md:w-auto px-5 py-3 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs whitespace-nowrap"
                        >
                          <span>Solicitar Cotización</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </section>
              </div>
            )}

            {/* ===================================== */}
            {/* TAB: PRODUCTOS (CATÁLOGO)             */}
            {/* ===================================== */}
            {activeTab === "productos" && (
              <Products onSelectProduct={handleSelectProduct} />
            )}

            {/* ===================================== */}
            {/* TAB: SECTORES                         */}
            {/* ===================================== */}
            {activeTab === "sectores" && (
              <section className="py-20 bg-slate-50 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  
                  <div className="max-w-3xl mb-14 text-left space-y-3">
                    <div className="text-xs font-semibold tracking-wider text-amber-700 uppercase">
                      <span>Capacidades de Distribución</span>
                      <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
                      <span>Enfoque por Industria</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                      Sectores productivos atendidos por INTERA
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                      Cada industria cuenta con normativas, rotaciones y especificaciones particulares. En INTERA adaptamos la logística, el empaque y la documentación técnica para cada caso.
                    </p>
                  </div>

                  {/* Sectors Detailed List */}
                  <div className="space-y-8">
                    {CATEGORIES.map((cat, idx) => {
                      const prods = PRODUCTS.filter((p) => p.category === cat.id);
                      return (
                        <div 
                          key={cat.id} 
                          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-left space-y-6 shadow-xs"
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                            <div>
                              <div className="text-xs font-mono text-amber-700 font-semibold uppercase">
                                Sector 0{idx + 1} · {cat.tagline}
                              </div>
                              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                                {cat.name}
                              </h3>
                            </div>
                            <button
                              onClick={() => {
                                setActiveTab("productos");
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center gap-1.5 self-start md:self-auto cursor-pointer"
                            >
                              <span>Ver insumos de este sector</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <p className="text-sm text-slate-600 leading-relaxed font-normal max-w-3xl">
                            {cat.description}
                          </p>

                          {/* Products mini showcase */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                            {prods.map((p) => (
                              <div 
                                key={p.id} 
                                className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 flex items-center justify-between gap-4"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <img 
                                    src={p.image} 
                                    alt={p.name} 
                                    className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div className="min-w-0">
                                    <h4 className="text-xs font-semibold text-slate-900 truncate">
                                      {p.name}
                                    </h4>
                                    <p className="text-[11px] text-slate-500 truncate">
                                      {p.packaging} · Min: {p.minOrder}
                                    </p>
                                  </div>
                                </div>
                                <button
                                  onClick={() => handleSelectProduct(p)}
                                  className="px-3 py-1.5 bg-slate-900 hover:bg-emerald-950 text-white text-[11px] font-semibold rounded-md transition-colors shrink-0 cursor-pointer"
                                >
                                  Cotizar
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>
              </section>
            )}

            {/* ===================================== */}
            {/* TAB: NOSOTROS                         */}
            {/* ===================================== */}
            {activeTab === "nosotros" && (
              <div className="space-y-0">
                <AboutUs />
                
                {/* Corporate Logistics Capabilities */}
                <section className="py-20 bg-slate-50 border-b border-slate-200">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mb-12 text-left space-y-3">
                      <div className="text-xs font-semibold tracking-wider text-amber-700 uppercase">
                        <span>Compromiso de Suministro</span>
                        <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
                        <span>Protocolos B2B</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                        Infraestructura de distribución comercial
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                      <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3">
                        <div className="p-2.5 bg-slate-100 rounded-lg w-fit text-slate-900">
                          <Building2 className="h-5 w-5 text-amber-600" />
                        </div>
                        <h3 className="text-sm font-semibold text-slate-900">Almacenamiento Certificado</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Sede de despacho ubicada en Calle 100 # 11 - 41. Zonas segregadas para alimentos, cosméticos e insumos químicos según normas de bioseguridad.
                        </p>
                      </div>

                      <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3">
                        <div className="p-2.5 bg-slate-100 rounded-lg w-fit text-slate-900">
                          <Truck className="h-5 w-5 text-amber-600" />
                        </div>
                        <h3 className="text-sm font-semibold text-slate-900">Despachos & Cobertura</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Rutas de entrega consolidadas en Bogotá y despachos por transportadora especializada a nivel nacional con guía de rastreo y embalaje palletizado.
                        </p>
                      </div>

                      <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3">
                        <div className="p-2.5 bg-slate-100 rounded-lg w-fit text-slate-900">
                          <ShieldCheck className="h-5 w-5 text-amber-600" />
                        </div>
                        <h3 className="text-sm font-semibold text-slate-900">Documentación & Facturación</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Facturación electrónica B2B inmediata, fichas de datos de seguridad (MSDS/SGA) y certificados de análisis físico-químico por lote.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* ===================================== */}
            {/* TAB: CONTACTO                         */}
            {/* ===================================== */}
            {activeTab === "contacto" && (
              <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  
                  {/* Title */}
                  <div className="max-w-3xl mb-12 text-left space-y-3">
                    <div className="text-xs font-semibold tracking-wider text-amber-700 uppercase">
                      <span>Canales de Atención Oficiales</span>
                      <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
                      <span>Sede Bogotá</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                      Contacto comercial y atención a clientes industriales
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                      Comuníquese con nuestra mesa de ventas o registre su solicitud para cotizaciones institucionales, fichas técnicas o despachos de muestras.
                    </p>
                  </div>

                  {/* 3 Contact Info Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-left">
                    
                    {/* Línea comercial */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 uppercase tracking-wide">
                        <PhoneCall className="h-4 w-4" />
                        <span>Línea Comercial / WhatsApp</span>
                      </div>
                      <a 
                        href="https://wa.me/573115246939" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-base sm:text-lg font-bold text-slate-900 hover:text-amber-700 transition-colors block font-mono"
                      >
                        +57 311 5246939
                      </a>
                      <p className="text-xs text-slate-500 font-normal">
                        Atención directa para compras corporativas y cotizaciones rápidas.
                      </p>
                    </div>

                    {/* Correo Ventas */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 uppercase tracking-wide">
                        <Mail className="h-4 w-4" />
                        <span>Correo Ventas</span>
                      </div>
                      <a 
                        href="mailto:interaconexion@gmail.com" 
                        className="text-sm sm:text-base font-bold text-slate-900 hover:text-amber-700 transition-colors block font-mono break-all"
                      >
                        interaconexion@gmail.com
                      </a>
                      <p className="text-xs text-slate-500 font-normal">
                        Recepción de órdenes de compra, fichas técnicas y facturación.
                      </p>
                    </div>

                    {/* Dirección Operativa */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 uppercase tracking-wide">
                        <MapPin className="h-4 w-4" />
                        <span>Dirección Operativa</span>
                      </div>
                      <p className="text-sm sm:text-base font-bold text-slate-900">
                        Calle 100 # 11 - 41
                      </p>
                      <p className="text-xs text-slate-500 font-normal">
                        Bogotá D.C., Colombia. Centro de operaciones y logística.
                      </p>
                    </div>

                  </div>

                  {/* Contact Form & Dispatch Guidelines Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
                    
                    {/* B2B Registration Form */}
                    <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
                      <div className="space-y-4 mb-6">
                        <div className="flex items-center gap-2 text-slate-900">
                          <ClipboardCheck className="h-5 w-5 text-amber-600" />
                          <h3 className="text-base font-semibold">Registro de Requerimiento Comercial</h3>
                        </div>
                        <p className="text-xs text-slate-600">
                          Complete los datos de su empresa y el sector de interés. Le responderemos en menos de 2 horas hábiles.
                        </p>
                      </div>

                      {contactSubmitted ? (
                        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-xl text-center space-y-2">
                          <h4 className="font-semibold text-sm">¡Requerimiento Enviado con Éxito!</h4>
                          <p className="text-xs text-emerald-700">
                            Su solicitud ha sido radicada con el equipo de ventas (interaconexion@gmail.com y WhatsApp +57 311 5246939). Nos contactaremos a la brevedad.
                          </p>
                        </div>
                      ) : (
                        <form onSubmit={handleContactSubmit} className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            
                            <div className="space-y-1">
                              <label className="text-xs font-medium text-slate-700">Nombre de Contacto *</label>
                              <input
                                type="text"
                                required
                                value={contactForm.name}
                                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                placeholder="Ej. Ing. Laura Gómez"
                                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-white outline-none"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-medium text-slate-700">Empresa / Razón Social *</label>
                              <input
                                type="text"
                                required
                                value={contactForm.company}
                                onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                                placeholder="Ej. Distribuidora BioClean SAS"
                                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-white outline-none"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-medium text-slate-700">Sector Comercial</label>
                              <select
                                value={contactForm.sector}
                                onChange={(e) => setContactForm({ ...contactForm, sector: e.target.value })}
                                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-white outline-none"
                              >
                                <option value="Gastronomía & Materias Primas">Gastronomía & Materias Primas (Sushi, Café)</option>
                                <option value="Limpieza & Desinfección">Limpieza & Desinfección Industrial</option>
                                <option value="Cosméticos para Grooming">Cosméticos para Pet Grooming</option>
                                <option value="Industria General & Empaques">Industria General & Empaques</option>
                                <option value="Distribución Mayorista">Distribución Mayorista / Varios</option>
                              </select>
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-medium text-slate-700">Celular / WhatsApp *</label>
                              <input
                                type="tel"
                                required
                                value={contactForm.phone}
                                onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                                placeholder="+57 311 524 6939"
                                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-white outline-none"
                              />
                            </div>

                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-700">Correo Electrónico Corporativo *</label>
                            <input
                              type="email"
                              required
                              value={contactForm.email}
                              onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                              placeholder="contacto@empresa.com"
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-white outline-none"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-700">Insumo requerido, volumen estimado y requerimiento técnico</label>
                            <textarea
                              rows={3}
                              value={contactForm.message}
                              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                              placeholder="Ej. Requerimos cotización de desinfectante grado hospitalario 20L y champú para grooming por bidones. Consumo mensual aproximado..."
                              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 bg-white outline-none resize-none"
                            />
                          </div>

                          <button
                            type="submit"
                            className="w-full py-3 px-4 bg-slate-900 hover:bg-emerald-950 text-white font-medium rounded-lg text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                            style={{ minHeight: "44px" }}
                          >
                            <span>Registrar Solicitud B2B</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </form>
                      )}
                    </div>

                    {/* Operational Protocols */}
                    <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6">
                      <div className="space-y-2">
                        <span className="text-xs font-mono text-amber-400 uppercase font-semibold">
                          Protocolo de Despachos
                        </span>
                        <h3 className="text-lg font-bold text-white">
                          Garantías Comerciales INTERA
                        </h3>
                        <p className="text-xs text-slate-400 font-light leading-relaxed">
                          Todo proceso de venta y entrega está respaldado por nuestra política de cumplimiento y trazabilidad documental.
                        </p>
                      </div>

                      <div className="space-y-4 text-xs">
                        <div className="flex items-start gap-3">
                          <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-slate-200 block">Horarios de Entrega</span>
                            <span className="text-slate-400">Despachos programados de lunes a viernes de 07:00 a 17:00.</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-slate-200 block">Sede Operativa</span>
                            <span className="text-slate-400">Calle 100 # 11 - 41, Bogotá D.C. Despachos locales e intermunicipales.</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <PhoneCall className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-slate-200 block">Contacto Inmediato</span>
                            <span className="text-slate-400 font-mono">+57 311 5246939 · interaconexion@gmail.com</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-800">
                        <a
                          href="https://wa.me/573115246939"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold rounded-lg text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs block text-center"
                        >
                          <span>Iniciar Chat WhatsApp con Ventas</span>
                        </a>
                      </div>
                    </div>

                  </div>

                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Quote / WhatsApp Modal */}
      <QuoteModal
        product={selectedProduct}
        isOpen={isQuoteModalOpen}
        onClose={handleCloseQuoteModal}
      />
    </div>
  );
}
