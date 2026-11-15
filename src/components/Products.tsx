import { useState } from "react";
import { Product } from "../types";
import { PRODUCTS, CATEGORIES } from "../data";
import { Package, MapPin, Scale, Check, ArrowRight, FileCheck, Layers } from "lucide-react";

interface ProductsProps {
  onSelectProduct: (product: Product) => void;
}

export default function Products({ onSelectProduct }: ProductsProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sectorName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="productos" className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 text-left space-y-3">
          <div className="text-xs font-semibold tracking-wider text-amber-700 uppercase">
            <span>Catálogo B2B de Distribución</span>
            <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
            <span>4 Sectores Productivos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            Insumos y materias primas para la industria y el comercio
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            Consulte las especificaciones técnicas, presentaciones institucionales y volúmenes mínimos de despacho para gastronomía, higiene industrial, dermocosmética de grooming y manufactura.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          
          {/* Segmented control for sectors */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/80 rounded-xl">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeCategory === "all"
                  ? "bg-white text-slate-950 shadow-xs font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              id="filter-all"
            >
              Todos ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeCategory === cat.id
                      ? "bg-white text-slate-950 shadow-xs font-semibold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  id={`filter-${cat.id}`}
                >
                  {cat.shortName} ({count})
                </button>
              );
            })}
          </div>

          {/* Quick search input */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por insumo o sector..."
              className="w-full px-4 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400 text-slate-800 placeholder-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                Limpiar
              </button>
            )}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 max-w-md mx-auto my-12">
            <Layers className="h-8 w-8 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-slate-900">No se encontraron insumos</h3>
            <p className="text-xs text-slate-500 mt-1">Intenta con otro término o selecciona otra categoría.</p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProducts.map((product) => {
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-xl border border-slate-200 flex flex-col justify-between overflow-hidden hover:border-slate-300 transition-colors shadow-xs"
                  id={`product-card-${product.id}`}
                >
                  <div>
                    {/* Visual Media Slot with Fallback */}
                    <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      
                      {/* Quiet Unboxed Metadata on Bottom Overlay */}
                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <div className="text-[11px] font-medium text-amber-300 tracking-wide">
                          <span>{product.sectorName}</span>
                          <span className="mx-1.5 opacity-60">·</span>
                          <span>{product.origin}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 space-y-4 text-left">
                      
                      {/* Title */}
                      <h3 className="text-base font-semibold text-slate-900 leading-snug">
                        {product.name}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {product.description}
                      </p>

                      {/* Technical Specs Compact Box */}
                      <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between text-slate-600">
                          <span className="text-slate-500 flex items-center gap-1.5">
                            <Package className="h-3.5 w-3.5 text-slate-400" />
                            Presentación:
                          </span>
                          <span className="font-medium text-slate-800 text-right">{product.packaging}</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-600">
                          <span className="text-slate-500 flex items-center gap-1.5">
                            <Scale className="h-3.5 w-3.5 text-slate-400" />
                            Pedido Mínimo:
                          </span>
                          <span className="font-medium text-slate-800 text-right">{product.minOrder}</span>
                        </div>
                      </div>

                      {/* Key Industrial / Operational Advantages */}
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[11px] font-semibold text-slate-700 uppercase tracking-wide block">
                          Ventajas Técnicas
                        </span>
                        <ul className="space-y-1">
                          {product.benefits.slice(0, 3).map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                              <Check className="h-3.5 w-3.5 text-emerald-700 shrink-0 mt-0.5" />
                              <span className="leading-snug">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="p-5 pt-0">
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="w-full bg-slate-900 hover:bg-emerald-950 text-white font-medium py-3 px-4 rounded-lg text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      style={{ minHeight: "44px" }}
                      id={`btn-cotizar-${product.id}`}
                    >
                      <FileCheck className="h-4 w-4 text-amber-400" />
                      <span>Cotizar Insumo / Pedir Ficha Técnica</span>
                      <ArrowRight className="h-3.5 w-3.5 ml-auto" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
