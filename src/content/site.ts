/**
 * Contenido centralizado. `messages` prepara ES/EN para navegación y CTAs clave.
 */

export type Locale = "es" | "en";

export const messages = {
  es: {
    brand: "Gastechca",
    nav: {
      inicio: "Inicio",
      servicios: "Servicios",
      productos: "Productos",
      gp: "Microsoft GP",
      clientes: "Clientes",
      contacto: "Contacto",
    },
    cta: {
      speak: "Hablemos",
      viewProducts: "Ver productos",
      quote: "Solicitar cotización",
      more: "Ver más",
      send: "Enviar mensaje",
      sending: "Enviando…",
    },
    langSwitch: "EN",
    footer: {
      rights: "Todos los derechos reservados.",
      blog: "Blog",
    },
  },
  en: {
    brand: "Gastechca",
    nav: {
      inicio: "Home",
      servicios: "Services",
      productos: "Products",
      gp: "Microsoft GP",
      clientes: "Clients",
      contacto: "Contact",
    },
    cta: {
      speak: "Let’s talk",
      viewProducts: "View products",
      quote: "Request a quote",
      more: "Learn more",
      send: "Send message",
      sending: "Sending…",
    },
    langSwitch: "ES",
    footer: {
      rights: "All rights reserved.",
      blog: "Blog",
    },
  },
} as const;

export const company = {
  name: "Gastechca",
  tagline:
    "Apoyar a alcanzar el éxito de nuestros clientes a través de Grandes Soluciones Tecnológicas Aplicadas",
  address: "Cagua, Estado Aragua, Venezuela",
  phones: ["+58 414.5626211", "+58 414.4575889", "+58 412.1427368"],
  phonePrimaryDisplay: "+58 (414) 5626211",
  email: "info@gastechca.com",
  hours: "Lunes a viernes, 9:00 – 17:00",
} as const;

export const heroCopy = {
  es: {
    headline: "Tecnología empresarial y Microsoft Dynamics GP con respaldo local",
    sub:
      "Aportamos experiencia en implementación, personalización y soporte de ERP en Venezuela. Acompañamos su transformación digital con soluciones sobrias, auditables y alineadas a su operación.",
  },
  en: {
    headline: "Business technology & Microsoft Dynamics GP — local partnership",
    sub: "We bring implementation, customization, and ERP support experience in Venezuela. We guide your digital transformation with practical, auditable solutions aligned with how you work.",
  },
} as const;

export const trustStrip = {
  items: [
    { label: "Microsoft Partner", note: "Ecosistema Microsoft" },
    { label: "Dynamics GP", note: "ERP contable y operativo" },
    { label: "Cliente regional", note: "Manufactura" },
    { label: "Cliente regional", note: "Distribución" },
    { label: "Cliente regional", note: "Servicios" },
  ],
} as const;

export const aboutCopy = {
  es: {
    title: "Quiénes somos",
    lead:
      "Somos un equipo orientado a resultados con foco en Microsoft Dynamics GP y soluciones complementarias para empresas que buscan control financiero, trazabilidad y eficiencia operativa en Venezuela.",
    bullets: [
      "Experiencia regional en GP: configuración, reconversión de datos, integraciones y mejores prácticas de contabilidad y costos.",
      "Alianza con metodologías de Microsoft y acompañamiento cercano: desde el diagnóstico hasta el uso cotidiano del sistema.",
      "Compromiso con la continuidad del negocio: capacitación, soporte y evolución tecnológica sin perder de vista el cumplimiento.",
    ],
  },
  en: {
    title: "About us",
    lead: "We are a results-driven team focused on Microsoft Dynamics GP and complementary solutions for organizations that need financial control, traceability, and operational efficiency.",
    bullets: [
      "Regional GP experience: setup, data reconversion, integrations, and accounting/costing best practices.",
      "Microsoft-aligned approaches with hands-on partnership—from discovery to day-to-day operations.",
      "Business continuity: training, support, and technology evolution with compliance in mind.",
    ],
  },
} as const;

export const divisions = {
  es: {
    title: "Divisiones",
    intro:
      "Cuatro líneas de servicio para cubrir desde el ERP hasta la infraestructura y la consultoría especializada.",
    cards: [
      {
        id: "creativa",
        title: "División Creativa",
        summary:
          "Desarrollos personalizados para escritorio, web y móvil, con visualización y BI cuando su operación lo requiere.",
        items: [
          "Aplicaciones a medida y extensiones",
          "Escritorio, web y móvil",
          "Cuadros de mando e informes (BI)",
        ],
      },
      {
        id: "soluciones",
        title: "División Soluciones",
        summary:
          "Acompañamiento técnico y funcional, adiestramiento y proyectos ERP centrados en Dynamics GP.",
        items: [
          "Consultoría funcional y técnica",
          "Capacitación y transferencia de conocimiento",
          "Implementación y optimización de ERP",
        ],
      },
      {
        id: "innovacion",
        title: "División Innovación",
        summary:
          "Infraestructura confiable: servidores, redes y mantenimiento para que su ERP y sus aplicaciones operen sin interrupciones.",
        items: [
          "Servidores y virtualización",
          "Redes y conectividad",
          "Mantenimiento preventivo y correctivo",
        ],
      },
      {
        id: "financiera",
        title: "Consultoría financiera",
        summary:
          "Fortalecimiento del control interno y cumplimiento: auditoría, tributación, inventarios y procesos.",
        items: [
          "Auditoría y revisión de procesos",
          "Aspectos tributarios y normativos",
          "Inventarios físicos y conciliaciones",
          "Control interno y riesgos",
        ],
      },
    ],
  },
  en: {
    title: "Divisions",
    intro: "Four service lines covering ERP, infrastructure, and specialized consulting.",
    cards: [
      {
        id: "creativa",
        title: "Creative division",
        summary: "Custom desktop, web, and mobile development with BI when needed.",
        items: ["Tailored apps and extensions", "Desktop, web & mobile", "Dashboards & reporting (BI)"],
      },
      {
        id: "soluciones",
        title: "Solutions division",
        summary: "Technical and functional guidance, training, and ERP projects focused on Dynamics GP.",
        items: ["Functional & technical consulting", "Training & knowledge transfer", "ERP implementation & tuning"],
      },
      {
        id: "innovacion",
        title: "Innovation division",
        summary: "Reliable infrastructure—servers, networking, and maintenance.",
        items: ["Servers & virtualization", "Networking", "Preventive & corrective maintenance"],
      },
      {
        id: "financiera",
        title: "Financial consulting",
        summary: "Internal control and compliance—audit, tax, inventories, and processes.",
        items: ["Audit & process review", "Tax & regulatory topics", "Physical inventories & reconciliations", "Internal control & risk"],
      },
    ],
  },
} as const;

export const products = {
  es: {
    title: "Productos",
    intro: "Soluciones propias y de integración para extender Microsoft Dynamics GP.",
    items: [
      {
        id: "ligas",
        name: "LIGAS",
        short: "Herramientas y flujos para gestionar vínculos operativos y datos maestros de forma consistente con GP.",
        detail:
          "Pensado para equipos que necesitan reglas claras de relación entre entidades (clientes, proveedores, ítems) y reportes alineados al ERP.",
      },
      {
        id: "gasvyc",
        name: "GasVyC",
        short: "Suite orientada a ventas y cobranzas con trazabilidad y cuadre con contabilidad.",
        detail:
          "Apoya ciclo pedido-factura-cobro con controles que facilitan conciliación y seguimiento por cartera.",
      },
      {
        id: "gasbi",
        name: "GasBI",
        short: "Capa analítica para visualizar indicadores clave conectados a su información de GP.",
        detail:
          "Tableros e informes para dirección financiera y operativa; diseño modular según sus KPIs.",
      },
      {
        id: "integracion-gp",
        name: "Integración GP",
        short: "Conectores y procesos ETL para sincronizar GP con sistemas legados, bancos o plataformas externas.",
        detail:
          "Incluye buenas prácticas de validación, manejo de errores y auditoría de interfaces.",
      },
    ],
  },
  en: {
    title: "Products",
    intro: "Proprietary and integration solutions to extend Microsoft Dynamics GP.",
    items: [
      {
        id: "ligas",
        name: "LIGAS",
        short: "Tools and flows to manage operational links and master data consistently with GP.",
        detail: "For teams that need clear entity relationships and ERP-aligned reporting.",
      },
      {
        id: "gasvyc",
        name: "GasVyC",
        short: "Sales & collections suite with traceability and alignment to accounting.",
        detail: "Supports order-to-cash with controls for reconciliation and portfolio tracking.",
      },
      {
        id: "gasbi",
        name: "GasBI",
        short: "Analytics layer to visualize KPIs connected to GP data.",
        detail: "Dashboards for finance and operations; modular design around your KPIs.",
      },
      {
        id: "integracion-gp",
        name: "GP integration",
        short: "Connectors and ETL-style processes to sync GP with legacy systems, banks, or external platforms.",
        detail: "Validation, error handling, and interface auditing baked in.",
      },
    ],
  },
} as const;

export const dynamicsModules = {
  es: {
    title: "Microsoft Dynamics GP",
    partnerBlurb:
      "Como aliados del ecosistema Microsoft, ayudamos a implementar y mantener Dynamics GP con estándares de calidad, documentación y capacitación. Microsoft Partner — compromiso con soluciones empresariales serias y sostenibles.",
    modules: [
      {
        code: "RECONVERSIÓN",
        body: "Procesos y controles para reconversión de datos y migraciones ordenadas hacia entornos nuevos o actualizados.",
      },
      {
        code: "TABLAS DE GP",
        body: "Configuración y mantenimiento de tablas maestras y parámetros que sostienen la integridad contable y operativa.",
      },
      {
        code: "CM — Cash Management",
        body: "Flujo bancario: conciliaciones, movimientos y trazabilidad entre tesorería y contabilidad.",
      },
      {
        code: "GL — General Ledger",
        body: "Libro mayor, estructura de cuentas, asientos y cierres con control y auditabilidad.",
      },
      {
        code: "IV — Inventory",
        body: "Inventarios, costos y valorización alineados a su modelo operativo.",
      },
      {
        code: "MF — Manufacturing",
        body: "Manufactura y BOM cuando la planta forma parte del ciclo ERP.",
      },
      {
        code: "PM — Payables Management",
        body: "Cuentas por pagar, flujo de aprobación y conciliación con proveedores.",
      },
      {
        code: "POP — Purchase Order Processing",
        body: "Compras desde requisición hasta recepción y facturación.",
      },
      {
        code: "RM — Receivables Management",
        body: "Cuentas por cobrar, aplicaciones y gestión de cartera.",
      },
      {
        code: "SOP — Sales Order Processing",
        body: "Ventas desde cotización/pedido hasta facturación y despacho.",
      },
    ],
  },
  en: {
    title: "Microsoft Dynamics GP",
    partnerBlurb:
      "As Microsoft ecosystem partners, we help implement and maintain Dynamics GP with quality, documentation, and training standards. Microsoft Partner — committed to serious, sustainable business solutions.",
    modules: [
      { code: "Data reconversion", body: "Processes and controls for orderly data reconversion and migrations." },
      { code: "GP tables", body: "Setup and maintenance of master tables and parameters that uphold integrity." },
      { code: "CM — Cash Management", body: "Bank flow: reconciliations, movements, and traceability between treasury and GL." },
      { code: "GL — General Ledger", body: "Chart of accounts, journals, and closings with control and auditability." },
      { code: "IV — Inventory", body: "Inventory and costing aligned to your operating model." },
      { code: "MF — Manufacturing", body: "Manufacturing and BOM when production is part of the ERP cycle." },
      { code: "PM — Payables", body: "AP workflows, approvals, and vendor reconciliation." },
      { code: "POP — Purchase Orders", body: "Procurement from requisition through receipt and invoicing." },
      { code: "RM — Receivables", body: "AR applications and portfolio management." },
      { code: "SOP — Sales Orders", body: "Sales from quote/order through invoicing and fulfillment." },
    ],
  },
} as const;

export const clientsCopy = {
  es: {
    title: "Clientes",
    intro: "Organizaciones que confían en nuestro acompañamiento en GP y proyectos tecnológicos.",
    placeholders: ["Retail", "Industria", "Servicios", "Distribución"],
  },
  en: {
    title: "Clients",
    intro: "Organizations that rely on our GP and technology engagement.",
    placeholders: ["Retail", "Industry", "Services", "Distribution"],
  },
} as const;

export const pricingCopy = {
  es: {
    title: "Precios",
    body:
      "Cada proyecto tiene alcance y complejidad distintos. Comparta sus necesidades y le respondemos con una propuesta detallada.",
    note: "Listas de precios públicas no disponibles; cotización previa según requerimientos.",
  },
  en: {
    title: "Pricing",
    body: "Every project differs in scope and complexity. Tell us what you need and we’ll respond with a detailed proposal.",
    note: "No public price lists; quotes are prepared based on requirements.",
  },
} as const;

export const contactCopy = {
  es: {
    title: "Contacto",
    intro: "Escríbanos; respondemos en horario laboral.",
    labels: {
      name: "Nombre",
      email: "Correo",
      subject: "Asunto",
      message: "Mensaje",
    },
    privacy: "Al enviar, acepta que usemos sus datos solo para responder esta solicitud.",
  },
  en: {
    title: "Contact",
    intro: "Write to us; we reply during business hours.",
    labels: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
    },
    privacy: "By submitting, you agree we use your details only to respond to this request.",
  },
} as const;

export const thanksPage = {
  es: {
    title: "Gracias",
    body: "Hemos recibido su mensaje. Nos pondremos en contacto pronto.",
    back: "Volver al inicio",
  },
  en: {
    title: "Thank you",
    body: "We received your message and will get back to you shortly.",
    back: "Back to home",
  },
} as const;

export const blogPage = {
  es: {
    title: "Blog",
    body: "Próximamente: artículos sobre Dynamics GP, mejores prácticas y casos en Venezuela.",
  },
  en: {
    title: "Blog",
    body: "Coming soon: articles on Dynamics GP, best practices, and regional cases.",
  },
} as const;
