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
    formats: "500 mL a 20 L · 700 g · 1.400 g",
    image: higieneImg,
    imageAlt:
      "Envases institucionales de higiene técnica y control de olores con oxígeno activo en formatos de 1 L, 3.8 L y 20 L",
    whatsappMessage:
      "Hola, quiero consultar la línea de Higiene Institucional & Control de Olores de INTERA (fichas técnicas y precios).",
    references: [
      {
        id: "jabon-liquido-manos-aroma",
        name: "Jabón Líquido para Manos Aroma",
        description:
          "Limpieza diaria efectiva con espuma suave, glicerina y extracto de aloe vera. Uso directo sin dilución.",
        formats: "500 mL · 1.000 mL · 2.000 mL · 3.800 mL · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Jabón Líquido para Manos Aroma de INTERA (precios y disponibilidad por presentación y aroma).",
        image: "/assets/aistudio/image_c65ff22b.png",
        imageAlt:
          "Presentaciones de Jabón Líquido para Manos Aroma: 500 mL, 1.000 mL, 2.000 mL y 3.800 mL en diferentes aromas",
        imageCaption:
          "Referencia visual: 500 mL, 1.000 mL, 2.000 mL y 3.800 mL (también disponible en garrafa institucional de 20 L).",
        tagline: "Higiene y aseo personal · Uso directo sin dilución",
        fullDescription:
          "Formulado para el lavado frecuente de manos, combina tensoactivos de limpieza eficiente con glicerina y extracto de Aloe barbadensis para dejar la piel limpia, suave y con un aroma agradable. Textura fluida de enjuague rápido, lista para uso directo en hogar, comercio e instituciones.",
        usageMode:
          "Aplicar 1 a 2 pulsaciones (aprox. 2–3 mL) sobre manos húmedas, frotar palmas, dorso, dedos y muñecas durante 20–30 segundos y enjuagar con abundante agua.",
        storage:
          "Mantener el envase cerrado en lugar fresco, seco y protegido de la luz solar directa.",
        precautions:
          "Solo uso externo. Mantener fuera del alcance de niños y mascotas. Evitar el contacto con los ojos; si ocurre, lavar con abundante agua. Suspender su uso si presenta irritación. No ingerir.",
        keyIngredients: [
          "Agua (Aqua)",
          "Sodium Laureth Sulfate (SLES)",
          "Cocamidopropyl Betaine",
          "Cocamide DEA",
          "Glicerina (humectante)",
          "Extracto de Aloe barbadensis",
          "Ácido cítrico (regulador de pH)",
        ],
        aromas: [
          "Chicle",
          "Fresa",
          "Avena",
          "Kiwi",
          "Manzana",
          "Neutro",
          "Bebé",
          "Frutos Rojos",
          "Oceanía",
          "Durazno",
        ],
        aromasNote: "Aromas sujetos a disponibilidad de stock activo.",
        presentations: [
          {
            label: "500 mL",
            container: "PET/HDPE translúcido",
            closure: "Cremera blanca 28/410",
            segment: "Hogar y consultorios",
          },
          {
            label: "1.000 mL",
            container: "PET/HDPE translúcido",
            closure: "Cremera blanca 28/410",
            segment: "Oficinas y hogar familiar",
          },
          {
            label: "2.000 mL",
            container: "PET/HDPE translúcido",
            closure: "Tapa rosca + asa",
            segment: "Repuesto doméstico",
          },
          {
            label: "3.800 mL",
            container: "Garrafa PET/HDPE",
            closure: "Tapa rosca + precinto",
            segment: "Mayorista y cafeterías",
          },
          {
            label: "20 L",
            container: "Garrafa / pimpina HDPE",
            closure: "Tapa rosca + sello",
            segment: "B2B, hoteles e industrias",
          },
        ],
      },
      {
        id: "lavaloza-liquido-limon",
        name: "Lavaloza Líquido Aroma Limón",
        description:
          "Poder desengrasante con espuma abundante y aroma fresco a limón. Disponible desde 500 mL con tapa chupo hasta pimpina institucional de 20 L.",
        formats: "500 mL · 1.000 mL · 2.000 mL · 3.800 mL · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Lavaloza Líquido Aroma Limón de INTERA (precios y disponibilidad por presentación).",
        image: "/assets/aistudio/image_7a9b8422.png",
        imageAlt:
          "Presentaciones de Lavaloza Líquido Aroma Limón: 500 mL y 1.000 mL con tapa chupo, 2.000 mL con asa, 3.800 mL galón y 20 L institucional",
        imageCaption:
          "Referencia visual: 500 mL (chupo), 1.000 mL (chupo), 2.000 mL (asa), 3.800 mL (galón) y 20 L (pimpina institucional).",
        tagline: "Higiene de cocina · Detergente líquido aroma limón",
        fullDescription:
          "Detergente líquido formulado para la limpieza diaria de loza, cristalería, ollas y utensilios de cocina. Remueve grasa y residuos de alimentos con facilidad, deja espuma rendidora y un aroma cítrico agradable, enjuagándose rápidamente sin dejar sensación grasosa. Ideal para hogares, restaurantes, cafeterías, hoteles, casinos y empresas de aseo.",
        usageMode:
          "Para uso manual, aplicar de 3 a 5 mL directamente sobre esponja húmeda, lavar los utensilios hasta generar espuma y enjuagar con abundante agua potable. Para grasa difícil o remojo de ollas, diluir de 10 a 20 mL por litro de agua.",
        storage:
          "Mantener el envase cerrado en lugar fresco, seco y protegido de la luz solar directa.",
        precautions:
          "Mantener fuera del alcance de niños y mascotas. No ingerir. Evitar el contacto con los ojos; en caso de contacto, lavar con abundante agua durante varios minutos. No mezclar con blanqueadores u otros productos químicos.",
        aromas: ["Limón cítrico"],
        presentations: [
          {
            label: "500 mL con chupo",
            container: "PET entallado translúcido",
            closure: "Tapa chupo roja",
            segment: "Hogar y cocinas pequeñas",
          },
          {
            label: "1.000 mL con chupo",
            container: "PET entallado translúcido",
            closure: "Tapa chupo roja",
            segment: "Hogar familiar y restaurantes",
          },
          {
            label: "2.000 mL",
            container: "PET con asa lateral",
            closure: "Tapa rosca blanca",
            segment: "Repuesto doméstico",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa PET acanalada",
            closure: "Tapa rosca + asa",
            segment: "Mayorista y cafeterías",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE cuadrada",
            closure: "Tapa rosca + sello",
            segment: "B2B, hoteles y casinos",
          },
        ],
      },
      {
        id: "lavaloza-en-crema-limon",
        name: "Lavaloza en Crema Aroma Limón con Glicerina",
        description:
          "Máximo rendimiento corta-grasa en crema con glicerina que ayuda a proteger tus manos y fresco aroma a limón. Disponible en 700 g y 1.400 g.",
        formats: "Pote 700 g · Pote 1.400 g",
        whatsappMessage:
          "Hola, quiero cotizar Lavaloza en Crema Aroma Limón con Glicerina de INTERA (presentaciones de 700 g y 1.400 g).",
        image: "/assets/aistudio/image_4d50ec24.png",
        imageAlt:
          "Potes amarillos de Lavaloza en Crema Aroma Limón con Glicerina en presentaciones de 700 g y 1.400 g",
        imageCaption:
          "Referencia visual: pote 700 g y pote 1.400 g (consultar si la edición actual incluye esponja de obsequio).",
        tagline: "Pasta detergente desengrasante · Con glicerina",
        fullDescription:
          "Detergente lavaloza en pasta formulado para remover grasa difícil y restos de comida en ollas, sartenes, loza y cubiertos. Su textura cremosa rinde más aplicaciones, genera abundante espuma y cuenta con glicerina para un lavado manual más suave.",
        usageMode:
          "Humedecer la esponja o fibra, tomar una pequeña cantidad de crema directamente del pote, frotar la vajilla u olla hasta generar espuma y enjuagar con abundante agua potable. Cerrar bien la tapa después de cada uso para evitar que se seque.",
        storage:
          "Mantener el pote herméticamente cerrado en lugar fresco y seco.",
        precautions:
          "Mantener fuera del alcance de niños y mascotas. No ingerir. Evitar el contacto con los ojos; en caso de contacto, lavar con abundante agua. En pieles sensibles se recomienda uso de guantes. No mezclar con blanqueadores.",
        aromas: ["Limón cítrico"],
        presentations: [
          {
            label: "Pote 700 g",
            container: "Pote PP amarillo boca ancha",
            closure: "Tapa presión con precinto",
            segment: "Hogar y autoservicio",
          },
          {
            label: "Pote 1.400 g",
            container: "Pote PP amarillo profundo",
            closure: "Tapa presión con precinto",
            segment: "Hogar familiar y mayorista",
          },
        ],
      },
      {
        id: "higiene-oxigeno-activo",
        name: "Neutralizador de Olores con Oxígeno Activo",
        description:
          "Control de olores orgánicos en habitaciones, baños y áreas comunes.",
        formats: "1 L · 3.8 L · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia: Neutralizador de Olores con Oxígeno Activo (Higiene Institucional).",
      },
      {
        id: "higiene-multiusos-concentrado",
        name: "Limpiador Desinfectante Multiusos Concentrado",
        description:
          "Limpieza técnica diaria para pisos, mesones y superficies lavables.",
        formats: "3.8 L · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia: Limpiador Desinfectante Multiusos Concentrado (Higiene Institucional).",
      },
      {
        id: "higiene-desengrasante-cocina",
        name: "Desengrasante Institucional de Cocina",
        description:
          "Remoción de grasa acumulada en campanas, planchas y áreas de proceso.",
        formats: "1 L · 3.8 L · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia: Desengrasante Institucional de Cocina (Higiene Institucional).",
      },
      {
        id: "higiene-lavanderia-tecnica",
        name: "Lavandería Técnica & Eliminador de Manchas",
        description:
          "Aditivo de oxígeno activo para lencería de hogares geriátricos y hoteles.",
        formats: "3.8 L · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia: Lavandería Técnica & Eliminador de Manchas (Higiene Institucional).",
      },
    ],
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
    references: [
      {
        id: "solar-bajo-residuo",
        name: "Limpiador de Bajo Residuo para Paneles Solares",
        description:
          "Fórmula sin película mineral para conservar la eficiencia fotovoltaica.",
        formats: "1 L · 3.8 L · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia: Limpiador de Bajo Residuo para Paneles Solares (Línea Especializada).",
      },
      {
        id: "solar-limpia-vidrios",
        name: "Limpiador de Vidrios & Superficies Antiestático",
        description:
          "Secado rápido sin vetas para fachadas acristaladas y panorámicos.",
        formats: "1 L · 3.8 L · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia: Limpiador de Vidrios & Superficies Antiestático (Línea Especializada).",
      },
      {
        id: "auto-shampoo-neutro",
        name: "Shampoo Automotriz pH Neutro de Alta Espuma",
        description:
          "Lavado seguro para pinturas con recubrimientos cerámicos o selladores.",
        formats: "1 L · 3.8 L · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia: Shampoo Automotriz pH Neutro de Alta Espuma (Línea Especializada).",
      },
      {
        id: "auto-desengrasante-rines",
        name: "Desengrasante para Rines, Motores & Carrocería",
        description:
          "Acción rápida sobre polvo de freno y grasa vial cuidando gomas y plásticos.",
        formats: "1 L · 3.8 L · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia: Desengrasante para Rines, Motores & Carrocería (Línea Especializada).",
      },
    ],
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
    references: [
      {
        id: "atelia-crema-hidratante",
        name: "Crema Hidratante de Uso Diario Piel Madura",
        description:
          "Humectación prolongada de rápida absorción para confort dérmico.",
        formats: "250 ml · 500 ml · 1 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia ATELIA: Crema Hidratante de Uso Diario Piel Madura.",
      },
      {
        id: "atelia-limpiador-sin-enjuague",
        name: "Limpiador Corporal Suave Sin Enjuague",
        description:
          "Higiene delicada pensada para cuidado asistido y uso institucional.",
        formats: "500 ml · 1 L · 3.8 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia ATELIA: Limpiador Corporal Suave Sin Enjuague.",
      },
      {
        id: "atelia-shampoo-suave",
        name: "Shampoo Suave Hipoalergénico de Bienestar",
        description:
          "Limpieza respetuosa para cuero cabelludo sensible y uso frecuente.",
        formats: "500 ml · 1 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia ATELIA: Shampoo Suave Hipoalergénico de Bienestar.",
      },
      {
        id: "atelia-emulsion-protectora",
        name: "Emulsión Protectora Calmante",
        description:
          "Apoyo diario para rutinas de piel frágil en hogares y clínicas.",
        formats: "500 ml · 1 L · 3.8 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia ATELIA: Emulsión Protectora Calmante.",
      },
    ],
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
    references: [
      {
        id: "vet-shampoo-dermatologico",
        name: "Shampoo Dermatológico Hipoalergénico Mascotas",
        description:
          "Base pH balanceado para clínicas veterinarias y grooming profesional.",
        formats: "1 L · 3.8 L · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia: Shampoo Dermatológico Hipoalergénico Mascotas (Veterinaria & Marca Blanca).",
      },
      {
        id: "vet-desinfectante-areas",
        name: "Desinfectante & Control de Olores Área Veterinaria",
        description:
          "Higienización segura de consultorios, guacales y zonas de espera.",
        formats: "1 L · 3.8 L · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia: Desinfectante & Control de Olores Área Veterinaria.",
      },
      {
        id: "vet-acondicionador-grooming",
        name: "Acondicionador Desenredante Profesional Grooming",
        description:
          "Facilita el cepillado y protege el manto durante secado frecuente.",
        formats: "1 L · 3.8 L",
        whatsappMessage:
          "Hola, quiero cotizar la referencia: Acondicionador Desenredante Profesional Grooming.",
      },
      {
        id: "mb-desarrollo-propio",
        name: "Desarrollo de Fórmula & Envasado Marca Blanca",
        description:
          "Producción en lotes pequeños listos para salir con su etiqueta propia.",
        formats: "Lote piloto · Serie corta",
        whatsappMessage:
          "Hola, quiero información sobre Desarrollo de Fórmula & Envasado Marca Blanca en lotes pequeños con INTERA.",
      },
    ],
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
