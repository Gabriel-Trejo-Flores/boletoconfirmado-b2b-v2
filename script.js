(() => {
  const WA_NUMBER = "525547000926";
  let currentLang = "es";
  let currentCurrency = "MXN";
  let currentTab = "sports";
  let scanIndex = 0;

  /* ================= DICCIONARIO ES / EN ================= */
  const i18n = {
    es: {
      page_title: "Boleto Confirmado | Plataforma de Boletería Marca Blanca (MX & USA)",
      nav_mobile: "Vista Móvil",
      nav_whitelabel: "Marca Blanca",
      nav_solutions: "Soluciones",
      nav_tools: "Herramientas",
      nav_demo: "Demo",
      nav_cta: "Agendar Demo",
      hero_badge: "Boletería Marca Blanca · México & USA",
      hero_title: "Tu propia boletera. Tu marca, tus datos y tus cobros.",
      hero_subtitle:
        "Infraestructura tecnológica lista para vender boletos bajo tu propio dominio en México y Estados Unidos. Cobra en MXN o USD con tarjetas y efectivo OXXO sin ceder el control de tu audiencia.",
      hero_cta_wa: "Solicitar Demo por WhatsApp",
      hero_cta_form: "Cotizar Proyecto",
      metric_brand: "Marca blanca y dominio propio",
      metric_currency: "Cobros binacionales y OXXO",
      metric_qr: "Validación QR en puerta",
      sim_tag: "VISTA PREVIA INTERACTIVA",
      sim_event_title: "Arena Central · Zona VIP",
      sim_live: "En vivo",
      sim_stage: "ESCENARIO / CANCHA",
      sim_avail: "Disponible",
      sim_selected: "Seleccionado",
      sim_sold: "Vendido",
      sim_hint:
        "Haz clic en los asientos o cambia entre MXN / USD para probar tu checkout marca blanca.",
      sim_none: "Selecciona un asiento",
      mob_eyebrow: "EXPERIENCIA MOBILE-FIRST",
      mob_title: "Así luce tu boletera en el celular de tus asistentes",
      mob_subtitle:
        "Más del 85% de los boletos se compran desde smartphone. Cada cliente opera con su propio dominio, estética oscura o clara y compra fluida en segundos.",
      ph_tickets_btn: "Boletos",
      ph1_ev1_title: "Club Norte vs. Atlético",
      ph1_ev1_date: "Sáb 18 Abr · 19:00 · Estadio Norte",
      ph1_ev2_title: "Abono Temporada 2026",
      ph1_ev2_date: "Acceso total + Palco preferente",
      ph1_ev3_title: "Clásico Regional Copa",
      ph1_ev3_date: "Mié 29 Abr · 20:30 · Venta activa",
      ph1_ev4_title: "Noche de Afición & Meet",
      ph1_ev4_date: "Vie 8 May · Acceso con QR",
      ph1_cap: "Cartelera multi-evento bajo tu dominio",
      ph2_title: "Neon Pulse — Weekend Live",
      ph2_date: "Sáb 24 Oct · 21:00 a 02:00",
      ph2_from: "Desde",
      ph2_cta: "Comprar Boletos",
      ph2_cap: "Página de evento y checkout en 3 pasos",
      ph3_sub: "Gastronomía, Música & Experiencias",
      ph3_date: "14 – 16 Nov · Valle de Guadalupe",
      ph3_cta: "Obtener Accesos",
      ph3_details_label: "Detalles del evento",
      ph3_details_desc:
        "Tres días de chefs invitados, catas VIP y escenarios al aire libre con boleto QR instantáneo.",
      ph3_cap: "Estética clara u oscura 100% adaptable",
      wl_eyebrow: "PROPUESTA DE VALOR MARCA BLANCA",
      wl_title: "Una infraestructura global, 100% bajo tu identidad",
      wl_subtitle:
        "Deja de enviar tráfico a boleteras externas que se quedan con tus clientes. Construye tu propio ecosistema de ventas con tecnología probada en eventos de alto volumen.",
      wl_card1_title: "Dominio y marca propios",
      wl_card1_desc:
        "Publica en tu propio dominio (boletos.tumarca.com), con tus colores, tipografía, correos transaccionales y boletos digitales sin marcas de terceros.",
      wl_card2_title: "Control total de tus datos",
      wl_card2_desc:
        "Conserva el 100% de tu base de compradores. Integra tus píxeles de Meta, Google Analytics y CRM para remarketing y venta cruzada de próximos eventos.",
      wl_card3_title: "Cobros en MXN y USD",
      wl_card3_desc:
        "Opera en México y Estados Unidos desde un mismo panel. Configura cargos por servicio a tu medida y recibe liquidaciones claras y predecibles.",
      wl_card4_title: "Tarjetas y efectivo OXXO",
      wl_card4_desc:
        "Maximiza tu conversión aceptando Visa, Mastercard, Amex, Apple Pay, Google Pay, transferencias SPEI y pago en efectivo en miles de tiendas OXXO.",
      pay_strip_label: "Métodos y monedas compatibles:",
      sol_eyebrow: "SOLUCIONES A LA MEDIDA",
      sol_title: "Diseñada para cada modelo de negocio",
      sol_subtitle:
        "Selecciona tu industria para ver cómo Boleto Confirmado se adapta a tu operación diaria.",
      tab_sports: "Deportes y Estadios",
      tab_concerts: "Conciertos y Festivales",
      tab_ticketeras: "Ticketeras Locales",
      tools_eyebrow: "ECOSISTEMA OPERATIVO",
      tools_title: "Todas las herramientas en un solo panel",
      tools_subtitle:
        "Desde el diseño del mapa hasta el último escaneo en puerta, controla tu evento sin depender de múltiples proveedores.",
      tool1_title: "Boletos QR antifraude",
      tool1_desc:
        "Emisión automática con código QR único encriptado, envío inmediato por correo y WhatsApp, y compatibilidad móvil lista para mostrar desde pantalla.",
      tool2_title: "Control de acceso en puerta",
      tool2_desc:
        "Escanea desde smartphones iOS o Android, bloquea boletos duplicados al instante y monitorea el aforo por acceso en vivo.",
      tool2_btn: "Simular escaneo QR",
      tool3_title: "Reportes en tiempo real",
      tool3_desc:
        "Visualiza ingresos netos, boletos vendidos por zona, pagos en efectivo OXXO pendientes o liquidados y exporta cortes en Excel/CSV con un clic.",
      tool4_title: "Mapas de asientos interactivos",
      tool4_desc:
        "Mapas vectoriales ligeros para estadios, teatros, arenas y mesas VIP. Selección táctil fluida desde celular con precios diferenciados por sección.",
      steps_eyebrow: "IMPLEMENTACIÓN ÁGIL",
      steps_title: "Lanza tu plataforma en días, no en meses",
      step1_title: "Configuramos tu marca",
      step1_desc:
        "Conectamos tu dominio, logotipo, paleta visual y estructura de eventos o recintos.",
      step2_title: "Activamos cobros MXN y USD",
      step2_desc:
        "Integramos pagos con tarjeta, wallets y OXXO con tus reglas de comisiones y moneda.",
      step3_title: "Publica, vende y escanea",
      step3_desc:
        "Sal en vivo con soporte directo por WhatsApp para tu equipo antes y durante cada evento.",
      demo_eyebrow: "SOLICITA UNA DEMO PERSONALIZADA",
      demo_title: "Lleva tu operación de boletos al siguiente nivel",
      demo_subtitle:
        "Cuéntanos brevemente sobre tus eventos o proyecto de ticketera. Al enviar el formulario se abrirá WhatsApp con tu solicitud lista para atenderte de inmediato.",
      demo_direct_label: "Atención directa por WhatsApp",
      demo_cov_mx: "🇲🇽 Cobertura México (MXN + OXXO)",
      demo_cov_us: "🇺🇸 Cobertura Estados Unidos (USD)",
      form_name_label: "Tu nombre *",
      form_name_ph: "Ej. Ana López",
      form_company_label: "Empresa, club o proyecto *",
      form_company_ph: "Ej. Arena Norte / Club FC",
      form_type_label: "Tipo de operación",
      opt_sports: "Deportes / Estadio",
      opt_concerts: "Conciertos / Festivales",
      opt_ticketera: "Ticketera Local (Marca Blanca)",
      opt_other: "Otros eventos / Conferencias",
      form_market_label: "Mercado principal",
      opt_mx: "México (MXN + OXXO)",
      opt_us: "Estados Unidos (USD)",
      opt_both: "México y Estados Unidos",
      form_notes_label: "Cuéntanos qué necesitas (opcional)",
      form_notes_ph: "Ej. Volumen estimado de boletos, mapa de asientos, fecha de lanzamiento...",
      form_submit: "Enviar solicitud por WhatsApp",
      footer_desc:
        "Tecnología de boletería marca blanca para organizadores, clubes deportivos y ticketeras locales en México y Estados Unidos.",
      footer_rights: "Todos los derechos reservados.",
      wa_default_msg:
        "Hola equipo de Boleto Confirmado, me interesa una demo de su plataforma de boletería marca blanca (MX/USA).",
      form_err: "Por favor completa tu nombre y empresa o proyecto.",
      form_ok: "Abriendo WhatsApp con tu solicitud. Si no se abrió automáticamente, haz clic aquí:"
    },
    en: {
      page_title: "Boleto Confirmado | White-Label Ticketing Platform (MX & USA)",
      nav_mobile: "Mobile View",
      nav_whitelabel: "White Label",
      nav_solutions: "Solutions",
      nav_tools: "Tools",
      nav_demo: "Demo",
      nav_cta: "Book Demo",
      hero_badge: "White-Label Ticketing · Mexico & USA",
      hero_title: "Your own ticketing platform. Your brand, your data, your payouts.",
      hero_subtitle:
        "Turnkey white-label infrastructure to sell tickets on your own domain across Mexico and the United States. Accept USD or MXN via cards, digital wallets, and OXXO cash while keeping 100% of your audience.",
      hero_cta_wa: "Request Demo on WhatsApp",
      hero_cta_form: "Get a Quote",
      metric_brand: "100% white-label & custom domain",
      metric_currency: "Cross-border MXN/USD & OXXO",
      metric_qr: "Gate QR scan speed",
      sim_tag: "INTERACTIVE PREVIEW",
      sim_event_title: "Central Arena · VIP Section",
      sim_live: "Live",
      sim_stage: "STAGE / FIELD",
      sim_avail: "Available",
      sim_selected: "Selected",
      sim_sold: "Sold",
      sim_hint:
        "Click seats or toggle MXN / USD to preview your white-label checkout experience.",
      sim_none: "Select a seat",
      mob_eyebrow: "MOBILE-FIRST EXPERIENCE",
      mob_title: "How your ticketing platform looks on every fan's phone",
      mob_subtitle:
        "Over 85% of tickets are purchased on mobile. Every brand runs on its own custom domain with dark or light styling and an effortless checkout.",
      ph_tickets_btn: "Tickets",
      ph1_ev1_title: "Club Norte vs. Atletico",
      ph1_ev1_date: "Sat Apr 18 · 7:00 PM · North Stadium",
      ph1_ev2_title: "2026 Season Pass",
      ph1_ev2_date: "Full access + Club VIP seating",
      ph1_ev3_title: "Regional Cup Derby",
      ph1_ev3_date: "Wed Apr 29 · 8:30 PM · On Sale",
      ph1_ev4_title: "Fan Night & Meet",
      ph1_ev4_date: "Fri May 8 · Instant QR Entry",
      ph1_cap: "Multi-event lineup on your own domain",
      ph2_title: "Neon Pulse — Weekend Live",
      ph2_date: "Sat Oct 24 · 9:00 PM to 2:00 AM",
      ph2_from: "Starting at",
      ph2_cta: "Buy Tickets",
      ph2_cap: "Event page & 3-step mobile checkout",
      ph3_sub: "Food, Wine, Music & Experiences",
      ph3_date: "Nov 14 – 16 · Valle de Guadalupe",
      ph3_cta: "Get Tickets",
      ph3_details_label: "Event details",
      ph3_details_desc:
        "Three days of guest chefs, VIP tastings, and live stages with instant QR passes.",
      ph3_cap: "100% adaptable dark or light brand themes",
      wl_eyebrow: "WHITE-LABEL VALUE PROPOSITION",
      wl_title: "Global ticketing infrastructure, 100% under your brand",
      wl_subtitle:
        "Stop sending your fans to third-party marketplaces that own your customer relationships. Run your own ticketing ecosystem built for high-volume events.",
      wl_card1_title: "Your domain & brand",
      wl_card1_desc:
        "Launch on your own domain (tickets.yourbrand.com) with your colors, fonts, transactional emails, and digital passes—zero third-party branding.",
      wl_card2_title: "Complete data ownership",
      wl_card2_desc:
        "Own 100% of your buyer database. Plug in your Meta Pixel, Google Analytics, and CRM to retarget fans and boost repeat sales.",
      wl_card3_title: "USD & MXN payments",
      wl_card3_desc:
        "Operate across the United States and Mexico from one dashboard. Set your own service fees with transparent, predictable payouts.",
      wl_card4_title: "Cards, Wallets & OXXO Cash",
      wl_card4_desc:
        "Maximize conversion with Visa, Mastercard, Amex, Apple Pay, Google Pay, SPEI bank transfers, and OXXO cash payments across Mexico.",
      pay_strip_label: "Supported currencies & payment methods:",
      sol_eyebrow: "TAILORED SOLUTIONS",
      sol_title: "Built for every live-event business model",
      sol_subtitle:
        "Choose your vertical to see how Boleto Confirmado powers your day-to-day ticketing operation.",
      tab_sports: "Sports & Stadiums",
      tab_concerts: "Concerts & Festivals",
      tab_ticketeras: "Local Ticketing Agencies",
      tools_eyebrow: "OPERATIONAL ECOSYSTEM",
      tools_title: "Every tool you need in one dashboard",
      tools_subtitle:
        "From interactive venue maps to fast gate scanning, run your entire event without juggling disconnected vendors.",
      tool1_title: "Anti-fraud QR tickets",
      tool1_desc:
        "Automatic unique encrypted QR codes delivered instantly via email and WhatsApp, optimized for smooth mobile entry.",
      tool2_title: "On-site access control",
      tool2_desc:
        "Scan from iOS or Android devices, block duplicate tickets instantly, and monitor live attendance per entrance gate.",
      tool2_btn: "Simulate QR scan",
      tool3_title: "Real-time analytics & reports",
      tool3_desc:
        "Track net revenue, sales by zone, pending or settled OXXO cash orders, and export box-office reports to Excel/CSV in one click.",
      tool4_title: "Interactive seating maps",
      tool4_desc:
        "Lightweight vector maps for stadiums, theaters, arenas, and VIP tables with smooth mobile touch selection and tiered pricing.",
      steps_eyebrow: "FAST LAUNCH",
      steps_title: "Go live in days, not months",
      step1_title: "We brand your platform",
      step1_desc:
        "We connect your custom domain, logo, color palette, and event or venue seating structure.",
      step2_title: "Activate USD & MXN payments",
      step2_desc:
        "Enable cards, digital wallets, and OXXO cash with your custom service fee rules.",
      step3_title: "Publish, sell & scan",
      step3_desc:
        "Launch with dedicated WhatsApp support for your team before and during every event.",
      demo_eyebrow: "REQUEST A CUSTOM DEMO",
      demo_title: "Upgrade your ticketing operation today",
      demo_subtitle:
        "Tell us briefly about your events or white-label ticketing project. Submitting opens WhatsApp with your prefilled inquiry for an immediate response.",
      demo_direct_label: "Direct WhatsApp Support",
      demo_cov_mx: "🇲🇽 Mexico Coverage (MXN + OXXO)",
      demo_cov_us: "🇺🇸 United States Coverage (USD)",
      form_name_label: "Your name *",
      form_name_ph: "e.g. Alex Rivera",
      form_company_label: "Company, club or project *",
      form_company_ph: "e.g. Metro Arena / FC United",
      form_type_label: "Business model",
      opt_sports: "Sports / Stadium",
      opt_concerts: "Concerts / Festivals",
      opt_ticketera: "Local Ticketing Agency (White Label)",
      opt_other: "Other events / Conferences",
      form_market_label: "Primary market",
      opt_mx: "Mexico (MXN + OXXO)",
      opt_us: "United States (USD)",
      opt_both: "Mexico & United States",
      form_notes_label: "Tell us what you need (optional)",
      form_notes_ph: "e.g. Estimated ticket volume, seating map, target launch date...",
      form_submit: "Send inquiry via WhatsApp",
      footer_desc:
        "White-label ticketing technology for event organizers, sports clubs, and local ticketing agencies across Mexico and the United States.",
      footer_rights: "All rights reserved.",
      wa_default_msg:
        "Hi Boleto Confirmado team, I would like a demo of your white-label ticketing platform (MX/USA).",
      form_err: "Please enter your name and company or project.",
      form_ok: "Opening WhatsApp with your request. If it did not open automatically, click here:"
    }
  };

  /* ================= SOLUCIONES POR PESTAÑA ================= */
  const solutionsData = {
    sports: {
      es: {
        kicker: "CLUBES, LIGAS Y RECINTOS DEPORTIVOS",
        heading: "Llena tu estadio con abonos, mapas exactos y acceso ágil",
        desc: "Gestiona temporadas completas, partidos individuales y palcos VIP con mapas interactivos de precisión y validación de alto flujo en puerta.",
        features: [
          "Venta de abonos de temporada y partidos individuales",
          "Mapas numerados por tribuna, fila y asiento exacto",
          "Paquetes complementarios (estacionamiento, bebidas, convivencias)",
          "Control de acceso simultáneo por múltiples puertas"
        ],
        cta: "Cotizar solución deportiva",
        waMsg: "Hola Boleto Confirmado, quiero una demo de su plataforma marca blanca para eventos deportivos / estadio.",
        uiBadge: "OPERACIÓN DE ESTADIO",
        uiStatus: "En temporada",
        statValue: "+38%",
        statLabel: "Incremento en venta directa desde el portal del club",
        bars: [
          { label: "Abonos y Plateas", pct: 88 },
          { label: "Venta móvil en día de partido", pct: 76 },
          { label: "Pago en efectivo OXXO / Taquilla", pct: 64 }
        ]
      },
      en: {
        kicker: "CLUBS, LEAGUES & SPORTS VENUES",
        heading: "Fill your stadium with season passes, exact maps & fast entry",
        desc: "Manage full seasons, single matches, and VIP suites with precision interactive seating maps and high-throughput gate validation.",
        features: [
          "Season passes, renewals, and single-game tickets",
          "Reserved seating maps down to section, row, and seat",
          "Add-ons checkout (parking, concessions, meet & greets)",
          "Multi-gate simultaneous QR scanning"
        ],
        cta: "Quote sports solution",
        waMsg: "Hi Boleto Confirmado, I'd like a demo of your white-label platform for sports / stadium ticketing.",
        uiBadge: "STADIUM OPERATIONS",
        uiStatus: "In Season",
        statValue: "+38%",
        statLabel: "Higher direct conversion on the club's own domain",
        bars: [
          { label: "Season Passes & Club Seats", pct: 88 },
          { label: "Matchday Mobile Checkout", pct: 76 },
          { label: "Cash / Box Office Sync", pct: 64 }
        ]
      }
    },
    concerts: {
      es: {
        kicker: "PROMOTORES, CONCIERTOS Y FESTIVALES",
        heading: "Vende preventas y fases dinámicas sin saturar tu sitio",
        desc: "Maximiza tus ingresos con fases de precio automatizadas, códigos de preventa exclusiva, mesas VIP y checkout veloz optimizado para celular.",
        features: [
          "Fases de precios dinámicos (Early Bird, Fase 1, Fase 2)",
          "Códigos de preventa, cortesías y enlaces para promotores",
          "Cobros en MXN y USD para audiencias locales e internacionales",
          "Remarketing con tus propios píxeles de Meta y Google"
        ],
        cta: "Cotizar para conciertos",
        waMsg: "Hola Boleto Confirmado, me interesa una demo marca blanca para conciertos y festivales.",
        uiBadge: "ALTA DEMANDA",
        uiStatus: "Preventa activa",
        statValue: "3 pasos",
        statLabel: "Checkout móvil optimizado para evitar carritos abandonados",
        bars: [
          { label: "Tráfico desde smartphone", pct: 92 },
          { label: "Conversión en preventas", pct: 81 },
          { label: "Upsells VIP / Experiencias", pct: 58 }
        ]
      },
      en: {
        kicker: "PROMOTERS, CONCERTS & FESTIVALS",
        heading: "Launch presales and tiered pricing without checkout drop-offs",
        desc: "Maximize revenue with automated price tiers, exclusive presale codes, VIP tables, and a fast mobile-first checkout built for high demand.",
        features: [
          "Automated price tiers (Early Bird, Tier 1, Tier 2)",
          "Presale unlock codes, comp tickets & promoter tracking links",
          "USD & MXN checkout for domestic and cross-border fans",
          "Direct Meta Pixel & Google Analytics conversion tracking"
        ],
        cta: "Quote for concerts",
        waMsg: "Hi Boleto Confirmado, I'm interested in a white-label demo for concerts and festivals.",
        uiBadge: "HIGH DEMAND",
        uiStatus: "Presale Live",
        statValue: "3 steps",
        statLabel: "Mobile-first checkout engineered to maximize conversion",
        bars: [
          { label: "Mobile Traffic Share", pct: 92 },
          { label: "Presale Conversion Rate", pct: 81 },
          { label: "VIP & Experience Add-ons", pct: 58 }
        ]
      }
    },
    ticketeras: {
      es: {
        kicker: "TICKETERAS LOCALES Y EMPRENDEDORES B2B",
        heading: "Lanza tu propia boletera sin desarrollar desde cero",
        desc: "Ahorra meses de ingeniería y capital. Obtén una plataforma robusta con tu identidad para comercializar eventos de terceros en tu ciudad o región.",
        features: [
          "Panel multi-organizador con reportes separados por evento",
          "Define tus propias comisiones por servicio y métodos de pago",
          "Marca blanca total: dominio, correos, boletos y soporte",
          "Escala en México y Estados Unidos sin cambiar de tecnología"
        ],
        cta: "Lanzar mi ticketera",
        waMsg: "Hola Boleto Confirmado, quiero lanzar mi propia ticketera local con su tecnología marca blanca.",
        uiBadge: "PLATAFORMA MULTI-EVENTO",
        uiStatus: "Marca blanca 100%",
        statValue: "0 código",
        statLabel: "Configura eventos, comisiones y cobros sin equipo técnico",
        bars: [
          { label: "Ahorro en tiempo de salida", pct: 95 },
          { label: "Control de comisiones propias", pct: 100 },
          { label: "Retención de clientes", pct: 86 }
        ]
      },
      en: {
        kicker: "LOCAL TICKETING AGENCIES & B2B PARTNERS",
        heading: "Launch your own ticketing company without building from scratch",
        desc: "Save months of engineering costs. Get a battle-tested platform under your own brand to power events across your city or region.",
        features: [
          "Multi-organizer dashboard with separate event settlements",
          "Set your own service fees, currencies, and payment rules",
          "100% white-label domain, emails, tickets, and branding",
          "Scale across the US and Mexico on one unified stack"
        ],
        cta: "Launch my ticketing brand",
        waMsg: "Hi Boleto Confirmado, I want to launch my own local ticketing agency with your white-label platform.",
        uiBadge: "MULTI-EVENT PLATFORM",
        uiStatus: "100% White Label",
        statValue: "No-code",
        statLabel: "Configure events, fees, and payouts without hiring devs",
        bars: [
          { label: "Faster Time-to-Market", pct: 95 },
          { label: "Custom Fee Control", pct: 100 },
          { label: "Client Retention", pct: 86 }
        ]
      }
    }
  };

  /* ================= SIMULADOR DE ESCANEO QR ================= */
  const qrSamples = [
    {
      valid: true,
      es: {
        status: "ACCESO VÁLIDO",
        attendee: "Carlos M. · Palco Norte #14",
        meta: "Puerta 2 · Validado en 0.3s · Pagado con Tarjeta"
      },
      en: {
        status: "VALID ENTRY",
        attendee: "Carlos M. · North Box #14",
        meta: "Gate 2 · Verified in 0.3s · Paid by Card"
      }
    },
    {
      valid: true,
      es: {
        status: "ACCESO VÁLIDO",
        attendee: "Sofía R. · Zona VIP A3",
        meta: "Puerta 1 · Validado en 0.2s · Pagado en OXXO"
      },
      en: {
        status: "VALID ENTRY",
        attendee: "Sofia R. · VIP Zone A3",
        meta: "Gate 1 · Verified in 0.2s · Paid via OXXO"
      }
    },
    {
      valid: false,
      es: {
        status: "BOLETO DUPLICADO",
        attendee: "Folio #BC-8841 · Ya escaneado",
        meta: "Bloqueado automáticamente · Ingresó hace 14 min"
      },
      en: {
        status: "DUPLICATE TICKET",
        attendee: "Pass #BC-8841 · Already scanned",
        meta: "Automatically blocked · Checked in 14 min ago"
      }
    }
  ];

  /* ================= HELPERS WHATSAPP ================= */
  function buildWaUrl(message) {
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function updateDirectWaLinks() {
    const url = buildWaUrl(i18n[currentLang].wa_default_msg);
    document.querySelectorAll(".wa-direct-link").forEach((link) => {
      link.href = url;
    });
  }

  /* ================= SIMULADOR DEL HERO ================= */
  const seatPrices = {
    MXN: { vip: 1600, pref: 950 },
    USD: { vip: 85, pref: 50 }
  };

  function updateSimulator() {
    const selectedBtns = Array.from(document.querySelectorAll(".sim-seat.selected"));
    const seatListEl = document.getElementById("simSeatList");
    const totalEl = document.getElementById("simTotal");
    const badgesEl = document.getElementById("simPaymentBadges");

    if (selectedBtns.length === 0) {
      seatListEl.textContent = i18n[currentLang].sim_none;
      totalEl.textContent = currentCurrency === "MXN" ? "$0 MXN" : "$0 USD";
    } else {
      const names = selectedBtns.map((btn) => btn.dataset.seat);
      const sum = selectedBtns.reduce((acc, btn) => {
        const tier = btn.dataset.tier || "vip";
        return acc + seatPrices[currentCurrency][tier];
      }, 0);

      seatListEl.textContent = names.join(", ");
      const formatted = sum.toLocaleString(currentLang === "es" ? "es-MX" : "en-US");
      totalEl.textContent = `$${formatted} ${currentCurrency}`;
    }

    const badges =
      currentCurrency === "MXN"
        ? ["Visa/MC", "OXXO", "SPEI"]
        : ["Visa/MC", "Apple Pay", "Amex"];

    badgesEl.innerHTML = badges.map((b) => `<span>${b}</span>`).join("");
  }

  /* ================= RENDER PESTAÑAS DE SOLUCIONES ================= */
  function renderSolutionTab() {
    const data = solutionsData[currentTab][currentLang];
    document.getElementById("solKicker").textContent = data.kicker;
    document.getElementById("solHeading").textContent = data.heading;
    document.getElementById("solDesc").textContent = data.desc;

    const listEl = document.getElementById("solFeatures");
    listEl.innerHTML = data.features.map((item) => `<li>${item}</li>`).join("");

    const ctaEl = document.getElementById("solCta");
    ctaEl.textContent = data.cta;
    ctaEl.href = buildWaUrl(data.waMsg);

    document.getElementById("solUiBadge").textContent = data.uiBadge;
    document.getElementById("solUiStatus").textContent = data.uiStatus;
    document.getElementById("solStatValue").textContent = data.statValue;
    document.getElementById("solStatLabel").textContent = data.statLabel;

    const barsEl = document.getElementById("solUiMetrics");
    barsEl.innerHTML = data.bars
      .map(
        (bar) => `
        <div class="ui-bar-row">
          <div class="ui-bar-meta">
            <span>${bar.label}</span>
            <strong>${bar.pct}%</strong>
          </div>
          <div class="ui-bar-track">
            <div class="ui-bar-fill" style="width: ${bar.pct}%"></div>
          </div>
        </div>
      `
      )
      .join("");
  }

  /* ================= RENDER ESCÁNER QR ================= */
  function renderQrSample(animate = false) {
    const sample = qrSamples[scanIndex];
    const copy = sample[currentLang];
    const screen = document.getElementById("qrScreen");

    screen.classList.remove("is-valid", "is-duplicate", "scanning");
    if (animate) {
      void screen.offsetWidth;
      screen.classList.add("scanning");
    }

    screen.classList.add(sample.valid ? "is-valid" : "is-duplicate");
    document.getElementById("qrStatus").textContent = copy.status;
    document.getElementById("qrAttendee").textContent = copy.attendee;
    document.getElementById("qrMeta").textContent = copy.meta;
  }

  /* ================= CAMBIO DE IDIOMA ES / EN ================= */
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = i18n[lang].page_title;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (i18n[lang][key]) {
        el.textContent = i18n[lang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (i18n[lang][key]) {
        el.placeholder = i18n[lang][key];
      }
    });

    updateDirectWaLinks();
    updateSimulator();
    renderSolutionTab();
    renderQrSample(false);
  }

  /* ================= MOTOR DE CONVERGENCIA AL HACER SCROLL ================= */
  function initScrollConvergence() {
    const items = Array.from(document.querySelectorAll("[data-converge]"));
    if (!items.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      items.forEach((el) => {
        el.style.transform = "none";
        el.style.opacity = "1";
      });
      return;
    }

    let ticking = false;

    function updatePositions() {
      ticking = false;
      const vh = window.innerHeight || 800;
      const isCompact = window.innerWidth < 780;
      const distanceScale = isCompact ? 0.35 : 1;

      items.forEach((el) => {
        const group = el.closest(".converge-group") || el;
        const rect = group.getBoundingClientRect();

        // Progreso 0 cuando el bloque entra por abajo; 1 cuando llega al tercio medio
        const startY = vh * 0.96;
        const endY = vh * 0.34;
        const rawProgress = (startY - rect.top) / (startY - endY);
        const clamped = Math.max(0, Math.min(1, rawProgress));
        // Curva ease-out suave para que se asienten en su lugar de forma fluida
        const eased = 1 - Math.pow(1 - clamped, 3);
        const remaining = 1 - eased;

        const dir = el.dataset.converge;
        const baseDist = (parseFloat(el.dataset.distance) || 85) * distanceScale;
        const baseRot = (parseFloat(el.dataset.rotate) || 0) * (isCompact ? 0 : 1);

        let tx = 0;
        let ty = 0;
        let scale = 1;

        if (dir === "left") {
          tx = -baseDist * remaining;
          ty = 18 * remaining;
        } else if (dir === "right") {
          tx = baseDist * remaining;
          ty = 18 * remaining;
        } else if (dir === "up") {
          ty = baseDist * remaining;
          scale = 1 - 0.05 * remaining;
        }

        const rot = baseRot * remaining;
        const opacity = 0.25 + 0.75 * eased;

        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
      });
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updatePositions);
      }
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    updatePositions();
  }

  /* ================= EVENTOS ================= */
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll(".sim-curr-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCurrency = btn.dataset.currency;
      document.querySelectorAll(".sim-curr-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      updateSimulator();
    });
  });

  document.querySelectorAll(".sim-seat:not(:disabled)").forEach((seat) => {
    seat.addEventListener("click", () => {
      seat.classList.toggle("selected");
      updateSimulator();
    });
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentTab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderSolutionTab();
    });
  });

  document.getElementById("btnScanDemo").addEventListener("click", () => {
    scanIndex = (scanIndex + 1) % qrSamples.length;
    renderQrSample(true);
  });

  const demoForm = document.getElementById("demoForm");
  const formFeedback = document.getElementById("formFeedback");

  demoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fName").value.trim();
    const company = document.getElementById("fCompany").value.trim();
    const typeSelect = document.getElementById("fType");
    const marketSelect = document.getElementById("fMarket");
    const notes = document.getElementById("fNotes").value.trim();

    if (!name || !company) {
      formFeedback.className = "form-feedback error";
      formFeedback.textContent = i18n[currentLang].form_err;
      return;
    }

    const typeText = typeSelect.options[typeSelect.selectedIndex].text;
    const marketText = marketSelect.options[marketSelect.selectedIndex].text;

    const msg =
      currentLang === "es"
        ? `Hola Boleto Confirmado, solicito una demo de boletería marca blanca:\n• Nombre: ${name}\n• Empresa/Proyecto: ${company}\n• Operación: ${typeText}\n• Mercado: ${marketText}${notes ? `\n• Comentarios: ${notes}` : ""}`
        : `Hi Boleto Confirmado, I would like to request a white-label ticketing demo:\n• Name: ${name}\n• Company/Project: ${company}\n• Model: ${typeText}\n• Market: ${marketText}${notes ? `\n• Notes: ${notes}` : ""}`;

    const waUrl = buildWaUrl(msg);
    window.open(waUrl, "_blank", "noopener,noreferrer");

    formFeedback.className = "form-feedback success";
    formFeedback.innerHTML = `${i18n[currentLang].form_ok} <a href="${waUrl}" target="_blank" rel="noopener noreferrer">WhatsApp (+52 55 4700 0926)</a>`;
  });

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  applyLanguage("es");
  initScrollConvergence();
})();
