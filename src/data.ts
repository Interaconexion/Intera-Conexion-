import { DistributionLine, SupplyModel, ValuePillar } from "./types";
import heroB2bImg from "./assets/images/intera_hero_b2b_1797632137874.jpg";
import ateliaImg from "./assets/images/intera_linea_atelia_1797632140363.jpg";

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
    formats: "150 mL a 20 L · 700 g · 1.400 g",
    image: "/assets/aistudio/image_f8c2dfec.png",
    imageAlt:
      "Portafolio completo de la línea de higiene y aseo en presentaciones desde 150 mL hasta pimpinas de 20 L: varsol, detergentes, lavaloza, jabón de manos, ambientador, despercudidor, desengrasante, limpiavidrios, suavizante y ceras",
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
        id: "detergente-liquido-ropa-primavera",
        name: "Detergente Líquido para Ropa Primavera",
        description:
          "Limpieza profunda para ropa blanca y de color con fresco aroma primavera. Disponible en 2 L, 3,8 L (galón) y 20 L institucional.",
        formats: "2.000 mL · 3.800 mL · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Detergente Líquido para Ropa Primavera de INTERA (presentaciones de 2.000 mL, 3.800 mL y 20 L).",
        image: "/assets/aistudio/image_4de38e23.png",
        imageAlt:
          "Presentaciones de Detergente Líquido para Ropa Primavera: 2.000 mL, 3.800 mL con tapa dosificadora y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 2.000 mL (con tapa dosificadora), 3.800 mL (galón) y 20 L (pimpina institucional).",
        tagline: "Cuidado textil · Lavado a mano y lavadora",
        fullDescription:
          "Formulado para lavado a mano y en lavadora (carga superior y frontal), ayuda a remover la suciedad cotidiana cuidando los tejidos y dejando una agradable fragancia fresca en cada lavada. Se disuelve rápidamente incluso en agua fría. Ideal para hogares, lavanderías, hoteles, clínicas y negocios de aseo.",
        usageMode:
          "Carga normal en lavadora: usar de 60 a 90 mL (1 a 1,5 tapas según capacidad del vaso); ropa muy sucia o carga grande: 100 a 120 mL (dosis orientativa). Para manchas difíciles, aplicar un poco directamente sobre la tela antes de lavar sin dejar secar.",
        storage:
          "Mantener el envase cerrado en lugar fresco, seco y bajo techo.",
        precautions:
          "Mantener fuera del alcance de niños y mascotas. No ingerir. Evitar el contacto con los ojos; en caso de contacto, lavar con abundante agua. Seguir las instrucciones de cuidado de cada prenda. No mezclar con blanqueadores clorados.",
        aromas: ["Primavera"],
        presentations: [
          {
            label: "2.000 mL",
            container: "HDPE azul con asa lateral",
            closure: "Tapa vaso dosificador",
            segment: "Hogar promedio y retail",
          },
          {
            label: "3.800 mL (Galón)",
            container: "HDPE azul con asa lateral",
            closure: "Tapa vaso dosificador",
            segment: "Familia y autoservicio",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE azul cuadrada",
            closure: "Tapa rosca + sello",
            segment: "Lavanderías, hoteles y B2B",
          },
        ],
      },
      {
        id: "detergente-industrial-liquido",
        name: "Detergente Industrial Líquido",
        description:
          "Limpieza profunda y alto rendimiento para pisos, talleres, bodegas, cocinas industriales y superficies lavables. Disponible en 2 L, 3,8 L y 20 L.",
        formats: "2.000 mL · 3.800 mL · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Detergente Industrial Líquido de INTERA (presentaciones de 2.000 mL, 3.800 mL y 20 L, y solicitar ficha técnica / FDS).",
        image: "/assets/aistudio/image_8b0e7f04.png",
        imageAlt:
          "Presentaciones de Detergente Industrial Líquido: 2.000 mL, 3.800 mL galón y pimpina HDPE de 20 L",
        imageCaption:
          "Referencia visual: 2.000 mL, 3.800 mL (galón) y 20 L (pimpina institucional). Solicite ficha técnica y FDS/SDS vigente para compras B2B.",
        tagline: "Limpieza profunda y uso institucional · Diluible",
        fullDescription:
          "Formulado para trabajo pesado y uso institucional, remueve grasa, aceite y suciedad adherida con excelente rendimiento por dilución. Ideal para empresas de aseo, mantenimiento, hoteles, restaurantes, talleres y comercio en general. Documentación B2B: solicite ficha técnica y FDS/SDS vigente para compras institucionales.",
        usageMode:
          "Diluir según el nivel de suciedad (guía orientativa): limpieza general 1:20 a 1:40 (25–50 mL/L); grasa media 1:10 (100 mL/L); grasa pesada 1:3 a 1:5. Cepillar y enjuagar con abundante agua.",
        storage:
          "Mantener el envase cerrado en área ventilada, fresca y bajo techo, lejos de alimentos.",
        precautions:
          "Usar guantes y gafas de protección al manipular el concentrado. Mantener fuera del alcance de niños y mascotas. No ingerir. No mezclar con blanqueadores clorados ni ácidos.",
        presentations: [
          {
            label: "2.000 mL",
            container: "PET acanalado transparente",
            closure: "Tapa rosca blanca",
            segment: "Comercio y taller pequeño",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa PET acanalada",
            closure: "Tapa rosca + asa azul",
            segment: "Ferreterías y negocios",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE natural",
            closure: "Tapa rosca + sello",
            segment: "Industrias, hoteles y B2B",
          },
        ],
      },
      {
        id: "detergente-azul-clasico-multiusos",
        name: "Detergente Líquido Azul Clásico Multiusos",
        description:
          "Potencia clásica de limpieza azul para ropa de trabajo, lavado manual, pisos, baños y superficies lavables. Disponible en 2 L, 3,8 L y 20 L.",
        formats: "2.000 mL · 3.800 mL · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Detergente Líquido Azul Clásico Multiusos de INTERA (presentaciones de 2.000 mL, 3.800 mL y 20 L).",
        image: "/assets/aistudio/image_16d8476c.png",
        imageAlt:
          "Presentaciones de Detergente Líquido Azul Clásico Multiusos: 2.000 mL con asa, 3.800 mL galón y pimpina HDPE de 20 L",
        imageCaption:
          "Referencia visual: 2.000 mL (asa integrada), 3.800 mL (galón) y 20 L (pimpina institucional). Nombre y etiqueta definitiva sujetos a validación comercial.",
        tagline: "Aseo multiusos y ropa de trabajo · Potencia azul",
        fullDescription:
          "Detergente líquido azul de alto rendimiento diseñado para remover suciedad difícil y grasa en múltiples tareas del hogar y la empresa. Espuma efectiva, fácil enjuague y aroma fresco tradicional para uso diario. Ideal para ropa muy sucia y de trabajo, pisos, patios, baños, cocinas y limpieza general.",
        usageMode:
          "Ropa muy sucia / lavado manual: aplicar de 60 a 100 mL por tanda o una pequeña cantidad directamente en cuellos y puños antes de refregar. Pisos y superficies: diluir de 40 a 60 mL por balde de agua (4–5 L), restregar y enjuagar.",
        storage:
          "Mantener el envase bien cerrado en lugar fresco, seco y protegido de la luz solar directa.",
        precautions:
          "Mantener fuera del alcance de niños y mascotas. No ingerir. Evitar el contacto con los ojos; lavar con abundante agua si ocurre. Usar guantes en pieles sensibles o uso prolongado. No mezclar con blanqueadores clorados.",
        presentations: [
          {
            label: "2.000 mL",
            container: "PET transparente con asa",
            closure: "Tapa rosca blanca",
            segment: "Hogar y tienda de barrio",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa PET acanalada",
            closure: "Tapa rosca + asa blanca",
            segment: "Mayorista y hogar familiar",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE natural",
            closure: "Tapa rosca + sello",
            segment: "Lavaderos, aseo y B2B",
          },
        ],
      },
      {
        id: "ambientador-liquido-pisos",
        name: "Ambientador Líquido para Pisos",
        description:
          "Aroma fresco y duradero para pisos y superficies lavables, de secado rápido y sin residuos pegajosos. Disponible desde 500 mL hasta 20 L.",
        formats: "500 mL · 1.000 mL · 2.000 mL · 3.800 mL · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Ambientador Líquido para Pisos de INTERA (precios y aromas disponibles por presentación).",
        image: "/assets/aistudio/image_c5c47635.png",
        imageAlt:
          "Presentaciones de Ambientador Líquido para Pisos: 500 mL, 1.000 mL, 2.000 mL con asa, 3.800 mL galón y pimpina HDPE azul de 20 L",
        imageCaption:
          "Referencia visual: 500 mL, 1.000 mL, 2.000 mL (con asa), 3.800 mL (galón) y 20 L (pimpina institucional).",
        tagline: "Limpiador aromático para pisos · Secado rápido",
        fullDescription:
          "Ideal para la limpieza y aromatización diaria de hogares, oficinas, hoteles, colegios y comercios. Deja un ambiente agradable después de cada trapeada en pisos de cerámica, porcelanato, baldosa, vinilo y mármol sellado.",
        usageMode:
          "Limpieza y aromatización diaria: diluir de 50 a 100 mL en medio balde de agua (4–5 L), trapear normalmente y dejar secar sin necesidad de enjuague. Para mayor intensidad aromática en baños o rincones, aplicar directamente con paño húmedo o atomizador.",
        storage:
          "Mantener el envase cerrado en lugar fresco, seco y protegido de la luz solar directa.",
        precautions:
          "Mantener fuera del alcance de niños y mascotas. No ingerir. Evitar el contacto con los ojos; lavar con abundante agua si ocurre. No mezclar con blanqueadores clorados u otros químicos.",
        aromas: ["Bebé", "Lavanda", "Brisa / Floral"],
        aromasNote: "Aromas de referencia sujetos a disponibilidad de stock activo.",
        presentations: [
          {
            label: "500 mL",
            container: "PET acanalado cristal",
            closure: "Tapa rosca blanca",
            segment: "Hogar pequeño y prueba",
          },
          {
            label: "1.000 mL",
            container: "PET acanalado cristal",
            closure: "Tapa rosca blanca",
            segment: "Hogar y oficinas",
          },
          {
            label: "2.000 mL",
            container: "PET transparente con asa",
            closure: "Tapa rosca blanca",
            segment: "Repuesto hogar y comercio",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa PET acanalada",
            closure: "Tapa rosca + asa",
            segment: "Mayorista y hogar familiar",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE azul",
            closure: "Tapa rosca + sello",
            segment: "Hoteles, colegios y B2B",
          },
        ],
      },
      {
        id: "despercudidor-para-pisos",
        name: "Despercudidor para Pisos",
        description:
          "Limpieza profunda para remover manchas difíciles, grasa y suciedad percudida en pisos y juntas. Disponible desde 500 mL hasta 20 L.",
        formats: "500 mL · 1.000 mL · 2.000 mL · 3.800 mL · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Despercudidor para Pisos de INTERA (presentaciones de 500 mL a 20 L y ficha de seguridad / FDS).",
        image: "/assets/aistudio/image_ca8dd68d.png",
        imageAlt:
          "Presentaciones de Despercudidor para Pisos verde esmeralda: 500 mL, 1.000 mL, 2.000 mL con asa, 3.800 mL galón y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 500 mL, 1.000 mL, 2.000 mL (con asa), 3.800 mL (galón) y 20 L (pimpina institucional). NO mezclar con cloro/blanqueador.",
        tagline: "Limpieza profunda para pisos y juntas · Diluible",
        fullDescription:
          "Formulado para recuperar el aspecto limpio de pisos de cerámica, baldosa, patios, baños y juntas oscuras en hogares, comercios, obras e instituciones. Ideal para limpiezas periódicas profundas y mantenimiento exigente. Confirmar compatibilidad antes de aplicar en mármol, granito natural o acero inoxidable.",
        usageMode:
          "Percudido normal: diluir de 1:5 a 1:10 en agua (100–200 mL/L). Manchas difíciles o juntas: aplicar directo sobre la zona húmeda, dejar actuar de 3 a 5 minutos (sin dejar secar), restregar con cepillo de cerdas duras y enjuagar con abundante agua. Probar primero en una zona poco visible.",
        storage:
          "Mantener el envase cerrado en lugar fresco, ventilado y lejos de alimentos y productos clorados.",
        precautions:
          "Usar guantes de caucho y gafas de protección. NUNCA mezclar con cloro/blanqueador. Mantener fuera del alcance de niños y mascotas. No ingerir. Probar primero en una zona poco visible; confirmar en etiqueta si es apto para mármol, granito o acero inoxidable.",
        presentations: [
          {
            label: "500 mL",
            container: "PET transparente",
            closure: "Tapa rosca con precinto",
            segment: "Hogar y baños pequeños",
          },
          {
            label: "1.000 mL",
            container: "PET acanalado",
            closure: "Tapa rosca con precinto",
            segment: "Hogar y comercios",
          },
          {
            label: "2.000 mL",
            container: "PET transparente con asa",
            closure: "Tapa rosca blanca",
            segment: "Repuesto y remodelación",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa PET acanalada",
            closure: "Tapa rosca + asa",
            segment: "Constructoras y hogar",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE natural",
            closure: "Tapa rosca + sello",
            segment: "Aseo pesado, obras y B2B",
          },
        ],
      },
      {
        id: "desengrasante-para-cocina",
        name: "Desengrasante para Cocina",
        description:
          "Poderosa acción contra grasa quemada y cochambre en estufas, campanas, hornos y azulejos. Disponible desde 500 mL con atomizador hasta 20 L.",
        formats: "500 mL (atomizador) · 2.000 mL · 3.800 mL (Galón) · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Desengrasante para Cocina de INTERA (presentaciones: 500 mL con atomizador, 2.000 mL, 3.800 mL y 20 L).",
        image: "/assets/aistudio/image_f09ae21f.png",
        imageAlt:
          "Presentaciones de Desengrasante para Cocina naranja: 500 mL con pistola atomizadora, 2.000 mL con asa, 3.800 mL galón y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 500 mL (pistola atomizadora), 2.000 mL (con asa), 3.800 mL (galón) y 20 L (pimpina institucional).",
        tagline: "Limpiador desengrasante para estufas, campanas y hornos",
        fullDescription:
          "Formulado para la limpieza profunda de cocinas domésticas, restaurantes y casinos. Disuelve grasa vegetal, animal y residuos pegados sin necesidad de restregar en exceso, dejando las superficies listas para enjuague rápido.",
        usageMode:
          "Aplicar directamente sobre la superficie fría o tibia (no caliente), dejar actuar de 2 a 5 minutos sobre la grasa, retirar con esponja o paño y enjuagar con abundante agua potable. En grasa ligera o pisos de cocina, diluir de 1:5 a 1:10 en agua (guía orientativa).",
        storage:
          "Mantener el envase cerrado en lugar fresco, ventilado y lejos de alimentos y niños.",
        precautions:
          "Usar guantes y evitar inhalar la niebla al atomizar. No usar en aluminio crudo, madera pintada ni antiadherentes; probar siempre en una zona poco visible. Mantener fuera del alcance de niños y mascotas. No mezclar con cloro/blanqueadores ni ácidos.",
        presentations: [
          {
            label: "500 mL (atomizador)",
            container: "PET ergonómico transparente",
            closure: "Pistola atomizadora / foamer",
            segment: "Hogar y uso directo",
          },
          {
            label: "2.000 mL",
            container: "PET transparente con asa",
            closure: "Tapa rosca blanca",
            segment: "Repuesto hogar y cafetería",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa PET acanalada",
            closure: "Tapa rosca + asa",
            segment: "Restaurantes y mayorista",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE natural",
            closure: "Tapa rosca + sello",
            segment: "Hoteles, casinos y B2B",
          },
        ],
      },
      {
        id: "limpiavidrios-cristales-espejos",
        name: "Limpiavidrios (Cristales y Espejos)",
        description:
          "Brillo cristalino y secado rápido sin vetas para vidrios, espejos, vitrinas y ventanales. Disponible en 500 mL con pistola, galón de 3,8 L y 20 L.",
        formats: "500 mL (con pistola) · 3.800 mL (Galón) · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Limpiavidrios (Cristales y Espejos) de INTERA (presentaciones: 500 mL con pistola, 3.800 mL y 20 L).",
        image: "/assets/aistudio/image_4e72d743.png",
        imageAlt:
          "Presentaciones de Limpiavidrios azul cielo: 500 mL con pistola atomizadora, 3.800 mL galón y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 500 mL (con pistola atomizadora), 3.800 mL (galón de recarga) y 20 L (pimpina institucional).",
        tagline: "Brillo cristalino y secado rápido sin vetas",
        fullDescription:
          "Limpiador líquido formulado para remover huellas, polvo y grasa leve en superficies de cristal, dejando transparencia total y acabado limpio sin residuos. Ideal para hogares, oficinas, hoteles, vitrinas comerciales y centros de estética automotriz.",
        usageMode:
          "Girar la boquilla en posición spray, aplicar a unos 20–25 cm sobre la superficie (no bajo sol directo caliente) y secar de inmediato con paño de microfibra limpio y seco o papel absorbente sin pelusa. Uso directo sin dilución.",
        storage:
          "Mantener el envase cerrado en lugar fresco, ventilado y lejos de fuentes de calor o chispas.",
        precautions:
          "Mantener fuera del alcance de niños y mascotas. No ingerir. Evitar el contacto con los ojos y la inhalación directa del rocío. En pantallas electrónicas, aplicar al paño y nunca directamente sobre el equipo.",
        presentations: [
          {
            label: "500 mL (con pistola)",
            container: "PET ergonómico transparente",
            closure: "Pistola atomizadora fina",
            segment: "Hogar, autos y oficinas",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa PET acanalada",
            closure: "Tapa rosca + asa",
            segment: "Recarga hogar y locales",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE natural",
            closure: "Tapa rosca + sello",
            segment: "Hoteles, edificios y B2B",
          },
        ],
      },
      {
        id: "suavizante-de-ropa",
        name: "Suavizante de Ropa",
        description:
          "Prendas más suaves, menos estática, planchado fácil y aroma fresco duradero. Disponible en 1 L, 2 L, 3,8 L (galón) y 20 L.",
        formats: "1.000 mL · 2.000 mL · 3.800 mL (Galón) · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Suavizante de Ropa de INTERA (presentaciones: 1.000 mL, 2.000 mL, 3.800 mL y 20 L).",
        image: "/assets/aistudio/image_5f3c9949.png",
        imageAlt:
          "Presentaciones de Suavizante de Ropa en envase azul oscuro: 1.000 mL, 2.000 mL, 3.800 mL galón y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 1.000 mL, 2.000 mL (tapa dosificadora), 3.800 mL (galón) y 20 L (pimpina institucional).",
        tagline: "Suavidad y aroma duradero para prendas y lencería",
        fullDescription:
          "Acondicionador textil líquido ideal para ropa, toallas y lencería en lavadora o lavado manual. Ayuda a proteger la textura de las fibras dejando una agradable fragancia fresca después de cada lavada.",
        usageMode:
          "Agregar de 45 a 60 mL en el último enjuague o en el compartimento exclusivo para suavizante (70–90 mL en cargas grandes o toallas, guía orientativa). No verter directamente sobre la ropa seca para evitar manchas.",
        storage:
          "Mantener el envase cerrado en lugar fresco, bajo techo y sin congelación.",
        precautions:
          "Mantener fuera del alcance de niños y mascotas. No ingerir. Evitar contacto con los ojos; lavar con abundante agua si ocurre. No mezclar con detergentes ni blanqueadores clorados.",
        presentations: [
          {
            label: "1.000 mL",
            container: "HDPE azul oscuro con asa",
            closure: "Tapa vaso dosificador",
            segment: "Hogar pequeño y retail",
          },
          {
            label: "2.000 mL",
            container: "HDPE azul oscuro con asa",
            closure: "Tapa vaso dosificador",
            segment: "Hogar promedio",
          },
          {
            label: "3.800 mL (Galón)",
            container: "HDPE azul oscuro con asa",
            closure: "Tapa vaso dosificador",
            segment: "Familia y autoservicio",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE azul oscuro",
            closure: "Tapa rosca + sello",
            segment: "Hoteles, lavanderías y B2B",
          },
        ],
      },
      {
        id: "varsol-ecologico-multiusos",
        name: "Varsol Ecológico Multiusos",
        description:
          "Limpieza y desengrase multiusos de bajo olor para pisos, baños, cocinas, manchas difíciles y mantenimiento general. Disponible desde 150 mL hasta 20 L.",
        formats:
          "150 mL · 400 mL · 500 mL · 810 mL · 1.000 mL · 2.000 mL · 3.800 mL (Galón) · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Varsol Ecológico Multiusos de INTERA (presentaciones de 150 mL a 20 L).",
        image: "/assets/aistudio/image_07c4b367.png",
        imageAlt:
          "Línea completa de Varsol Ecológico Multiusos: envases de 150 mL, 400 mL, 500 mL, 810 mL, 1.000 mL, 2.000 mL con asa, 3.800 mL galón y pimpina verde lima de 20 L",
        imageCaption:
          "Referencia visual: 150 mL, 400 mL, 500 mL, 810 mL, 1.000 mL, 2.000 mL (con asa), 3.800 mL (galón) y 20 L (pimpina institucional).",
        tagline: "Emulsión limpiadora y desengrasante multiusos de bajo olor",
        fullDescription:
          "Emulsión limpiadora multiusos diseñada para remover grasa, cera y suciedad adherida en superficies lavables del hogar, comercios, talleres e instituciones, ofreciendo alto rendimiento en dilución y fácil manejo.",
        usageMode:
          "Limpieza diaria de pisos y baños: diluir de 50 a 100 mL por balde de agua (4–5 L). Grasa pesada, manchas puntuales o cera: aplicar directo con paño o cepillo, dejar actuar de 1 a 3 minutos, frotar y enjuagar con agua (guía orientativa).",
        storage:
          "Mantener el envase bien cerrado en lugar fresco, ventilado y protegido de la luz solar directa.",
        precautions:
          "Mantener fuera del alcance de niños y mascotas. No ingerir. Usar guantes en uso prolongado o tareas pesadas. Evitar contacto con ojos y piel. No mezclar con blanqueadores clorados ni ácidos.",
        presentations: [
          {
            label: "150 mL",
            container: "PET pequeño cilíndrico",
            closure: "Tapa rosca blanca",
            segment: "Tienda de barrio e impulso",
          },
          {
            label: "400 mL",
            container: "PET transparente",
            closure: "Tapa rosca blanca",
            segment: "Hogar económico",
          },
          {
            label: "500 mL",
            container: "PET transparente",
            closure: "Tapa rosca verde",
            segment: "Autoservicio y uso rápido",
          },
          {
            label: "810 mL",
            container: "PET entallado",
            closure: "Tapa rosca verde",
            segment: "Formato clásico de plaza",
          },
          {
            label: "1.000 mL",
            container: "PET alto cilíndrico",
            closure: "Tapa rosca verde",
            segment: "Hogar y ferreterías",
          },
          {
            label: "2.000 mL",
            container: "PET transparente con asa",
            closure: "Tapa rosca blanca",
            segment: "Repuesto doméstico",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa PET acanalada",
            closure: "Tapa rosca + asa",
            segment: "Mayorista y cuadrillas",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE verde lima",
            closure: "Tapa rosca + sello",
            segment: "Industria, talleres y B2B",
          },
        ],
      },
      {
        id: "cera-liquida-roja-pisos",
        name: "Cera Líquida Roja para Pisos",
        description:
          "Realza el tono rojo natural y protege pisos de baldosa roja, terracota, tableta y cemento afinado. Disponible desde 500 mL hasta 20 L.",
        formats: "500 mL · 1.000 mL · 2.000 mL · 3.800 mL (Galón) · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Cera Líquida Roja para Pisos de INTERA (presentaciones: 500 mL, 1.000 mL, 2.000 mL, 3.800 mL y 20 L).",
        image: "/assets/aistudio/image_af126f40.png",
        imageAlt:
          "Presentaciones de Cera Roja para Pisos: 500 mL con tapa chupo, 1.000 mL, 2.000 mL con asa, 3.800 mL galón y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 500 mL (chupo), 1.000 mL, 2.000 mL (con asa), 3.800 mL (galón) y 20 L (pimpina institucional). Arte provisional en revisión (líquida vs. crema).",
        tagline: "Emulsión protectora pigmentada · Brillo, color y protección",
        fullDescription:
          "Emulsión protectora pigmentada diseñada para limpiar, proteger y revitalizar el color y el brillo de pisos rojos, tableta, terracota y cemento afinado sellado. Ideal para mantenimiento rutinario en hogares, conjuntos residenciales, comercios y servicios profesionales de aseo.",
        usageMode:
          "Barrer y limpiar previamente el piso y dejar secar. Agitar bien el envase antes de usar. Aplicar una capa fina y uniforme con trapero limpio o aplicador y dejar secar completamente antes de pisar. Si se desea mayor lustre, pulir tras el secado.",
        storage:
          "Conservar bien cerrado entre 10 °C y 30 °C, protegido de la luz solar directa y heladas.",
        precautions:
          "No aplicar sobre porcelanato pulido claro, mármol blanco, madera laminada sin sellar ni juntas blancas sensibles a pigmentación. Evitar transitar mientras esté húmedo (riesgo de deslizamiento). No mezclar con blanqueadores, ácidos ni detergentes fuertes. Mantener fuera del alcance de niños y evitar contacto ocular.",
        presentations: [
          {
            label: "500 mL",
            container: "PET transparente",
            closure: "Tapa chupo blanca",
            segment: "Tienda de barrio y prueba",
          },
          {
            label: "1.000 mL",
            container: "PET transparente estriada",
            closure: "Tapa rosca",
            segment: "Supermercado y hogar",
          },
          {
            label: "2.000 mL",
            container: "PET transparente con asa",
            closure: "Tapa rosca",
            segment: "Hogar grande y reposición",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa PET transparente con manija",
            closure: "Tapa rosca",
            segment: "Ahorro hogar y comercio",
          },
          {
            label: "20 L",
            container: "Pimpina cuadrada HDPE natural",
            closure: "Tapa rosca + precinto",
            segment: "Institucional, aseo y B2B",
          },
        ],
      },
      {
        id: "cera-liquida-neutra-multipisos",
        name: "Cera Líquida Neutra Multipisos",
        description:
          "Emulsión líquida sin pigmento que protege y realza el brillo natural sin manchar juntas claras. Disponible desde 500 mL hasta 20 L.",
        formats: "500 mL · 1.000 mL · 2.000 mL · 3.800 mL (Galón) · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Cera Líquida Neutra Multipisos de INTERA (presentaciones: 500 mL, 1.000 mL, 2.000 mL, 3.800 mL y 20 L).",
        image: "/assets/aistudio/image_4a176fa6.png",
        imageAlt:
          "Presentaciones de Cera Líquida Neutra Multipisos: 500 mL, 1.000 mL, 2.000 mL con asa, 3.800 mL galón y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 500 mL, 1.000 mL, 2.000 mL (con asa), 3.800 mL (galón) y 20 L (pimpina institucional).",
        tagline: "Brillo y protección sin color para múltiples pisos",
        fullDescription:
          "Emulsión líquida sin pigmento formulada para proteger y realzar el brillo natural de múltiples tipos de piso (baldosa, cerámica no esmaltada, vinilo, cemento afinado y madera/parquet sellados) sin alterar su color ni manchar juntas claras. Ideal para mantenimiento diario en hogares, oficinas, comercios y servicios de aseo profesional.",
        usageMode:
          "Barrer y limpiar previamente el piso y dejar secar. Agitar suavemente el envase sin generar espuma excesiva. Aplicar una capa fina y uniforme con trapero limpio o mopa y dejar secar completamente antes de transitar.",
        storage:
          "Conservar bien cerrado entre 10 °C y 30 °C, protegido de la luz solar directa y de heladas (la congelación afecta la emulsión).",
        precautions:
          "Evitar pisar mientras esté húmedo. No aplicar sobre madera sin sellar ni porcelanato pulido de alto brillo. Validar compatibilidad en madera/parquet antes de usar. No mezclar con blanqueadores ni ácidos. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 mL",
            container: "PET transparente",
            closure: "Tapa rosca blanca",
            segment: "Tienda de barrio y prueba",
          },
          {
            label: "1.000 mL",
            container: "PET transparente estriada",
            closure: "Tapa rosca",
            segment: "Supermercado y hogar",
          },
          {
            label: "2.000 mL",
            container: "PET transparente con asa",
            closure: "Tapa rosca",
            segment: "Hogar grande y reposición",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa PET transparente con manija",
            closure: "Tapa rosca",
            segment: "Ahorro hogar y comercio",
          },
          {
            label: "20 L",
            container: "Pimpina cuadrada HDPE natural",
            closure: "Tapa rosca + precinto",
            segment: "Institucional, aseo y B2B",
          },
        ],
      },
    ],
  },
  {
    id: "solar-automotriz",
    index: "02",
    category: "Mantenimiento Técnico",
    title: "Línea Automotriz",
    description:
      "Shampoo de espuma activa, desengrasante multiuso, APC para interiores y abrillantador de llantas para lavaderos, talleres, flotas y detailing profesional.",
    applications: "Lavaderos · Talleres · Motores · Interiores · Detailing",
    formats: "500 mL · 1 L · 3.8 L · 20 L",
    image: "/assets/aistudio/image_bfa3f9a0.png",
    imageAlt:
      "Portafolio completo de la Línea Automotriz en envases HDPE negros: Shampoo para Carros, Desengrasante Automotriz, Limpiador Multiusos (APC) y Abrillantador de Llantas",
    whatsappMessage:
      "Hola, quiero consultar la Línea Automotriz de INTERA (rendimiento y tarifas por volumen).",
    references: [
      {
        id: "shampoo-para-carros",
        name: "Shampoo para Carros (Espuma Activa)",
        description:
          "Shampoo automotriz concentrado de espuma activa para remover suciedad vial, polvo y grasa ligera sin agredir la pintura ni acabados exteriores. Disponible desde 500 mL hasta 20 L.",
        formats: "500 mL · 1.000 mL · 3.800 mL (Galón) · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Shampoo para Carros (Espuma Activa) de INTERA (presentaciones: 500 mL, 1.000 mL, 3.800 mL y 20 L).",
        image: "/assets/aistudio/image_f71b2e40.png",
        imageAlt:
          "Presentaciones de Shampoo para Carros en envase HDPE negro: 500 mL, 1.000 mL, 3.800 mL galón y pimpina de 20 L",
        imageCaption:
          "Referencia visual: envases HDPE negro opaco de 500 mL, 1.000 mL, 3.800 mL (galón) y 20 L (pimpina institucional).",
        tagline: "Espuma activa y limpieza segura para carrocería",
        fullDescription:
          "Shampoo automotriz concentrado de espuma activa diseñado para remover suciedad vial, polvo y grasa ligera sin agredir la pintura, el barniz ni los acabados exteriores. Apto para carrocería pintada, motos, vidrios, plásticos exteriores, cromados y rines en lavado manual o centros de detailing.",
        usageMode:
          "Trabajar siempre a la sombra y con la superficie fría. Pre-enjuagar para retirar tierra gruesa, diluir según indicación del fabricante en balde o cañón de espuma, lavar de arriba hacia abajo con esponja o guante de microfibra, enjuagar con abundante agua limpia antes de que seque y secar con paño limpio.",
        storage:
          "Mantener bien cerrado en lugar fresco (10 °C – 30 °C), protegido del calor.",
        precautions:
          "Mantener fuera del alcance de niños. Evitar contacto con ojos y no ingerir. Confirmar compatibilidad en acabados mate con prueba previa.",
        presentations: [
          {
            label: "500 mL",
            container: "Cilíndrica HDPE negro",
            closure: "Tapa rosca blanca",
            segment: "Entusiasta y kit detailing",
          },
          {
            label: "1.000 mL",
            container: "Cilíndrica HDPE negro",
            closure: "Tapa rosca blanca",
            segment: "Hogar, moto y carro",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa HDPE negro con asa",
            closure: "Tapa rosca",
            segment: "Flotas pequeñas y ahorro",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE negro",
            closure: "Tapa negra + precinto",
            segment: "Lavaderos B2B y detailing",
          },
        ],
      },
      {
        id: "desengrasante-automotriz-multiuso",
        name: "Desengrasante Automotriz Multiuso",
        description:
          "Rápida acción sobre grasa pesada, aceite quemado y barro adherido en motores fríos, chasis, rines pintados o de acero y maquinaria. Disponible desde 500 mL hasta 20 L.",
        formats: "500 mL (atomizador) · 1.000 mL · 3.800 mL (Galón) · 20 L",
        whatsappMessage:
          "Hola, quiero cotizar Desengrasante Automotriz Multiuso de INTERA (presentaciones: 500 mL, 1.000 mL, 3.800 mL y 20 L).",
        image: "/assets/aistudio/image_c3e49ed1.png",
        imageAlt:
          "Presentaciones de Desengrasante Automotriz Multiuso en envase HDPE negro: 500 mL con atomizador, 1.000 mL, 3.800 mL galón y pimpina de 20 L",
        imageCaption:
          "Referencia visual: envases HDPE negro opaco de 500 mL, 1.000 mL, 3.800 mL (galón) y 20 L (pimpina institucional).",
        tagline: "Alto poder para motores, chasis, rines y maquinaria",
        fullDescription:
          "Desengrasante alcalino concentrado diseñado para remover grasa pesada, aceite quemado, barro y suciedad adherida en motores, chasis, rines y maquinaria. Ideal para talleres mecánicos, lavaderos profesionales, flotas y mantenimiento automotriz exigente.",
        usageMode:
          "Aplicar siempre con la superficie fría y a la sombra, protegiendo alternador, caja de fusibles y conexiones eléctricas. Dejar actuar de 2 a 5 minutos sin dejar secar, agitar con brocha si hay grasa incrustada y enjuagar con abundante agua.",
        storage:
          "Mantener el envase original hermético en lugar fresco y ventilado, lejos de alimentos, ácidos y oxidantes.",
        precautions:
          "Usar guantes de nitrilo y gafas de seguridad. Evitar niebla fina al aplicar. No aplicar ni dejar secar sobre aluminio crudo, superficies calientes ni pintura delicada. No mezclar con ácidos ni cloro/blanqueador. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 mL (atomizador)",
            container: "Cilíndrica HDPE negro",
            closure: "Atomizador (recomendado espumador)",
            segment: "Retail y uso puntual",
          },
          {
            label: "1.000 mL",
            container: "Cilíndrica HDPE negro",
            closure: "Tapa rosca blanca",
            segment: "Taller pequeño y moto",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa HDPE negro con asa",
            closure: "Tapa rosca",
            segment: "Lubricentro y ahorro",
          },
          {
            label: "20 L",
            container: "Pimpina HDPE negro",
            closure: "Tapa negra + precinto",
            segment: "Lavaderos y maquinaria B2B",
          },
        ],
      },
      {
        id: "apc-interiores",
        name: "Limpiador Multiusos para Interiores (APC)",
        description:
          "Limpia plásticos, tableros, vinilos, puertas y textiles ajustando la dilución, reemplazando tres productos en uno. Disponible en 500 mL, 1.000 mL y 3.800 mL.",
        formats: "500 mL (con gatillo) · 1.000 mL · 3.800 mL (Galón)",
        whatsappMessage:
          "Hola, quiero cotizar Limpiador Multiusos para Interiores (APC) de INTERA (presentaciones: 500 mL, 1.000 mL y 3.800 mL).",
        image: "/assets/aistudio/image_584b58b5.png",
        imageAlt:
          "Presentaciones de Limpiador Multiusos para Interiores (APC) en envase HDPE negro: 500 mL con gatillo negro, 1.000 mL y 3.800 mL galón",
        imageCaption:
          "Referencia visual: envases HDPE negro opaco de 500 mL (gatillo negro), 1.000 mL y 3.800 mL (galón).",
        tagline:
          "All Purpose Cleaner 3 en 1 · Plásticos, tableros, vinilos y tapicería",
        fullDescription:
          "Limpiador multipropósito de fórmula balanceada que reemplaza hasta tres productos en uno: limpia plásticos, tableros, vinilos, paneles de puerta y textiles ajustando la dilución. Ideal para mantener el interior del vehículo limpio, fresco y con acabado natural sin sensación grasosa.",
        usageMode:
          "Aspirar primero el polvo suelto. Aplicar la dilución adecuada sobre una microfibra o brocha suave (evitar rociar directo sobre pantallas o botones). Limpiar suavemente, retirar el exceso con microfibra húmeda limpia y secar con paño seco.",
        storage:
          "Mantener el envase bien cerrado en lugar fresco y ventilado, fuera del alcance de niños.",
        precautions:
          "No aplicar puro sobre cuero natural, alcántara ni superficies delicadas. No rociar directamente en pantallas táctiles, tableros de instrumentos o botones eléctricos. Trabajar a la sombra y con el interior frío; probar siempre en un área oculta. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 mL (con gatillo)",
            container: "Cilíndrica HDPE negro",
            closure: "Pistola gatillo negro",
            segment: "Usuario final y retail",
          },
          {
            label: "1.000 mL",
            container: "Cilíndrica HDPE negro",
            closure: "Tapa rosca blanca",
            segment: "Entusiasta y autolavado",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa HDPE negro con asa",
            closure: "Tapa rosca blanca",
            segment: "Centros detailing y flotas",
          },
        ],
      },
      {
        id: "abrillantador-de-llantas",
        name: "Abrillantador de Llantas (Base Agua)",
        description:
          "Emulsión base agua con polímero de silicona para restaurar el color negro intenso y dar brillo húmedo uniforme a llantas de carro y camioneta. Disponible en 500 mL, 1.000 mL y 3.800 mL.",
        formats: "500 mL (con gatillo) · 1.000 mL · 3.800 mL (Galón)",
        whatsappMessage:
          "Hola, quiero cotizar Abrillantador de Llantas (Base Agua) de INTERA (presentaciones: 500 mL, 1.000 mL y 3.800 mL).",
        image: "/assets/aistudio/image_1d104344.png",
        imageAlt:
          "Presentaciones de Abrillantador de Llantas en envase HDPE negro: 500 mL con gatillo negro, 1.000 mL y 3.800 mL galón (con pimpina de 20 L solo referencial)",
        imageCaption:
          "Referencia visual: 500 mL (gatillo negro), 1.000 mL y 3.800 mL (galón). La pimpina de 20 L mostrada es solo referencial.",
        tagline: "Acabado brillante efecto húmedo para flancos y molduras",
        fullDescription:
          "Emulsión base agua diseñada para restaurar el color negro intenso, proteger contra el resecamiento y brindar brillo húmedo duradero en flancos (costados) exteriores de llantas de carro y camioneta y molduras plásticas negras. Ideal para acabado final en lavaderos profesionales y cuidado automotriz en casa.",
        usageMode:
          "Lavar y secar bien la llanta antes de aplicar. Agitar suavemente el envase, aplicar sobre una esponja aplicadora o paño y distribuir una capa fina y uniforme solo en el costado externo de la llanta. Retirar excesos y dejar secar antes de conducir.",
        storage:
          "Mantener hermético entre 10 °C y 30 °C, protegido de heladas y luz solar directa.",
        precautions:
          "NUNCA aplicar en la banda de rodadura (piso de la llanta), discos/pastillas de freno ni en llantas de moto o bicicleta (riesgo de deslizamiento). Limpiar de inmediato cualquier derrame en pisos. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 mL (con gatillo)",
            container: "Cilíndrica HDPE negro",
            closure: "Pistola gatillo negro",
            segment: "Usuario final y kit",
          },
          {
            label: "1.000 mL",
            container: "Cilíndrica HDPE negro",
            closure: "Tapa rosca blanca",
            segment: "Entusiasta y detallado",
          },
          {
            label: "3.800 mL (Galón)",
            container: "Garrafa HDPE negro con asa",
            closure: "Tapa rosca blanca",
            segment: "Lavaderos y flotas",
          },
        ],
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
    formats: "100 mL · 120 mL · 500 mL · 1 L · 3,8 L · 20 L · Lotes piloto",
    image: "/assets/aistudio/image_c3707be5.png",
    imageAlt:
      "Portafolio completo de la línea veterinaria MuFFY sobre mesón de grooming: shampoos, acondicionador, sérum, máscara, polvos, perfumes y spray desenredante",
    imageFit: "contain",
    whatsappMessage:
      "Hola, quiero consultar la línea de Veterinaria & Marca Blanca Express de INTERA (lotes mínimos y desarrollo).",
    references: [
      {
        id: "muffy-pet-shampoo-prima",
        name: "MuFFY · Pet Shampoo PRIMA",
        description:
          "Shampoo profesional concentrado formulado como primer paso del protocolo de grooming. Remueve impurezas, exceso de grasa y residuos acumulados para preparar el manto. Disponible en 500 mL, 3,8 L y 20 L.",
        formats: "500 mL (flip-top) · 3,8 L (Galón) · 20 L (Pimpina)",
        whatsappMessage:
          "Hola, quiero cotizar MuFFY · Pet Shampoo PRIMA de INTERA (presentaciones: 500 mL, 3,8 L y 20 L).",
        image: "/assets/aistudio/image_c25667ec.png",
        imageAlt:
          "Presentaciones de MuFFY Pet Shampoo PRIMA en envase HDPE blanco perla con tapas doradas: 500 mL flip-top, galón de 3,8 L y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 500 mL (flip-top dorado), 3,8 L (galón) y 20 L (pimpina B2B). Shampoo preparatorio / primer paso.",
        tagline:
          "Limpieza preparatoria / Primer paso · Uso profesional grooming",
        fullDescription:
          "Shampoo profesional concentrado formulado como primer paso del protocolo de grooming. Remueve eficazmente impurezas, exceso de grasa y residuos acumulados, preparando el manto para aprovechar mejor los pasos siguientes de la rutina MuFFY (LUVIA o VELVETA).",
        usageMode:
          "Diluir según el nivel de suciedad (dilución oficial por confirmar). Aplicar sobre el pelaje mojado, masajear hasta formar abundante espuma y enjuagar bien. Repetir si es necesario en mantos con exceso de grasa y continuar con la rutina MuFFY (LUVIA o VELVETA).",
        storage:
          "Mantener el envase cerrado en lugar fresco y seco, protegido de la luz solar directa.",
        precautions:
          "Uso externo veterinario. Evitar contacto con ojos y oídos. Enjuagar completamente. Preparar únicamente la mezcla diluida que se usará en el día. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 mL (flip-top)",
            container: "Cilíndrica HDPE blanco perla",
            closure: "Tapa flip-top dorada",
            segment: "Hogar y prueba salón",
          },
          {
            label: "3,8 L (Galón)",
            container: "Garrafa HDPE blanco perla",
            closure: "Tapa rosca dorada",
            segment: "Peluquería canina y SPA",
          },
          {
            label: "20 L (Pimpina)",
            container: "Pimpina HDPE blanco perla",
            closure: "Tapa rosca dorada + sello",
            segment: "Cadena y distribuidor B2B",
          },
        ],
      },
      {
        id: "muffy-pet-shampoo-luvia",
        name: "MuFFY · Pet Shampoo LUVIA",
        description:
          "Shampoo profesional concentrado (dilución 1:10) con aceite de avellana y amodimeticona antiestática para un manto suave, brillante y fácil de manejar. Disponible en 500 mL, 3,8 L y 20 L.",
        formats: "500 mL (rinde 5,5 L) · 3,8 L (rinde 41,8 L) · 20 L (rinde 220 L)",
        whatsappMessage:
          "Hola, quiero cotizar MuFFY · Pet Shampoo LUVIA de INTERA (presentaciones: 500 mL, 3,8 L y 20 L).",
        image: "/assets/aistudio/image_54801b5b.png",
        imageAlt:
          "Presentaciones de MuFFY Pet Shampoo LUVIA en envase HDPE blanco perla con tapas doradas: 500 mL flip-top, galón de 3,8 L y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 500 mL (flip-top dorado), 3,8 L (galón) y 20 L (pimpina B2B). Dilución concentrada 1:10.",
        tagline:
          "Shampoo hidratante concentrado (dilución 1:10) · Brillo y secado ágil",
        fullDescription:
          "Shampoo profesional concentrado (dilución 1:10) con aceite de avellana y sistema de siliconas antiestáticas que ayudan a dejar el manto suave, brillante y fácil de manejar, favoreciendo un secado más ágil en el salón o en casa. Rendimiento: 500 mL → 5,5 L, 3,8 L → 41,8 L y 20 L → 220 L de mezcla lista.",
        usageMode:
          "Diluir 1 parte de shampoo en 10 partes de agua mezclando circularmente. Aplicar con frasco diluidor, masajear hasta formar rica espuma y enjuagar totalmente con abundante agua. Preparar únicamente la mezcla diluida que se usará en el día.",
        storage:
          "Mantener el envase cerrado en lugar fresco y seco, protegido de la luz solar directa.",
        precautions:
          "Uso externo veterinario. Evitar contacto con ojos y oídos. Enjuagar completamente con abundante agua. Preparar únicamente la mezcla diluida que se usará en el día. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 mL (flip-top)",
            container: "Cilíndrica HDPE blanco perla",
            closure: "Tapa flip-top dorada",
            segment: "Hogar y reventa (rinde 5,5 L)",
          },
          {
            label: "3,8 L (Galón)",
            container: "Garrafa HDPE blanco perla",
            closure: "Tapa rosca dorada",
            segment: "Peluquería canina y SPA (rinde 41,8 L)",
          },
          {
            label: "20 L (Pimpina)",
            container: "Pimpina HDPE blanco perla",
            closure: "Tapa rosca dorada + sello",
            segment: "Cadena y distribuidor B2B (rinde 220 L)",
          },
        ],
      },
      {
        id: "muffy-pet-shampoo-onix",
        name: "MuFFY · Pet Shampoo ÓNIX",
        description:
          "Shampoo concentrado diseñado para intensificar el color negro y oscuro del pelaje, realzar su brillo natural y nutrir de raíz a punta. Disponible en 500 mL, 3,8 L y 20 L.",
        formats: "500 mL (flip-top) · 3,8 L (Galón) · 20 L (Pimpina)",
        whatsappMessage:
          "Hola, quiero cotizar MuFFY · Pet Shampoo ÓNIX de INTERA (presentaciones: 500 mL, 3,8 L y 20 L).",
        image: "/assets/aistudio/image_ff0713d6.png",
        imageAlt:
          "Presentaciones de MuFFY Pet Shampoo ÓNIX en envase HDPE blanco perla con tapas doradas: 500 mL flip-top, galón de 3,8 L y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 500 mL (flip-top dorado), 3,8 L (galón) y 20 L (pimpina B2B). Intensificador para mantos negros y oscuros.",
        tagline: "Intensificador y nutrición para mantos negros y oscuros",
        fullDescription:
          "Shampoo concentrado diseñado para intensificar el color negro y oscuro del pelaje, realzar su brillo natural y nutrir de raíz a punta. Incorpora pigmentos que, con el uso continuo, se adhieren gradualmente a la hebra capilar para lograr un tono negro más vibrante y uniforme, reduciendo reflejos opacos o cobrizos.",
        usageMode:
          "Usar guantes protectores. Aplicar sobre el pelaje oscuro húmedo (diluido según indicación), masajear uniformemente, dejar actuar de 3 a 5 minutos para favorecer la fijación progresiva del pigmento y enjuagar completamente hasta que el agua salga clara.",
        storage:
          "Mantener el envase cerrado en lugar fresco y seco, protegido de la luz solar directa. Agitar suavemente antes de usar.",
        precautions:
          "Uso externo veterinario. Usar guantes protectores. Evitar contacto con ojos, oídos y zonas blancas de mantos bicolores. Puede manchar toallas o superficies porosas; limpiar salpicaduras de inmediato. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 mL (flip-top)",
            container: "Cilíndrica HDPE blanco perla",
            closure: "Tapa flip-top dorada",
            segment: "Hogar y reventa pet shop",
          },
          {
            label: "3,8 L (Galón)",
            container: "Garrafa HDPE blanco perla",
            closure: "Tapa rosca dorada",
            segment: "Peluquería canina y SPA",
          },
          {
            label: "20 L (Pimpina)",
            container: "Pimpina HDPE blanco perla",
            closure: "Tapa rosca dorada + sello",
            segment: "Cadena y distribuidor B2B",
          },
        ],
      },
      {
        id: "muffy-pet-shampoo-aira",
        name: "MuFFY · Pet Shampoo AIRA",
        description:
          "Shampoo profesional concentrado formulado con polímeros de volumen que añaden cuerpo, estructura y plenitud sin apelmazar. Transforma el pelaje plano en un manto suave y lleno de vida. Disponible en 500 mL, 3,8 L y 20 L.",
        formats: "500 mL (flip-top) · 3,8 L (Galón) · 20 L (Pimpina)",
        whatsappMessage:
          "Hola, quiero cotizar MuFFY · Pet Shampoo AIRA de INTERA (presentaciones: 500 mL, 3,8 L y 20 L).",
        image: "/assets/aistudio/image_eedd7804.png",
        imageAlt:
          "Presentaciones de MuFFY Pet Shampoo AIRA en envase HDPE blanco perla con tapas doradas: 500 mL flip-top, galón de 3,8 L y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 500 mL (flip-top dorado), 3,8 L (galón) y 20 L (pimpina B2B). Shampoo voluminizador con polímeros.",
        tagline: "Volumen, cuerpo y densidad · Con polímeros sin apelmazar",
        fullDescription:
          "Shampoo profesional concentrado formulado con polímeros de volumen que añaden cuerpo, estructura y plenitud sin apelmazar. Transforma el pelaje plano en un manto suave como algodón, lleno de vida e ideal para cortes a tijera.",
        usageMode:
          "Diluir 1:4 para máximo volumen o 1:10 para mantenimiento (guía orientativa). Aplicar sobre el pelaje limpio y húmedo (ideal tras MuFFY PRIMA), masajear suavemente y enjuagar completamente. Secar con soplador o secador cepillando para potenciar el volumen.",
        storage:
          "Mantener el envase cerrado en lugar fresco y seco, protegido de la luz solar directa.",
        precautions:
          "Uso externo veterinario. Evitar contacto con ojos y oídos. Preparar únicamente la mezcla diluida que se usará en el día. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 mL (flip-top)",
            container: "Cilíndrica HDPE blanco perla",
            closure: "Tapa flip-top dorada",
            segment: "Hogar y reventa pet shop",
          },
          {
            label: "3,8 L (Galón)",
            container: "Garrafa HDPE blanco perla",
            closure: "Tapa rosca dorada",
            segment: "Peluquería canina y SPA",
          },
          {
            label: "20 L (Pimpina)",
            container: "Pimpina HDPE blanco perla",
            closure: "Tapa rosca dorada + sello",
            segment: "Cadena y distribuidor B2B",
          },
        ],
      },
      {
        id: "muffy-pet-shampoo-alba",
        name: "MuFFY · Pet Shampoo ALBA",
        description:
          "Shampoo profesional concentrado con pigmento matizador violeta (Acid Violet 43) para neutralizar tonos amarillentos, revivir el blanco y homogeneizar el gris. Disponible en 500 mL, 3,8 L y 20 L.",
        formats: "500 mL (flip-top) · 3,8 L (Galón) · 20 L (Pimpina)",
        whatsappMessage:
          "Hola, quiero cotizar MuFFY · Pet Shampoo ALBA de INTERA (presentaciones: 500 mL, 3,8 L y 20 L).",
        image: "/assets/aistudio/image_6b7295ae.png",
        imageAlt:
          "Presentaciones de MuFFY Pet Shampoo ALBA en envase HDPE blanco perla con tapas doradas: 500 mL flip-top, galón de 3,8 L y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 500 mL (flip-top dorado), 3,8 L (galón) y 20 L (pimpina B2B). Shampoo aclarante y neutralizador de tonos.",
        tagline:
          "Aclarante y neutralizador de tonos amarillentos (matizador violeta)",
        fullDescription:
          "Shampoo profesional concentrado formulado con pigmento matizador violeta (Acid Violet 43) para neutralizar tonos amarillentos, revivir el blanco y homogeneizar el gris. Enriquecido con extracto de regaliz y proteínas hidrolizadas de arroz y soya para aportar brillo, hidratación suave y control del frizz.",
        usageMode:
          "Diluir según la proporción oficial validada (por confirmar: 1:5 o 1:20) en agua limpia con movimientos circulares. Aplicar sobre el pelaje húmedo con frasco diluidor, masajear hasta generar espuma uniforme y enjuagar por completo. Preparar únicamente la mezcla diluida que se usará en el día.",
        storage:
          "Mantener el envase cerrado en lugar fresco y seco, protegido de la luz solar directa.",
        precautions:
          "Uso externo veterinario. Evitar contacto con ojos y oídos. Realizar prueba en mechón antes de usar en pelajes blancos muy porosos o recién desrizados. Se recomienda usar guantes en jornadas largas. Preparar solo la mezcla a usar en el día y mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 mL (flip-top)",
            container: "Cilíndrica HDPE blanco perla",
            closure: "Tapa flip-top dorada",
            segment: "Hogar y reventa pet shop",
          },
          {
            label: "3,8 L (Galón)",
            container: "Garrafa HDPE blanco perla",
            closure: "Tapa rosca dorada",
            segment: "Salón boutique y grooming",
          },
          {
            label: "20 L (Pimpina)",
            container: "Pimpina HDPE blanco perla",
            closure: "Tapa rosca dorada + sello",
            segment: "Grooming alto flujo y B2B",
          },
        ],
      },
      {
        id: "muffy-pet-acondicionador-velveta",
        name: "MuFFY · Pet Acondicionador VELVETA",
        description:
          "Acondicionador profesional concentrado (dilución 1:5) para perros y gatos. Brinda hidratación ligera, suavidad inmediata, control de frizz y fácil desenredo sin apelmazar. Disponible en 500 mL, 3,8 L y 20 L.",
        formats: "500 mL (flip-top) · 3,8 L (Galón) · 20 L (Pimpina)",
        whatsappMessage:
          "Hola, quiero cotizar MuFFY · Pet Acondicionador VELVETA de INTERA (presentaciones: 500 mL, 3,8 L y 20 L).",
        image: "/assets/aistudio/image_f5c36a89.png",
        imageAlt:
          "Presentaciones de MuFFY Pet Acondicionador VELVETA en envase HDPE blanco perla con tapas doradas: 500 mL flip-top, galón de 3,8 L y pimpina de 20 L",
        imageCaption:
          "Referencia visual: 500 mL (flip-top dorado), 3,8 L (galón) y 20 L (pimpina B2B). Dilución concentrada 1:5.",
        tagline: "Hidratación ligera y desenredo · Concentrado (dilución 1:5)",
        fullDescription:
          "Acondicionador profesional concentrado (dilución 1:5) formulado para brindar hidratación ligera, suavidad inmediata y fácil desenredo sin apelmazar el manto. Ayuda a reducir el frizz, devolver el tacto sedoso y facilitar el cepillado en perros y gatos (uso externo veterinario).",
        usageMode:
          "Después del shampoo o mascarilla, aplicar la dilución 1:5 (1 parte de producto + 5 partes de agua) sobre el pelo húmedo de manera uniforme. Masajear suavemente, dejar actuar unos minutos y enjuagar por completo con abundante agua. Preparar únicamente la mezcla a usar en el día y desechar sobrantes.",
        storage:
          "Mantener el envase cerrado en lugar fresco y seco, protegido de la luz solar directa.",
        precautions:
          "Uso externo veterinario en perros y gatos. Evitar contacto con ojos y oídos. Enjuagar completamente (especial cuidado en gatos). Preparar solo la mezcla a usar en el día. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 mL (flip-top)",
            container: "Cilíndrica HDPE blanco perla",
            closure: "Tapa flip-top dorada",
            segment: "Hogar y reventa pet shop",
          },
          {
            label: "3,8 L (Galón)",
            container: "Garrafa HDPE blanco perla",
            closure: "Tapa rosca dorada",
            segment: "Peluquería canina y SPA",
          },
          {
            label: "20 L (Pimpina)",
            container: "Pimpina HDPE blanco perla",
            closure: "Tapa rosca dorada + sello",
            segment: "Cadena y distribuidor B2B",
          },
        ],
      },
      {
        id: "muffy-care-hair-mask-repair",
        name: "MuFFY · Care Hair Mask REPAIR (Maracuyá)",
        description:
          "Tratamiento capilar intensivo de enjuague rápido (90 s) con manteca de karité, pantenol y notas de maracuyá. Sustituye al acondicionador tradicional para sellar cutículas y reducir el frizz sin apelmazar.",
        formats: "300 g (ref. catálogo) · 100 mL / 3.38 fl oz (ref. envase)",
        whatsappMessage:
          "Hola, quiero cotizar MuFFY · Care Hair Mask REPAIR (Maracuyá) de INTERA (presentación por confirmar: 300 g o 100 mL).",
        image: "/assets/aistudio/image_4a7551a2.png",
        imageAlt:
          "MuFFY Care Hair Mask REPAIR en frasco blanco perla con bomba dosificadora dorada y banda rosa malva (100 ml / 3.38 oz)",
        imageCaption:
          "Referencia visual: 100 mL / 3.38 fl oz (bomba dosificadora dorada). Ficha de referencia contempla también presentación de 300 g (por confirmar).",
        tagline: "Máscara rápida de 90 s · Hidratación, nutrición y brillo",
        fullDescription:
          "Tratamiento capilar intensivo de enjuague rápido (90 segundos) formulado con manteca de karité, pantenol y notas de maracuyá para reponer lípidos y nutrientes en pelajes resecos, opacos o dañados, sellar cutículas y devolver suavidad y brillo sin apelmazar. Sustituye al acondicionador tradicional y facilita el cepillado.",
        usageMode:
          "Tras enjuagar el shampoo, aplicar sobre el pelaje húmedo masajeando bien de raíz a puntas. Dejar actuar 90 segundos y enjuagar abundantemente con agua limpia.",
        storage:
          "Conservar el envase bien cerrado en lugar fresco y seco (< 30 °C), protegido de la luz solar directa.",
        precautions:
          "Uso externo veterinario. Evitar contacto directo con ojos y oídos. Enjuagar completamente hasta retirar residuos. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "300 g (por confirmar)",
            container: "Pote boca ancha o botella",
            closure: "Tapa rosca o bomba alto caudal",
            segment: "Grooming y hogar (rutina completa)",
          },
          {
            label: "100 mL / 3.38 fl oz (arte)",
            container: "Frasco blanco mate perlado",
            closure: "Bomba dosificadora dorada",
            segment: "Reventa boutique y kit de viaje",
          },
        ],
      },
      {
        id: "muffy-stripping-powder-grip",
        name: "MuFFY · Stripping Powder GRIP",
        description:
          "Polvo mineral seco para técnicas de handstripping y trimming en perros de pelo duro. Absorbe grasa y humedad en la raíz mejorando el agarre sin partir la fibra, facilita el modelado y realza zonas claras. Pote de 500 g / 17.64 oz.",
        formats: "500 g / 17.64 oz (pote boca ancha)",
        whatsappMessage:
          "Hola, quiero cotizar MuFFY · Stripping Powder GRIP de INTERA (presentación: 500 g / 17.64 oz).",
        image: "/assets/aistudio/image_cc57a81c.png",
        imageAlt:
          "MuFFY Stripping Powder GRIP en pote boca ancha blanco mate de 500 g / 17.64 oz con tapa rosca dorada estriada y banda gris pizarra",
        imageCaption:
          "Referencia visual: 500 g / 17.64 oz (pote boca ancha con tapa rosca dorada). Polvos de trimming para perros de pelo duro.",
        tagline: "Polvos de trimming y handstripping · Pelo duro (caninos)",
        fullDescription:
          "Polvo mineral seco diseñado especialmente para técnicas de handstripping y trimming en perros de pelo duro. Absorbe grasa y humedad en la raíz para mejorar el agarre sin partir la fibra, facilita el deslanado y modelado y ayuda a realzar zonas claras en exposición. Fórmula sin fragancia.",
        usageMode:
          "Aplicar una pequeña cantidad sobre el pelaje seco evitando la cara. Trabajar con dedos, piedra volcánica o stick de stripping hasta extraer el pelo muerto. Al finalizar, cepillar bien para retirar todo el exceso.",
        storage:
          "Conservar en su envase cerrado herméticamente, en lugar fresco y seco (< 30 °C), protegido de la humedad.",
        precautions:
          "Uso externo veterinario exclusivamente en caninos. Evitar el contacto con ojos, nariz, boca y mucosas, e impedir la inhalación directa de polvo. Aplicar en área ventilada. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 g / 17.64 oz",
            container: "Pote boca ancha blanco mate",
            closure: "Tapa rosca dorada estriada",
            segment: "Groomers de pelo duro, criaderos y show",
          },
        ],
      },
      {
        id: "muffy-pet-perfume-amora",
        name: "MuFFY · Pet Perfume AMORA",
        description:
          "Perfume para mascotas de pronto uso (sin enjuague) con aroma dulce, floral y envolvente (salida frutal dulce, corazón floral suave y fondo cremoso almizclado). Disponible en 120 mL, 500 mL y 1.000 mL.",
        formats: "120 mL (atomizador) · 500 mL (gatillo) · 1.000 mL (gatillo)",
        aromas: ["Floral Gourmand"],
        whatsappMessage:
          "Hola, quiero cotizar MuFFY · Pet Perfume AMORA de INTERA (presentaciones: 120 mL, 500 mL y 1.000 mL).",
        image: "/assets/aistudio/image_f244474a.png",
        imageAlt:
          "Presentaciones de MuFFY Pet Perfume AMORA en envases blanco mate con banda frambuesa-burdeos: 120 mL atomizador, 500 mL gatillo y 1.000 mL gatillo",
        imageCaption:
          "Referencia visual: 120 mL (atomizador spray), 500 mL (gatillo) y 1.000 mL (gatillo). Fragancia Floral Gourmand sin enjuague.",
        tagline: "Fragancia Floral Gourmand · Pronto uso sin enjuague",
        fullDescription:
          "Perfume para mascotas de pronto uso (sin enjuague) con fragancia de familia Floral Gourmand: salida dulce y frutal, corazón de matices florales suaves y fondo cálido, cremoso y almizclado. El toque final ideal para prolongar la frescura y el bienestar aromático del pelaje después del baño o cepillado.",
        usageMode:
          "Agitar suavemente antes de usar. Con el pelaje limpio y seco, pulverizar uniformemente a una distancia aproximada de 15 cm evitando el contacto con ojos, hocico, oídos y mucosas. No enjuagar.",
        storage:
          "Mantener el envase bien cerrado en lugar fresco y seco (< 30 °C), protegido de la luz solar directa.",
        precautions:
          "Uso externo veterinario. Evitar el contacto directo con ojos, hocico, oídos y mucosas. Mantener alejado de la luz solar directa y fuera del alcance de los niños.",
        presentations: [
          {
            label: "120 mL (atomizador)",
            container: "Botella blanco mate",
            closure: "Válvula atomizadora spray fina",
            segment: "Reventa hogar, bolso y kits",
          },
          {
            label: "500 mL (gatillo)",
            container: "Botella blanco mate",
            closure: "Gatillo pulverizador fino",
            segment: "Salones de grooming (mesón)",
          },
          {
            label: "1.000 mL (gatillo)",
            container: "Botella blanco mate",
            closure: "Gatillo pulverizador fino",
            segment: "Estéticas alto flujo y recarga",
          },
        ],
      },
      {
        id: "muffy-pet-perfume-melon-love",
        name: "MuFFY · Pet Perfume MELON LOVE",
        description:
          "Perfume de pronto uso (sin enjuague) con aroma fresco, jugoso y tropical inspirado en la dulzura natural del melón maduro (salida de melón, corazón acuático frutal y fondo dulce almizclado). Disponible en 120 mL, 500 mL y 1.000 mL.",
        formats: "120 mL (atomizador) · 500 mL (gatillo) · 1.000 mL (gatillo)",
        aromas: ["Frutal Acuática (Melón)"],
        whatsappMessage:
          "Hola, quiero cotizar MuFFY · Pet Perfume MELON LOVE de INTERA (presentaciones: 120 mL, 500 mL y 1.000 mL).",
        image: "/assets/aistudio/image_ab4874a0.png",
        imageAlt:
          "Presentaciones de MuFFY Pet Perfume MELON LOVE en envases blanco mate con banda verde melón: 120 mL atomizador, 500 mL gatillo y 1.000 mL gatillo",
        imageCaption:
          "Referencia visual: 120 mL (atomizador spray), 500 mL (gatillo) y 1.000 mL (gatillo). Fragancia Frutal Acuática sin enjuague.",
        tagline: "Fragancia Frutal Acuática · Pronto uso sin enjuague",
        fullDescription:
          "Perfume de pronto uso (sin enjuague) con fragancia de familia Frutal Acuática: acordes frescos y jugosos de melón en salida, matices acuáticos y frutales suaves en el corazón, y un fondo dulce, suave y ligeramente almizclado. Ligero, revitalizante y perfecto para prolongar la sensación de limpieza después del baño.",
        usageMode:
          "Agitar suavemente antes de usar. Con el pelaje limpio y seco, pulverizar uniformemente a una distancia aproximada de 15 cm evitando el contacto con ojos, hocico, oídos y mucosas. No enjuagar.",
        storage:
          "Mantener el envase bien cerrado en lugar fresco y seco (< 30 °C), protegido de la luz solar directa.",
        precautions:
          "Uso externo veterinario (recomendado exclusivamente para caninos hasta confirmar reformulación). Evitar el contacto directo con ojos, hocico, oídos y mucosas. Mantener protegido de la luz (< 30 °C) y fuera del alcance de los niños.",
        presentations: [
          {
            label: "120 mL (atomizador)",
            container: "Botella blanco mate",
            closure: "Válvula atomizadora spray fina",
            segment: "Reventa hogar, bolso y kits",
          },
          {
            label: "500 mL (gatillo)",
            container: "Botella blanco mate",
            closure: "Gatillo pulverizador fino",
            segment: "Salones de grooming (mesón)",
          },
          {
            label: "1.000 mL (gatillo)",
            container: "Botella blanco mate",
            closure: "Gatillo pulverizador fino",
            segment: "Estéticas alto flujo y recarga",
          },
        ],
      },
      {
        id: "muffy-spray-desenredante-lise",
        name: "MuFFY · Spray Desenredante LISÉ",
        description:
          "Spray desenredante sin enjuague que facilita el grooming al lubricar la hebra, neutralizar la estática y alisar progresivamente el pelaje. Deja el manto suave, brillante y libre de frizz en húmedo o seco. Disponible en 120 mL, 500 mL y 1.000 mL.",
        formats: "120 mL (atomizador) · 500 mL (gatillo) · 1.000 mL (gatillo)",
        whatsappMessage:
          "Hola, quiero cotizar MuFFY · Spray Desenredante LISÉ de INTERA (presentaciones: 120 mL, 500 mL y 1.000 mL).",
        image: "/assets/aistudio/image_dd890a00.png",
        imageAlt:
          "Presentaciones de MuFFY Spray Desenredante LISÉ en envases blanco mate con banda rojo carmín: 120 mL atomizador, 500 mL gatillo y 1.000 mL gatillo",
        imageCaption:
          "Referencia visual: 120 mL (atomizador spray), 500 mL (gatillo) y 1.000 mL (gatillo). Desenredante y alisante progresivo sin enjuague.",
        tagline:
          "Desenredante y alisante progresivo · Sin enjuague (leave-in)",
        fullDescription:
          "Spray desenredante sin enjuague (leave-in) que facilita el proceso de grooming al lubricar la hebra, neutralizar la carga estática y aportar un alisado óptico/mecánico progresivo mediante lubricación y cepillado. Reduce el quiebre del pelo y el frizz, dejando el pelaje suave, manejable y brillante tanto en húmedo como en seco.",
        usageMode:
          "Pulverizar a una distancia de 20 a 30 cm sobre el manto seco o húmedo, enfocando las zonas con nudos o esteras. Dejar actuar entre 15 y 30 segundos, masajear suavemente y cepillar desde las puntas hacia la raíz. No requiere enjuague.",
        storage:
          "Mantener el envase bien cerrado en lugar fresco y seco (< 30 °C), protegido de la luz solar directa.",
        precautions:
          "Uso externo veterinario. Evitar contacto directo con ojos, nariz y mucosas. Si se aplicaron pipetas antipulgas (spot-on), esperar de 24 a 48 h antes de pulverizar directamente en la zona dorsal. Mantener fuera del alcance de los niños.",
        presentations: [
          {
            label: "120 mL (atomizador)",
            container: "Botella blanco mate",
            closure: "Válvula atomizadora spray fina",
            segment: "Reventa hogar y mantenimiento",
          },
          {
            label: "500 mL (gatillo)",
            container: "Botella blanco mate",
            closure: "Gatillo pulverizador fino",
            segment: "Salones de grooming (mesón)",
          },
          {
            label: "1.000 mL (gatillo)",
            container: "Botella blanco mate",
            closure: "Gatillo pulverizador fino",
            segment: "Estéticas alto flujo y recarga",
          },
        ],
      },
      {
        id: "muffy-pet-shampoo-clore",
        name: "MuFFY · Pet Shampoo CLORÉ (Próximamente)",
        description:
          "Próximamente: shampoo dermatológico antiséptico con clorhexidina y agentes hidratantes suaves para la higiene profunda de perros y gatos. Presentaciones proyectadas: 500 mL, 3,8 L y 20 L.",
        formats: "500 mL (flip-top) · 3,8 L (Galón) · 20 L (Pimpina)",
        whatsappMessage:
          "Hola, quiero información sobre el próximo lanzamiento MuFFY · Pet Shampoo CLORÉ de INTERA (presentaciones proyectadas: 500 mL, 3,8 L y 20 L).",
        image: "/assets/aistudio/image_b203bdb9.png",
        imageAlt:
          "Presentaciones proyectadas de MuFFY Pet Shampoo CLORÉ con sello Próximamente en envase HDPE blanco perla con tapas doradas y banda verde esmeralda: 500 mL flip-top, galón de 3,8 L y pimpina de 20 L",
        imageCaption:
          "Referencia visual (próximamente): 500 mL (flip-top dorado), 3,8 L (galón) y 20 L (pimpina B2B). Shampoo dermatológico antiséptico con clorhexidina.",
        tagline: "Dermatológico antiséptico · Con clorhexidina (próximamente)",
        fullDescription:
          "Shampoo dermatológico antiséptico en etapa de prelanzamiento (próximamente) para perros y gatos, formulado con clorhexidina (concentración exacta por confirmar) y agentes hidratantes suaves para la higiene profunda y antisepsia de la piel y el pelaje. Proyectado como coadyuvante en el manejo tópico dermatológico (piodermas, dermatitis bacterianas, levaduras Malassezia y seborrea infecciosa), según criterio del médico veterinario.",
        usageMode:
          "Humedecer completamente el pelaje con agua tibia, aplicar y masajear hasta formar espuma en contacto directo con la piel. Dejar actuar entre 10 y 15 minutos y enjuagar con abundante agua limpia hasta retirar todo residuo. Secar con toalla o secador a temperatura media. Frecuencia orientativa según criterio veterinario: terapéutico 1 a 2 veces por semana durante 3 a 4 semanas; mantenimiento cada 15 a 30 días.",
        storage:
          "Conservar en su envase original bien cerrado, en lugar fresco, seco y protegido de la luz solar directa, a temperatura inferior a 30 °C.",
        precautions:
          "Uso externo veterinario exclusivamente. No usar en animales con hipersensibilidad conocida a la clorhexidina o a sus excipientes. Evitar el contacto directo con ojos, mucosas y conducto auditivo interno (la clorhexidina puede ser ototóxica si existe perforación timpánica). Supervisar al animal durante el tiempo de espera para evitar que lama la espuma. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "500 mL (flip-top)",
            container: "Cilíndrica HDPE blanco perla",
            closure: "Tapa flip-top dorada",
            segment: "Clínica veterinaria y hogar",
          },
          {
            label: "3,8 L (Galón)",
            container: "Garrafa HDPE blanco perla",
            closure: "Tapa rosca dorada",
            segment: "Hospitales vet. y grooming",
          },
          {
            label: "20 L (Pimpina)",
            container: "Pimpina HDPE blanco perla",
            closure: "Tapa rosca dorada + sello",
            segment: "Cadena de clínicas y albergues",
          },
        ],
      },
      {
        id: "muffy-pet-serum-aurea",
        name: "MuFFY · Pet Sérum ÁUREA (Próximamente)",
        description:
          "Próximamente: aceite anhidro de acabado sin enjuague (leave-in) con aceite de argán y siliconas acondicionadoras livianas para sellar la fibra, controlar el frizz y aportar brillo sedoso. Presentación: 100 mL / 3.38 fl oz.",
        formats: "100 mL / 3.38 fl oz (bomba dosificadora)",
        whatsappMessage:
          "Hola, quiero información sobre el próximo lanzamiento MuFFY · Pet Sérum ÁUREA de INTERA (presentación: 100 mL / 3.38 fl oz).",
        image: "/assets/aistudio/image_bfe24b94.png",
        imageAlt:
          "MuFFY Pet Sérum ÁUREA con sello Próximamente en frasco blanco mate perlado de 100 mL / 3.38 oz con bomba dosificadora dorada y banda dorada",
        imageCaption:
          "Referencia visual (próximamente): 100 mL / 3.38 fl oz (bomba dosificadora dorada). Aceite de acabado sin enjuague (leave-in) con aceite de argán.",
        tagline:
          "Elixir de argán · Acabado y brillo sin enjuague (próximamente)",
        fullDescription:
          "Aceite de acabado sin enjuague (leave-in) en etapa de prelanzamiento (próximamente), formulado con aceite de semilla de argán y siliconas acondicionadoras livianas para sellar la fibra capilar, restaurar pelajes secos u opacos, reducir el encrespamiento y facilitar el cepillado aportando brillo sedoso inmediato sin apelmazar.",
        usageMode:
          "Aplicar una pequeña cantidad (1 a 2 pulsaciones según tamaño y largo del manto) en la palma de las manos, frotar para extender y distribuir suavemente sobre pelaje seco o ligeramente húmedo evitando el área de los ojos y mucosas. Cepillar para distribuir uniformemente. No requiere enjuague (leave-in).",
        storage:
          "Almacenar el envase bien cerrado en lugar fresco y seco, protegido de la luz solar directa, lejos de fuentes de calor intenso o llamas abiertas (< 30 °C).",
        precautions:
          "Uso externo veterinario exclusivamente. No ingerir. Evitar el contacto con ojos y mucosas. Al contener siliconas volátiles y aceite, mantener alejado de fuentes de calor intenso o llamas abiertas y fuera del alcance de los niños.",
        presentations: [
          {
            label: "100 mL / 3.38 fl oz",
            container: "Frasco blanco mate perlado",
            closure: "Bomba dosificadora champán-dorado",
            segment: "Reventa boutique y mesón de grooming",
          },
        ],
      },
      {
        id: "muffy-color-powder-chroma",
        name: "MuFFY · Color Powder CHROMA (5 Tonos) (Próximamente)",
        description:
          "Próximamente: pigmento en polvo de aplicación en seco para acentuar el color natural y aportar textura al pelaje sin alterar su estructura. 100 % reversible con el lavado habitual. Tonos: Negro, Gris, Marrón, Marrón oscuro y Marrón claro.",
        formats: "Pote 100 g (por confirmar) · 5 tonos",
        whatsappMessage:
          "Hola, quiero información sobre el próximo lanzamiento MuFFY · Color Powder CHROMA (5 Tonos) de INTERA (pote 100 g por confirmar).",
        image: "/assets/aistudio/image_3592e783.png",
        imageAlt:
          "MuFFY Color Powder CHROMA tono Marrón en pote blanco mate de 100 g con tapa rosca dorada y banda marrón",
        imageCaption:
          "Referencia visual (próximamente): tono Marrón en pote boca ancha de 100 g (peso neto por confirmar) con tapa rosca dorada. Gama de 5 tonos.",
        tagline:
          "Pigmento en polvo temporal en seco · 5 tonos (próximamente)",
        fullDescription:
          "Pigmento en polvo temporal de aplicación en seco en etapa de prelanzamiento (próximamente), diseñado para acentuar el color natural y aportar textura y volumen al pelaje sin alterar la estructura del pelo. De cobertura modulable sobre pelo y piel con cepillo de cerdas naturales, y 100 % reversible con el lavado habitual. Proyectado en 5 tonos: Negro, Gris, Marrón, Marrón oscuro y Marrón claro.",
        usageMode:
          "Peinar el área para retirar nudos. Tomar una pequeña cantidad de polvo con un cepillo o brocha de cerdas naturales, aplicar insistiendo en raíces o zonas a intensificar y retirar el exceso cepillando suavemente. Se elimina completamente con el lavado habitual.",
        storage:
          "Conservar en su envase hermético bien cerrado, en lugar fresco y seco (< 30 °C), protegido de la humedad.",
        precautions:
          "Uso externo veterinario. Aplicar en área ventilada evitando inhalación directa, contacto con ojos, nariz, boca y hocico (especial precaución en razas braquicéfalas). Proteger ropa y mesas claras durante la aplicación. Mantener fuera del alcance de niños.",
        presentations: [
          {
            label: "Negro · 100 g",
            container: "Pote boca ancha blanco mate",
            closure: "Tapa rosca dorada",
            segment: "Grooming y exposición (por confirmar)",
          },
          {
            label: "Marrón · 100 g",
            container: "Pote boca ancha blanco mate",
            closure: "Tapa rosca dorada",
            segment: "Tono ilustrado en empaque (por confirmar)",
          },
          {
            label: "Gris · 100 g",
            container: "Pote boca ancha blanco mate",
            closure: "Tapa rosca dorada",
            segment: "Grooming y exposición (por confirmar)",
          },
          {
            label: "Marrón oscuro · 100 g",
            container: "Pote boca ancha blanco mate",
            closure: "Tapa rosca dorada",
            segment: "Grooming y exposición (por confirmar)",
          },
          {
            label: "Marrón claro · 100 g",
            container: "Pote boca ancha blanco mate",
            closure: "Tapa rosca dorada",
            segment: "Grooming y exposición (por confirmar)",
          },
        ],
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
