import { DistributionLine, SupplyModel, ValuePillar } from "./types";
import heroB2bImg from "./assets/images/intera_hero_b2b_1797632137874.jpg";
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
