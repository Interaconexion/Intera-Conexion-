import { DistributionLine, SupplyModel, ValuePillar } from "./types";
import heroB2bImg from "./assets/images/intera_hero_b2b_1797632137874.jpg";
import higieneImg from "./assets/images/intera_linea_higiene_1797632138822.jpg";
import solarAutoImg from "./assets/images/intera_linea_solar_auto_1797632140236.jpg";
import ateliaImg from "./assets/images/intera_linea_atelia_1797632140363.jpg";
import vetWhiteLabelImg from "./assets/images/intera_linea_vet_whitelabel_1797632140540.jpg";

export const WHATSAPP_NUMBER = "573125559990";

export const buildWhatsAppUrl = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const HERO_CATALOG_WHATSAPP_URL =
  "https://wa.me/573125559990?text=Hola,%20quiero%20información%20y%20lista%20de%20precios%20de%20INTERA";

export const NAV_WHATSAPP_URL = buildWhatsAppUrl(
  "Hola, quiero cotizar insumos industriales y líneas especializadas con INTERA."
);

export const ADVISOR_WHATSAPP_URL = buildWhatsAppUrl(
  "Hola, quiero hablar con un asesor de INTERA para consolidar el abastecimiento de mi empresa."
);

export const HERO_IMAGE = {
  src: heroB2bImg,
  alt: "Centro moderno de almacenamiento y distribución comercial de envases industriales INTERA",
};

export const TARGET_SECTORS: string[] = [
  "Hogares geriátricos",
  "Hoteles",
  "Restaurantes",
  "Mantenimiento solar",
  "Detailing automotriz",
  "Clínicas veterinarias",
  "Marca blanca",
];

export const DISTRIBUTION_LINES: DistributionLine[] = [
  {
    id: "higiene-institucional",
    index: "01",
    category: "Bioseguridad y Limpieza",
    title: "Higiene Institucional & Control de Olores",
    description:
      "Neutralizador de oxígeno activo y limpieza técnica para hogares geriátricos, hoteles, clínicas y restaurantes.",
    applications: "Áreas críticas · Lavandería · Cocinas · Habitaciones",
    formats: "1 L · 3.8 L · 20 L",
    image: higieneImg,
    imageAlt:
      "Envases institucionales de higiene técnica y control de olores con oxígeno activo en formatos de 1 L, 3.8 L y 20 L",
    whatsappMessage:
      "Hola, quiero consultar la línea de Higiene Institucional & Control de Olores de INTERA (fichas técnicas y precios).",
  },
  {
    id: "solar-automotriz",
    index: "02",
    category: "Mantenimiento Técnico",
    title: "Línea Especializada (Solar & Automotriz)",
    description:
      "Limpiador de bajo residuo para paneles solares, vidrios y línea profesional automotriz.",
    applications: "Parques y cubiertas solares · Vidrios · Detailing",
    formats: "1 L · 3.8 L · 20 L",
    image: solarAutoImg,
    imageAlt:
      "Superficie limpia de panel solar junto a atomizadores de limpieza técnica de bajo residuo y microfibra",
    whatsappMessage:
      "Hola, quiero consultar la Línea Especializada (Solar & Automotriz) de INTERA (rendimiento y tarifas por volumen).",
  },
  {
    id: "cuidado-personal-atelia",
    index: "03",
    category: "Bienestar y Cuidado",
    title: "Cuidado Personal (ATELIA)",
    description:
      "Portafolio especializado para la economía plateada y bienestar diario.",
    applications: "Hogares geriátricos · Farmacias · Cuidado domiciliario",
    formats: "Presentación retail e institucional",
    image: ateliaImg,
    imageAlt:
      "Frascos minimalistas de cuidado personal y bienestar diario de la línea ATELIA sobre superficie clínica",
    whatsappMessage:
      "Hola, quiero información del portafolio de Cuidado Personal (ATELIA) de INTERA y condiciones de distribución.",
  },
  {
    id: "veterinaria-marca-blanca",
    index: "04",
    category: "B2B y Desarrollo Propio",
    title: "Veterinaria & Marca Blanca Express",
    description:
      "Suministro especializado y desarrollo de líneas propias en lotes pequeños para terceros.",
    applications: "Clínicas veterinarias · Pet shops · Marcas propias",
    formats: "Lotes piloto y maquila flexible",
    image: vetWhiteLabelImg,
    imageAlt:
      "Línea de envases profesionales para veterinaria y desarrollo de marca blanca en lotes flexibles",
    whatsappMessage:
      "Hola, quiero consultar la línea de Veterinaria & Marca Blanca Express de INTERA (lotes mínimos y desarrollo).",
  },
];

export const SUPPLY_MODELS: SupplyModel[] = [
  {
    id: "pedidos-piloto",
    index: "01",
    title: "Pedidos piloto y recurrentes",
    description:
      "Desde envases institucionales (1 L, 3.8 L, 20 L) hasta abastecimiento mensual.",
    detailLabel: "Formatos disponibles",
    detailValue: "1 L · 3.8 L · 20 L",
    whatsappMessage:
      "Hola, quiero iniciar con un pedido piloto o plan de abastecimiento recurrente con INTERA.",
  },
  {
    id: "lotes-agrupados",
    index: "02",
    title: "Lotes agrupados por ciudad",
    description:
      "Compras consolidadas con tarifa directa y menor costo de flete.",
    detailLabel: "Cobertura",
    detailValue: "Principales ciudades de Colombia",
    whatsappMessage:
      "Hola, quiero información sobre lotes agrupados por ciudad y tarifas consolidadas de flete con INTERA.",
  },
  {
    id: "marca-blanca",
    index: "03",
    title: "Marca Blanca",
    description:
      "Producción y desarrollo para negocios que ya tienen audiencia y desean su propia etiqueta.",
    detailLabel: "Modalidad",
    detailValue: "Lotes flexibles bajo su marca",
    whatsappMessage:
      "Hola, quiero conocer el modelo de Marca Blanca de INTERA para desarrollar productos con mi propia etiqueta.",
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: "respaldo-tecnico",
    title: "Respaldo técnico real",
    description:
      "Entregamos fichas técnicas y hojas de seguridad actualizadas para auditorías, protocolos internos y uso seguro en cada operación.",
    icon: "FileText",
  },
  {
    id: "costo-por-uso",
    title: "Costo por uso optimizado",
    description:
      "Fórmulas concentradas y dosificación controlada que reducen el consumo mensual y el gasto logístico por envase.",
    icon: "TrendingDown",
  },
  {
    id: "atencion-directa",
    title: "Atención directa y ágil",
    description:
      "Cotización clara, recomendación de producto y seguimiento de despacho directamente por WhatsApp Business.",
    icon: "MessageCircle",
  },
];
