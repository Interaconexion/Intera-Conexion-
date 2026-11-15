import React, { useState, useEffect } from "react";
import { Product } from "../types";
import { X, Send, Check, Calculator, Copy, FileText, Smartphone } from "lucide-react";

interface QuoteModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ product, isOpen, onClose }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    sector: "Gastronomía / Restauración",
    phone: "",
    email: "",
    quantity: 1,
    notes: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Dynamic pricing estimator
  const pricePerUnit = product?.priceEstimate?.pricePerUnit || 60.0;
  const unitName = product?.priceEstimate?.unitName || product?.packaging || "Unidad";
  const subtotal = pricePerUnit * formData.quantity;
  const estimatedTax = subtotal * 0.16; // 16% IVA
  const total = subtotal + estimatedTax;

  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setCopied(false);
      setFormData((prev) => ({
        ...prev,
        quantity: 1,
        sector:
          product?.category === "limpieza"
            ? "Higiene & Bioseguridad Industrial"
            : product?.category === "grooming"
            ? "Clínica Veterinaria / Pet Grooming"
            : product?.category === "industria"
            ? "Industria Manufacturera / MRO"
            : "Gastronomía / Restauración",
      }));
    }
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "quantity" ? Math.max(1, parseInt(value) || 1) : value,
    }));
  };

  const getWhatsAppMessage = () => {
    const body = `*SOLICITUD DE COTIZACIÓN B2B - INTERA*

*Empresa / Razón Social:* ${formData.companyName}
*Contacto:* ${formData.contactName}
*Sector:* ${formData.sector}
*WhatsApp:* ${formData.phone}
*Email:* ${formData.email}

*Insumo Requerido:* ${product.name}
*Sector:* ${product.sectorName}
*Cantidad Estimada:* ${formData.quantity} ${unitName}
*Presupuesto Referencial:* $${total.toFixed(2)} USD (inc. IVA)

*Requerimientos Técnicos / Entrega:* ${formData.notes || "Ninguno."}

_Solicitud generada en plataforma comercial INTERA (Calle 100 # 11 - 41)_`;

    return encodeURIComponent(body);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const message = getWhatsAppMessage();
    // Línea comercial oficial INTERA
    const phone = "573115246939";
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleCopyMessage = () => {
    const decodedMsg = decodeURIComponent(getWhatsAppMessage());
    navigator.clipboard.writeText(decodedMsg);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="flex min-h-screen items-center justify-center p-4 text-center">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all w-full max-w-xl border border-slate-200">
          
          {/* Header */}
          <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-amber-400" />
              <div>
                <h3 className="text-base font-semibold text-white">
                  Cotización Comercial B2B
                </h3>
                <p className="text-xs text-slate-400">
                  INTERA · Distribución de Insumos Industriales
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
              aria-label="Cerrar modal"
              style={{ minWidth: "40px", minHeight: "40px" }}
              id="close-modal-btn"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              
              {/* Product Info Compact Bar */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-14 h-14 rounded-lg object-cover border border-slate-200 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-amber-700">
                    {product.sectorName} · Min: {product.minOrder}
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 truncate">
                    {product.name}
                  </h4>
                  <p className="text-xs text-slate-500 truncate">
                    {product.packaging}
                  </p>
                </div>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left">
                
                {/* Company Name */}
                <div className="space-y-1">
                  <label htmlFor="companyName" className="block text-xs font-medium text-slate-700">
                    Empresa / Razón Social *
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    required
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Ej. Osaka Group SAS / Pet Clinic"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none text-xs bg-white"
                  />
                </div>

                {/* Contact Name */}
                <div className="space-y-1">
                  <label htmlFor="contactName" className="block text-xs font-medium text-slate-700">
                    Nombre del Responsable *
                  </label>
                  <input
                    type="text"
                    id="contactName"
                    name="contactName"
                    required
                    value={formData.contactName}
                    onChange={handleInputChange}
                    placeholder="Ej. Ing. Carlos Martínez"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none text-xs bg-white"
                  />
                </div>

                {/* Sector */}
                <div className="space-y-1">
                  <label htmlFor="sector" className="block text-xs font-medium text-slate-700">
                    Sector Productivo
                  </label>
                  <select
                    id="sector"
                    name="sector"
                    value={formData.sector}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none text-xs bg-white"
                  >
                    <option value="Gastronomía / Restauración">Gastronomía & Restauración</option>
                    <option value="Higiene & Bioseguridad Industrial">Higiene & Bioseguridad Industrial</option>
                    <option value="Clínica Veterinaria / Pet Grooming">Clínica Veterinaria / Pet Grooming</option>
                    <option value="Industria Manufacturera / MRO">Industria Manufacturera / MRO</option>
                    <option value="Distribución Mayorista">Distribución Mayorista</option>
                  </select>
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label htmlFor="phone" className="block text-xs font-medium text-slate-700">
                    Celular / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Ej. +57 311 524 6939"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none text-xs bg-white"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1 sm:col-span-2">
                  <label htmlFor="email" className="block text-xs font-medium text-slate-700">
                    Correo Electrónico Corporativo *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="compras@empresa.com"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none text-xs bg-white"
                  />
                </div>

                {/* Quantity */}
                <div className="space-y-1 sm:col-span-2">
                  <label htmlFor="quantity" className="block text-xs font-medium text-slate-700 flex justify-between">
                    <span>Cantidad Requerida ({unitName}) *</span>
                    <span className="text-slate-500">Mínimo sugerido: {product.minOrder}</span>
                  </label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    required
                    min={1}
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none text-xs bg-white font-semibold"
                  />
                </div>

                {/* Notes */}
                <div className="space-y-1 sm:col-span-2">
                  <label htmlFor="notes" className="block text-xs font-medium text-slate-700">
                    Especificaciones Adicionales / Requisitos de Entrega
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={2}
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Ej. Solicitamos ficha técnica, certificado de lote y despacho en Bogotá..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-1 focus:ring-slate-900 outline-none text-xs bg-white resize-none"
                  />
                </div>
              </div>

              {/* Price Estimator Box */}
              <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 text-xs space-y-1.5 text-left">
                <div className="flex items-center gap-1.5 font-medium text-slate-900 pb-1 border-b border-slate-200">
                  <Calculator className="h-3.5 w-3.5 text-amber-600" />
                  <span>Estimación Presupuestal Referencial B2B</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Valor Unitario Estimado:</span>
                  <span className="font-mono tabular-nums">${pricePerUnit.toFixed(2)} USD</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal ({formData.quantity} {unitName}):</span>
                  <span className="font-mono tabular-nums">${subtotal.toFixed(2)} USD</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Impuestos (16% IVA):</span>
                  <span className="font-mono tabular-nums">${estimatedTax.toFixed(2)} USD</span>
                </div>
                <div className="flex justify-between text-slate-900 font-semibold pt-1 border-t border-slate-200">
                  <span>Total Referencial:</span>
                  <span className="font-mono tabular-nums text-slate-950 font-bold">${total.toFixed(2)} USD</span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono italic pt-0.5">
                  * Cotización oficial sujeta a validación de escala por volumen y flete.
                </p>
              </div>

              {/* Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2 sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                  style={{ minHeight: "40px" }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-slate-900 hover:bg-emerald-950 text-white font-medium rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  style={{ minHeight: "40px" }}
                  id="submit-quote-btn"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Generar Solicitud</span>
                </button>
              </div>

            </form>
          ) : (
            /* Confirmation Screen */
            <div className="p-6 text-center space-y-5">
              <div className="mx-auto bg-emerald-50 text-emerald-800 p-3 rounded-full w-14 h-14 flex items-center justify-center border border-emerald-200">
                <Check className="h-7 w-7" />
              </div>

              <div className="space-y-1">
                <h4 className="text-lg font-bold text-slate-900">
                  ¡Solicitud Comercial Registrada!
                </h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Hemos generado la solicitud para <strong>{product.name}</strong>. Para respuesta inmediata con el equipo de ventas, envíela directamente por WhatsApp o cópiela al portapapeles.
                </p>
              </div>

              {/* Message preview */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-left text-xs font-mono text-slate-700 max-h-36 overflow-y-auto whitespace-pre-wrap">
                {decodeURIComponent(getWhatsAppMessage())}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-2 justify-center pt-2">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold py-2.5 px-4 rounded-lg text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  style={{ minHeight: "40px" }}
                  id="send-whatsapp-btn"
                >
                  <Smartphone className="h-4 w-4" />
                  <span>Enviar por WhatsApp (+57 311 5246939)</span>
                </button>

                <button
                  onClick={handleCopyMessage}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium py-2.5 px-4 rounded-lg text-xs transition-colors flex items-center justify-center gap-2 border border-slate-300 cursor-pointer"
                  style={{ minHeight: "40px" }}
                  id="copy-msg-btn"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? "Copiado" : "Copiar"}</span>
                </button>

                <button
                  onClick={onClose}
                  className="bg-white hover:bg-slate-50 text-slate-600 font-medium py-2.5 px-3 rounded-lg text-xs transition-colors border border-slate-200 cursor-pointer"
                  style={{ minHeight: "40px" }}
                >
                  Cerrar
                </button>
              </div>

              <p className="text-[11px] text-slate-400 font-mono">
                INTERA · Correo ventas: interaconexion@gmail.com · Calle 100 # 11 - 41
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
