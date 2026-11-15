import { Product, Category } from "./types";
import sushiRiceImg from "./assets/images/sushi_rice_1784079930526.jpg";
import specialtyCoffeeImg from "./assets/images/specialty_coffee_1784079941158.jpg";
import cleaningDisinfectionImg from "./assets/images/cleaning_disinfection_industrial_1792779359910.jpg";
import petGroomingImg from "./assets/images/pet_grooming_cosmetics_1792779360684.jpg";
import industrialRawImg from "./assets/images/industrial_raw_materials_1792779361809.jpg";

export const CATEGORIES: Category[] = [
  {
    id: "gastronomia",
    name: "Materias Primas & Gastronomía",
    shortName: "Gastronomía & Grano",
    description: "Arroz Koshihikari pulido de alta consistencia, cafés de especialidad tostados a medida e insumos gourmet para restaurantes y plantas de procesamiento.",
    tagline: "Alta fidelidad y calibración sensorial",
    icon: "Utensils",
  },
  {
    id: "limpieza",
    name: "Limpieza & Desinfección Industrial",
    shortName: "Higiene & Desinfección",
    description: "Desinfectantes de grado alimentario y hospitalario, desengrasantes de alta concentración y soluciones de bioseguridad para plantas, cocinas y clínicas.",
    tagline: "Eficacia certificada y cumplimiento sanitario",
    icon: "Sparkles",
  },
  {
    id: "grooming",
    name: "Cosméticos para Pet Grooming",
    shortName: "Cosmética Grooming",
    description: "Líneas dermo-cosméticas para peluquería canina y felina, champús hipoalergénicos con extractos naturales, acondicionadores y desenredantes profesionales.",
    tagline: "Cuidado dérmico profesional veterinario",
    icon: "HeartHandshake",
  },
  {
    id: "industria",
    name: "Industria en General & Suministros",
    shortName: "Industria & MRO",
    description: "Empaques técnicos de barrera, resinas, polímeros de grado exportación, alcoholes técnicos y suministros para la cadena productiva e industrial.",
    tagline: "Continuidad operativa y empaque certificado",
    icon: "Factory",
  },
];

export const PRODUCTS: Product[] = [
  // 1. GASTRONOMIA
  {
    id: "arroz-sushi-premium",
    name: "Arroz para Sushi Koshihikari Grado A",
    category: "gastronomia",
    sectorName: "Gastronomía & Sushi",
    description: "Grano corto pulido de alta tecnología con 99% de homogeneidad. Óptimo balance amilosa/amilopectina que otorga el brillo, adherencia y textura perlada indispensable para barras de sushi de alto nivel.",
    benefits: [
      "Calibración precisa sin quebrado (menos del 1%).",
      "Absorción regular del sushizu (vinagre de arroz).",
      "Estructura firme al moldear niguiris y uramakis.",
      "Lotes auditados con índice de humedad estable de 13.5%."
    ],
    image: sushiRiceImg,
    origin: "Valle del Magdalena / Importación Seleccionada",
    packaging: "Saco de polipropileno laminado con barrera antihumedad (25 kg)",
    minOrder: "1 Saco (25 kg)",
    technicalSpecs: [
      { label: "Variedad", value: "Koshihikari Grano Corto" },
      { label: "Humedad Controlada", value: "13.2% - 13.8%" },
      { label: "Índice de Pulido", value: "92% Super White" },
      { label: "Presentación", value: "Saco 25 kg sellado" }
    ],
    priceEstimate: {
      pricePerUnit: 75.0,
      unitName: "Saco (25 kg)"
    },
    isAvailable: true,
  },
  {
    id: "cafe-especialidad-bourbon",
    name: "Café de Especialidad Bourbon Rojo (+86 SCA)",
    category: "gastronomia",
    sectorName: "Cafeterías & Tostadurías",
    description: "Granos de altura cultivados a 1,750 msnm bajo sombra. Notas a chocolate amargo, frutos rojos y acidez málica brillante. Tueste semanal personalizado para hostelería y despachos de alto volumen.",
    benefits: [
      "Puntaje de taza SCA certificado superior a 86 puntos.",
      "Proceso de beneficio lavado prolongado con fermentación controlada.",
      "Curva de tueste a la medida según método de extracción del cliente.",
      "Empaque con válvula desgasificadora unidireccional."
    ],
    image: specialtyCoffeeImg,
    origin: "Fincas de Altura / Cordillera Central",
    packaging: "Bolsa tricapa aluminizada con válvula (5 kg / 10 kg)",
    minOrder: "2 Bolsas (10 kg)",
    technicalSpecs: [
      { label: "Puntaje SCA", value: "+86.5 Pts" },
      { label: "Variedad Botánica", value: "Bourbon Rojo & Caturra" },
      { label: "Tueste", value: "Medio / Medio-Oscuro a medida" },
      { label: "Humedad grano verde", value: "11.0%" }
    ],
    priceEstimate: {
      pricePerUnit: 140.0,
      unitName: "Bolsa (5 kg)"
    },
    isAvailable: true,
  },

  // 2. LIMPIEZA & DESINFECCION
  {
    id: "desinfectante-hospitalario-clinicguard",
    name: "Desinfectante Grado Hospitalario & Alimentario Clinic-Guard",
    category: "limpieza",
    sectorName: "Bioseguridad & Sanidad",
    description: "Formulación de amplio espectro basada en amonios cuaternarios de 5ta generación y sales sinérgicas. Diseñado para desinfección terminal en superficies de plantas de alimentos, cocinas industriales, quirófanos y clínicas veterinarias.",
    benefits: [
      "Elimina 99.999% de bacterias, hongos y virus encapsulados en 60 segundos.",
      "No corrosivo para acero inoxidable, polietileno ni superficies selladas.",
      "Formulación no residual de bajo olor, certificada para áreas de contacto con alimentos.",
      "Rinde hasta 200 litros diluidos por cada litro concentrado."
    ],
    image: cleaningDisinfectionImg,
    origin: "Planta Química Certificada ISO 9001",
    packaging: "Bidón industrial PEAD de 5L y Caneca de 20L",
    minOrder: "1 Caneca (20L) o Caja x 4 Bidones (20L total)",
    technicalSpecs: [
      { label: "Ingrediente Activo", value: "Amonio Cuaternario 5ta Gen (100,000 ppm)" },
      { label: "pH concentrado", value: "7.2 ± 0.5 (Neutro)" },
      { label: "Dilución sugerida", value: "1:100 a 1:200" },
      { label: "Certificación", value: "NSF / Registro Sanitario Oficial" }
    ],
    priceEstimate: {
      pricePerUnit: 48.0,
      unitName: "Caneca (20 Litros)"
    },
    isAvailable: true,
  },
  {
    id: "desengrasante-industrial-biopro",
    name: "Desengrasante Industrial Multisuperficie Bio-Pro",
    category: "limpieza",
    sectorName: "Limpieza Pesada & MRO",
    description: "Desengrasante alcalino hidrosoluble de alto poder saponificante. Remueve grasas animales, aceites minerales, carbón acumulado y hollín en campanas extractoras, pisos epóxicos y maquinaria de producción continua.",
    benefits: [
      "Fórmula biodegradable de acción rápida que disuelve grasas complejas sin dañar sellos.",
      "Apto para uso manual, por inmersión o máquinas lavadoras a presión.",
      "Inhibidores de corrosión para prolongar la vida útil de equipos.",
      "Libre de solventes clorados y fosfatos agresivos."
    ],
    image: cleaningDisinfectionImg,
    origin: "Fabricación Nacional con Insumos Importados",
    packaging: "Caneca de 20L y Tambor industrial de 200L",
    minOrder: "1 Caneca (20 Litros)",
    technicalSpecs: [
      { label: "Base", value: "Alcalina con tensioactivos biodegradables" },
      { label: "Densidad", value: "1.08 g/ml" },
      { label: "Dilución", value: "1:5 pesada / 1:20 preventiva" },
      { label: "Biodegradabilidad", value: "> 95% en 28 días" }
    ],
    priceEstimate: {
      pricePerUnit: 54.0,
      unitName: "Caneca (20 Litros)"
    },
    isAvailable: true,
  },

  // 3. COSMETICOS PARA GROOMING
  {
    id: "champu-grooming-botanical",
    name: "Champú Profesional Grooming Hipoalergénico con Avena & Aloe",
    category: "grooming",
    sectorName: "Veterinaria & Pet Grooming",
    description: "Fórmula dermocosmética desarrollada específicamente para peluquerías caninas, felinas y clínicas veterinarias. pH neutro 7.0 que respeta el manto lipídico animal, reduciendo irritaciones y facilitando un cepillado sin estática.",
    benefits: [
      "Enriquecido con extracto hidroglicólico de avena sativa y aloe vera puro.",
      "Altamente concentrado: dilución profesional 1:10 para óptimo rendimiento de costos.",
      "Efecto deodorizante prolongado con fragancia hipoalergénica botánica.",
      "Apto para cachorros, pieles sensibles y lavados frecuentes."
    ],
    image: petGroomingImg,
    origin: "Laboratorio Cosmético Veterinario Certificado",
    packaging: "Galón de 4L / Bidón concentrado de 20L",
    minOrder: "1 Bidón (20L) o Caja x 4 Galones",
    technicalSpecs: [
      { label: "pH formulado", value: "7.0 ± 0.2 (Fisiológico Pet)" },
      { label: "Dilución de trabajo", value: "1 parte champú : 8-10 partes agua" },
      { label: "Ingredientes activos", value: "Avena coloidal, Pantenol Provitamina B5" },
      { label: "Libre de", value: "Sulfatos agresivos, parabenos y sal añadida" }
    ],
    priceEstimate: {
      pricePerUnit: 68.0,
      unitName: "Bidón (20 Litros)"
    },
    isAvailable: true,
  },
  {
    id: "acondicionador-grooming-velvet",
    name: "Acondicionador & Desenredante Termoprotector Velvet Coat",
    category: "grooming",
    sectorName: "Veterinaria & Pet Grooming",
    description: "Crema bálsamo acondicionadora ultra-nutritiva formulada con proteínas de seda, aceite de argán y elastina. Cierra cutículas capilares, deshace nudos difíciles sin dolor y protege el pelo del calor de turbinas y secadores.",
    benefits: [
      "Desenredado ultra-rápido: reduce el tiempo de mesa de grooming hasta un 35%.",
      "Barrera antiestática contra polvo y polución urbana.",
      "Aporta brillo sedoso y volumen natural sin apelmazar el manto.",
      "Fórmula enjuagable o de leave-in ligero según la dilución."
    ],
    image: petGroomingImg,
    origin: "Laboratorio Cosmético Veterinario Especializado",
    packaging: "Bidón de 5L y 20L para centros de estética animal",
    minOrder: "1 Bidón (5 Litros)",
    technicalSpecs: [
      { label: "Activos clave", value: "Proteína de Seda Hidrolizada & Aceite de Argán" },
      { label: "Acción", value: "Desenredante, Termoprotectora y Antifrizz" },
      { label: "Presentación", value: "Bidón dosificable 5 Litros" },
      { label: "Compatibilidad", value: "Caninos y Felinos de todas las razas" }
    ],
    priceEstimate: {
      pricePerUnit: 52.0,
      unitName: "Bidón (5 Litros)"
    },
    isAvailable: true,
  },

  // 4. INDUSTRIA EN GENERAL & SUMINISTROS
  {
    id: "polimeros-empaques-industriales",
    name: "Empaques y Polímeros Industriales de Barrera Grado Alimento",
    category: "industria",
    sectorName: "Empaques & Manufactura",
    description: "Soluciones de contención y empaque multicapa para industrias de alimentos, cosméticos y químicos. Sacos de polipropileno biorientado (BOPP), bolsas con válvula de desgasificación y laminados de alta resistencia al rasgado.",
    benefits: [
      "Barrera efectiva contra oxígeno, humedad y rayos UV para extender vida útil.",
      "Certificación alimentaria internacional FDA y migración global controlada.",
      "Personalización de calibre, termosellado y microperforado según requerimiento.",
      "Entregas en pallet consolidado con ficha técnica de lote."
    ],
    image: industrialRawImg,
    origin: "Extrusión y Termoformado Industrial",
    packaging: "Pallet estibado de 1,000 unidades / Fardos compactados",
    minOrder: "1 Fardo (500 unidades)",
    technicalSpecs: [
      { label: "Material", value: "BOPP / Polietileno de alta densidad multicapa" },
      { label: "Gramaje", value: "70 a 120 g/m²" },
      { label: "Grado de Contacto", value: "Direct Food Contact & Chemical Safe" },
      { label: "Resistencia", value: "Hasta 50 kg de carga estática por saco" }
    ],
    priceEstimate: {
      pricePerUnit: 185.0,
      unitName: "Fardo (500 Unidades)"
    },
    isAvailable: true,
  },
  {
    id: "alcohol-antiseptico-industrial",
    name: "Alcohol Isopropílico & Etílico Industrial al 70% / 99.8%",
    category: "industria",
    sectorName: "Química & Mantenimiento",
    description: "Alcoholes de pureza técnica y grado bioseguridad para desinfección de líneas de empaque, limpieza de placas electrónicas, formulación cosmética y preparación de superficies industriales libres de grasa y humedad.",
    benefits: [
      "Pureza analítica verificada sin impurezas de metanol ni metales pesados.",
      "Evaporación rápida sin dejar película residual ni marcas de agua.",
      "Disponible en concentraciones al 70% (antiséptico) o 99.8% (desengrasante técnico).",
      "Suministro continuo con certificado de análisis físico-químico por lote."
    ],
    image: industrialRawImg,
    origin: "Complejo Petroquímico / Destilería Industrial Certificada",
    packaging: "Bidón de 20L y Tambor metálico de 200L",
    minOrder: "1 Bidón (20 Litros)",
    technicalSpecs: [
      { label: "Pureza", value: "99.8% o dilución 70% v/v" },
      { label: "Punto de Ebullición", value: "82.5 °C" },
      { label: "Residuo de evaporación", value: "< 0.001%" },
      { label: "Seguridad", value: "Ficha de Datos de Seguridad (SGA) incluida" }
    ],
    priceEstimate: {
      pricePerUnit: 65.0,
      unitName: "Bidón (20 Litros)"
    },
    isAvailable: true,
  },
];
