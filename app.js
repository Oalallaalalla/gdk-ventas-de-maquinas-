const products = [
  {
    id: "volquete-scania-g460-2018",
    name: "Volquete Scania G460",
    brand: "Scania",
    model: "G460 8x4 XT",
    year: 2018,
    category: "Volquetes",
    type: "Volquete minero",
    condition: "Certificado",
    mileage: "180,000 km",
    power: "460 HP",
    price: 168000,
    state: "Operativo 100%",
    hours: "5,880 h",
    engine: "Scania DC13 Euro 5",
    weight: "32,000 kg PBV",
    location: "Lima, Peru",
    transmission: "Opticruise 12 velocidades",
    fuel: "Diesel",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1751054631354-a42bd7609d75?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1671022412547-75c4cb01f47e?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1763349148643-9b21e1cefe50?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1766561994067-dbd575e1cff2?auto=format&fit=crop&w=1500&q=80"
    ],
    video: "https://www.pexels.com/download/video/31130619/",
    features: [
      "Tolva reforzada para agregado y mineral",
      "Sistema de freno auxiliar para pendientes",
      "Cabina alta con suspension neumática",
      "Historial de mantenimiento documentado",
      "Chasis 8x4 para operacion severa",
      "Disponible para prueba tecnica"
    ]
  },
  {
    id: "excavadora-cat-323d2l-2016",
    name: "Excavadora Caterpillar 323D2L",
    brand: "Caterpillar",
    model: "323D2L",
    year: 2016,
    category: "Excavadoras",
    type: "Excavadora de oruga",
    condition: "Certificado",
    mileage: "No aplica",
    power: "153 HP",
    price: 128000,
    state: "Lista para obra",
    hours: "6,745 h",
    engine: "CAT C7.1 ACERT",
    weight: "23,300 kg",
    location: "Arequipa, Peru",
    transmission: "Hidrostática",
    fuel: "Diesel",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1652303713917-2666b8bee507?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1763349148643-9b21e1cefe50?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1768406938495-b72600c52cbe?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1768406938495-b72600c52cbe?auto=format&fit=crop&w=1500&q=80"
    ],
    video: "https://www.pexels.com/download/video/30214462/",
    features: [
      "Brazo reforzado para excavacion profunda",
      "Sistema hidraulico inspeccionado",
      "Tren de rodaje en buen estado",
      "Cabina ROPS con aire acondicionado",
      "Cucharon de alta resistencia incluido",
      "Reporte tecnico disponible"
    ]
  },
  {
    id: "tracto-volvo-fh-480-2016",
    name: "Tracto Volvo FH 480",
    brand: "Volvo",
    model: "FH 480 6x4",
    year: 2016,
    category: "Camiones",
    type: "Tracto camion",
    condition: "Usado premium",
    mileage: "420,000 km",
    power: "480 HP",
    price: 98000,
    state: "Mantenimiento al dia",
    hours: "No aplica",
    engine: "Volvo D13A",
    weight: "26,000 kg PBV",
    location: "Lima, Peru",
    transmission: "I-Shift automatizada",
    fuel: "Diesel",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1766561994067-dbd575e1cff2?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1761479556231-570639303a51?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1751054631354-a42bd7609d75?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1763349148643-9b21e1cefe50?auto=format&fit=crop&w=1500&q=80"
    ],
    video: "https://www.pexels.com/download/video/31025182/",
    features: [
      "Suspension neumática para carga pesada",
      "Cabina dormitorio full confort",
      "Sistema de frenos EBS",
      "Configuracion 6x4 para rutas exigentes",
      "Quinta rueda operativa",
      "Credito directo sujeto a evaluacion"
    ]
  },
  {
    id: "volquete-mercedes-arocs-3345-2022",
    name: "Volquete Mercedes-Benz Arocs",
    brand: "Mercedes-Benz",
    model: "Arocs 3345 6x4",
    year: 2022,
    category: "Volquetes",
    type: "Volquete de obra",
    condition: "Nuevo",
    mileage: "1,200 km",
    power: "450 HP",
    price: 236000,
    state: "Entrega inmediata",
    hours: "No aplica",
    engine: "Mercedes OM 471",
    weight: "33,000 kg PBV",
    location: "Lima, Peru",
    transmission: "Powershift 3",
    fuel: "Diesel",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1671022412547-75c4cb01f47e?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1751054631354-a42bd7609d75?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1766561994067-dbd575e1cff2?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1768406938495-b72600c52cbe?auto=format&fit=crop&w=1500&q=80"
    ],
    video: "https://www.pexels.com/download/video/35649973/",
    features: [
      "Tolva nueva para material pesado",
      "Paquete electronico de seguridad",
      "Cabina ergonomica de alto confort",
      "Garantia de fabrica disponible",
      "Financiamiento corporativo",
      "Ideal para construccion y mineria"
    ]
  },
  {
    id: "volquete-shacman-x3000-520-2024",
    name: "Volquete Shacman X3000",
    brand: "Shacman",
    model: "X3000 520 HP 8x4",
    year: 2024,
    category: "Volquetes",
    type: "Volquete minero",
    condition: "Nuevo",
    mileage: "0 km",
    power: "520 HP",
    price: 188000,
    state: "Stock nuevo",
    hours: "0 h",
    engine: "Cummins ISM",
    weight: "41,000 kg PBV",
    location: "Lima, Peru",
    transmission: "Fast 12 velocidades",
    fuel: "Diesel",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1766561994067-dbd575e1cff2?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1751054631354-a42bd7609d75?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1671022412547-75c4cb01f47e?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1652303713917-2666b8bee507?auto=format&fit=crop&w=1500&q=80"
    ],
    video: "https://www.pexels.com/download/video/35649972/",
    features: [
      "Motor Cummins de alto torque",
      "Entrega inmediata a sola firma",
      "Hasta 18 cuotas corporativas",
      "Garantia 1 año",
      "Configuracion 8x4 de alta capacidad",
      "Paquete minero opcional"
    ]
  },
  {
    id: "retroexcavadora-komatsu-wb97-2019",
    name: "Retroexcavadora Komatsu WB97",
    brand: "Komatsu",
    model: "WB97R-8",
    year: 2019,
    category: "Retroexcavadoras",
    type: "Retroexcavadora",
    condition: "Certificado",
    mileage: "No aplica",
    power: "99 HP",
    price: 79000,
    state: "Operacion comprobada",
    hours: "3,950 h",
    engine: "Komatsu SAA4D104E",
    weight: "8,400 kg",
    location: "Trujillo, Peru",
    transmission: "Power Shuttle",
    fuel: "Diesel",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1768406938495-b72600c52cbe?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1652303713917-2666b8bee507?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1768406938495-b72600c52cbe?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1671022412547-75c4cb01f47e?auto=format&fit=crop&w=1500&q=80"
    ],
    video: "https://www.pexels.com/download/video/30214462/",
    features: [
      "Cargador frontal con cucharon multiproposito",
      "Brazo posterior extensible",
      "Neumaticos industriales",
      "Cabina cerrada con visibilidad amplia",
      "Sistema hidraulico revisado",
      "Equipo versatil para municipios y constructoras"
    ]
  },
  {
    id: "tractor-john-deere-6110j-2021",
    name: "Tractor John Deere 6110J",
    brand: "John Deere",
    model: "6110J",
    year: 2021,
    category: "Tractores",
    type: "Tractor agricola",
    condition: "Usado premium",
    mileage: "No aplica",
    power: "110 HP",
    price: 86000,
    state: "Listo para campana",
    hours: "2,120 h",
    engine: "PowerTech 4.5L",
    weight: "4,650 kg",
    location: "Chiclayo, Peru",
    transmission: "PowrQuad",
    fuel: "Diesel",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1768406938495-b72600c52cbe?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1763349148643-9b21e1cefe50?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1652303713917-2666b8bee507?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1763349148643-9b21e1cefe50?auto=format&fit=crop&w=1500&q=80"
    ],
    video: "https://www.pexels.com/download/video/31130607/",
    features: [
      "Toma de fuerza operativa",
      "Cabina confortable para largas jornadas",
      "Sistema hidraulico auxiliar",
      "Ideal para agroindustria y arrastre",
      "Mantenimiento preventivo reciente",
      "Implementos compatibles disponibles"
    ]
  },
  {
    id: "cargador-volvo-l120h-2020",
    name: "Cargador Frontal Volvo L120H",
    brand: "Volvo",
    model: "L120H",
    year: 2020,
    category: "Cargadores",
    type: "Cargador frontal",
    condition: "Certificado",
    mileage: "No aplica",
    power: "276 HP",
    price: 214000,
    state: "Alto rendimiento",
    hours: "4,420 h",
    engine: "Volvo D8J",
    weight: "20,700 kg",
    location: "Ica, Peru",
    transmission: "Automatic Power Shift",
    fuel: "Diesel",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1768406938495-b72600c52cbe?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1763349148643-9b21e1cefe50?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1671022412547-75c4cb01f47e?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1652303713917-2666b8bee507?auto=format&fit=crop&w=1500&q=80"
    ],
    video: "https://www.pexels.com/download/video/31025182/",
    features: [
      "Cucharon de gran capacidad",
      "Ejes heavy duty",
      "Telemetria y diagnostico",
      "Cabina con controles ergonomicos",
      "Paquete para cantera",
      "Inspeccion estructural aprobada"
    ]
  },
  {
    id: "camion-hyundai-hd78-2023",
    name: "Camion Hyundai HD78",
    brand: "Hyundai",
    model: "HD78",
    year: 2023,
    category: "Camiones",
    type: "Camion de carga",
    condition: "Nuevo",
    mileage: "0 km",
    power: "155 HP",
    price: 62000,
    state: "Entrega inmediata",
    hours: "0 h",
    engine: "Hyundai D4GA",
    weight: "7,800 kg PBV",
    location: "Lima, Peru",
    transmission: "Manual 6 velocidades",
    fuel: "Diesel",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1761479556231-570639303a51?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1766561994067-dbd575e1cff2?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1751054631354-a42bd7609d75?auto=format&fit=crop&w=1500&q=80",
      "https://images.unsplash.com/photo-1671022412547-75c4cb01f47e?auto=format&fit=crop&w=1500&q=80"
    ],
    video: "https://www.pexels.com/download/video/31025182/",
    features: [
      "Chasis listo para carrozado",
      "Bajo consumo operativo",
      "Cabina abatible",
      "Garantia de fabrica",
      "Ideal para distribucion urbana",
      "Disponible con plan de mantenimiento"
    ]
  }
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initIcons();
  initHeader();
  initMobileMenu();
  initReveal();
  initCounters();
  initKeyboardSound();
  initSearchForms();
  initQuoteForms();
  renderFeaturedProducts();
  initCatalog();
  initProductDetail();
});

function initLoader() {
  window.addEventListener("load", () => {
    qs(".loader")?.classList.add("is-hidden");
  });
  setTimeout(() => qs(".loader")?.classList.add("is-hidden"), 900);
}

function initIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function initHeader() {
  const header = qs("[data-header]");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

function initMobileMenu() {
  const panel = qs("[data-mobile-panel]");
  const open = qs("[data-menu-toggle]");
  const close = qs("[data-menu-close]");
  const links = qsa("a", panel || document);

  if (!panel || !open || !close) return;

  open.addEventListener("click", () => {
    panel.classList.add("is-open");
    document.body.classList.add("menu-open");
  });

  close.addEventListener("click", closePanel);
  links.forEach((link) => link.addEventListener("click", closePanel));

  function closePanel() {
    panel.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }
}

function initReveal() {
  const items = qsa("[data-reveal]");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((item) => observer.observe(item));
}

function initCounters() {
  const counters = qsa("[data-counter]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = Number(entry.target.dataset.counter || 0);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 36));
        const tick = () => {
          current = Math.min(target, current + step);
          entry.target.textContent = current;
          if (current < target) requestAnimationFrame(tick);
        };
        tick();
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.7 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function initKeyboardSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const canUseAudioElement = typeof document.createElement === "function";
  if (!AudioContext && !canUseAudioElement) return;

  let audioContext;
  let fallbackSource;
  let audioPool = [];
  let audioPoolIndex = 0;
  let lastClick = 0;
  const ignoredKeys = new Set([
    "Shift",
    "Control",
    "Alt",
    "Meta",
    "CapsLock",
    "Tab",
    "Escape",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Home",
    "End",
    "PageUp",
    "PageDown"
  ]);

  const editableField = (target) => {
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return false;
    return !["range", "checkbox", "radio", "submit", "button", "hidden"].includes(target.type);
  };

  const getAudioContext = () => {
    audioContext ||= new AudioContext();
    if (audioContext.state === "suspended") audioContext.resume();
    return audioContext;
  };

  const clickDataUri = () => {
    if (fallbackSource) return fallbackSource;

    const sampleRate = 16000;
    const duration = 0.036;
    const samples = Math.floor(sampleRate * duration);
    const dataSize = samples * 2;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);

    const writeString = (offset, value) => {
      for (let index = 0; index < value.length; index += 1) {
        view.setUint8(offset + index, value.charCodeAt(index));
      }
    };

    writeString(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, dataSize, true);

    for (let index = 0; index < samples; index += 1) {
      const decay = 1 - index / samples;
      const tone = Math.sin((2 * Math.PI * 1300 * index) / sampleRate);
      const click = (Math.random() * 2 - 1) * 0.35;
      const sample = Math.max(-1, Math.min(1, (tone * 0.65 + click) * decay * 0.28));
      view.setInt16(44 + index * 2, sample * 32767, true);
    }

    const bytes = new Uint8Array(buffer);
    let binary = "";
    for (let index = 0; index < bytes.length; index += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
    }
    fallbackSource = `data:audio/wav;base64,${btoa(binary)}`;
    return fallbackSource;
  };

  const playFallbackClick = () => {
    if (!canUseAudioElement) return;
    const source = clickDataUri();
    if (!audioPool[audioPoolIndex]) {
      audioPool[audioPoolIndex] = document.createElement("audio");
      audioPool[audioPoolIndex].src = source;
      audioPool[audioPoolIndex].preload = "auto";
    }
    const audio = audioPool[audioPoolIndex];
    audioPoolIndex = (audioPoolIndex + 1) % 4;
    audio.volume = 0.16;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  };

  const playKeyClick = (key = "") => {
    const now = performance.now();
    if (now - lastClick < 34) return;
    lastClick = now;

    if (!AudioContext) {
      playFallbackClick();
      return;
    }

    const context = getAudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    const lowerTone = key === "Backspace" || key === "Delete" || key === "Enter";
    const frequency = lowerTone ? 520 : 980 + Math.random() * 260;
    const start = context.currentTime;

    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(frequency, start);
    filter.type = "highpass";
    filter.frequency.setValueAtTime(420, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.026, start + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.038);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.045);
  };

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      if (ignoredKeys.has(event.key) || !editableField(event.target)) return;
      playKeyClick(event.key);
    },
    true
  );

  document.addEventListener(
    "input",
    (event) => {
      if (!editableField(event.target)) return;
      playKeyClick();
    },
    true
  );
}

function initSearchForms() {
  qsa("[data-search-form]").forEach((form) => {
    const input = qs("input", form);
    const runSearch = () => {
      const query = input?.value.trim();
      const target = query ? `productos.html?buscar=${encodeURIComponent(query)}` : "productos.html";
      window.location.href = target;
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      runSearch();
    });

    input?.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      runSearch();
    });
  });
}

function initQuoteForms() {
  qsa("[data-quote-form], [data-detail-quote-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = qs("[data-form-status]", form) || qs("[data-form-status]");
      if (status) {
        status.textContent = "Solicitud registrada. Un asesor comercial te contactara en breve.";
      }
      form.reset();
    });
  });

  qsa(".newsletter").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.reset();
    });
  });
}

function renderFeaturedProducts() {
  const container = qs("[data-featured-products]");
  if (!container) return;

  const featured = products.filter((product) => product.featured).slice(0, 3);
  const [primary, ...secondary] = featured;
  container.innerHTML = `
    ${homeFeatureCard(primary)}
    <div class="side-units">
      ${secondary.map(homeMiniCard).join("")}
      <a class="inventory-cta glass-panel" href="productos.html" data-reveal>
        <span class="eyebrow">Inventario completo</span>
        <strong>Explora unidades por marca, precio, año y categoria.</strong>
        <i data-lucide="arrow-up-right"></i>
      </a>
    </div>
  `;
  initReveal();
  initIcons();
}

function homeFeatureCard(product) {
  return `
    <article class="feature-unit" data-reveal>
      <a class="feature-unit-media" href="detalle-producto.html?id=${product.id}" aria-label="Ver ${product.name}">
        <img src="${cardImage(product.images[0], 1200, 760)}" alt="${product.name}" loading="lazy">
        <div class="badge-row">
          <span class="badge hot">${product.condition}</span>
          <span class="badge">${product.year}</span>
        </div>
      </a>
      <div class="feature-unit-body">
        <span class="eyebrow">${product.brand}</span>
        <div class="feature-unit-title">
          <div>
            <h3>${product.name}</h3>
            <p>${product.model} | ${product.type}</p>
          </div>
          <strong>${currency.format(product.price)}</strong>
        </div>
        <div class="unit-kpis">
          <span><strong>${product.power}</strong>Potencia</span>
          <span><strong>${product.mileage}</strong>Kilometraje</span>
          <span><strong>${product.hours}</strong>Horas</span>
          <span><strong>${product.location}</strong>Ubicacion</span>
        </div>
        <div class="feature-actions">
          <a class="btn btn-primary" href="detalle-producto.html?id=${product.id}">
            <i data-lucide="clipboard-list"></i>
            Ver ficha
          </a>
          <a class="btn btn-ghost" href="productos.html">
            Comparar stock
            <i data-lucide="arrow-up-right"></i>
          </a>
        </div>
      </div>
    </article>
  `;
}

function homeMiniCard(product) {
  return `
    <article class="mini-unit" data-reveal>
      <a class="mini-unit-media" href="detalle-producto.html?id=${product.id}" aria-label="Ver ${product.name}">
        <img src="${cardImage(product.images[0], 520, 420)}" alt="${product.name}" loading="lazy">
      </a>
      <div class="mini-unit-body">
        <span>${product.brand} | ${product.year}</span>
        <h3>${product.name}</h3>
        <p>${product.power} · ${product.condition}</p>
        <strong>${currency.format(product.price)}</strong>
      </div>
      <a class="details-link" href="detalle-producto.html?id=${product.id}" aria-label="Ver detalles">
        <i data-lucide="arrow-up-right"></i>
      </a>
    </article>
  `;
}

function initCatalog() {
  const grid = qs("[data-products-grid]");
  if (!grid) return;

  const controls = {
    search: qs('[data-filter="search"]'),
    brand: qs('[data-filter="brand"]'),
    category: qs('[data-filter="category"]'),
    condition: qs('[data-filter="condition"]'),
    year: qs('[data-filter="year"]'),
    price: qs('[data-filter="price"]'),
    type: qs('[data-filter="type"]'),
    sort: qs("[data-sort]")
  };

  fillSelect(controls.brand, unique("brand"));
  fillSelect(controls.category, unique("category"));
  fillSelect(controls.condition, unique("condition"));
  fillSelect(controls.type, unique("type"));

  const params = new URLSearchParams(window.location.search);
  const mappings = [
    ["buscar", "search"],
    ["marca", "brand"],
    ["categoria", "category"],
    ["estado", "condition"],
    ["tipo", "type"]
  ];

  mappings.forEach(([param, key]) => {
    if (params.has(param) && controls[key]) {
      controls[key].value = params.get(param);
    }
  });

  const update = () => {
    qs("[data-year-output]").textContent = controls.year.value;
    qs("[data-price-output]").textContent = `Hasta ${currency.format(Number(controls.price.value))}`;

    const query = controls.search.value.trim().toLowerCase();
    let filtered = products.filter((product) => {
      const matchesSearch = !query || [product.name, product.model, product.brand, product.category, product.type]
        .join(" ")
        .toLowerCase()
        .includes(query);
      const matchesBrand = !controls.brand.value || product.brand === controls.brand.value;
      const matchesCategory = !controls.category.value || product.category === controls.category.value;
      const matchesCondition = !controls.condition.value || product.condition === controls.condition.value;
      const matchesType = !controls.type.value || product.type === controls.type.value;
      const matchesYear = product.year >= Number(controls.year.value);
      const matchesPrice = product.price <= Number(controls.price.value);
      return matchesSearch && matchesBrand && matchesCategory && matchesCondition && matchesType && matchesYear && matchesPrice;
    });

    filtered = sortProducts(filtered, controls.sort.value);
    grid.innerHTML = filtered.map(productCard).join("");
    qs("[data-result-count]").textContent = filtered.length;
    qs("[data-empty-state]")?.classList.toggle("is-visible", filtered.length === 0);
    initReveal();
    initIcons();
  };

  Object.values(controls).forEach((control) => {
    control?.addEventListener("input", update);
    control?.addEventListener("change", update);
  });

  qs("[data-reset-filters]")?.addEventListener("click", () => {
    Object.entries(controls).forEach(([key, control]) => {
      if (!control || key === "sort") return;
      if (key === "year") control.value = "2011";
      else if (key === "price") control.value = "320000";
      else control.value = "";
    });
    controls.sort.value = "featured";
    update();
  });

  update();
}

function productCard(product) {
  return `
    <article class="product-card" data-reveal>
      <a class="product-media" href="detalle-producto.html?id=${product.id}" aria-label="Ver ${product.name}">
        <img src="${cardImage(product.images[0])}" alt="${product.name}" loading="lazy">
        <div class="badge-row">
          <span class="badge hot">${product.condition}</span>
          <span class="badge">${product.year}</span>
        </div>
      </a>
      <div class="product-body">
        <span class="eyebrow">${product.brand}</span>
        <h3>${product.name}</h3>
        <p class="product-model">${product.model} | ${product.category}</p>
        <div class="product-specs">
          <span><strong>${product.power}</strong>Potencia</span>
          <span><strong>${product.mileage}</strong>Kilometraje</span>
          <span><strong>${product.hours}</strong>Horas de uso</span>
          <span><strong>${product.state}</strong>Estado</span>
        </div>
        <div class="product-footer">
          <span class="price">${currency.format(product.price)}</span>
          <a class="details-link" href="detalle-producto.html?id=${product.id}" aria-label="Ver detalles">
            <i data-lucide="arrow-up-right"></i>
          </a>
        </div>
      </div>
    </article>
  `;
}

function unique(key) {
  return [...new Set(products.map((product) => product[key]))].sort();
}

function cardImage(url, width = 900, height = 650) {
  if (!url.includes("images.unsplash.com")) return url;
  const base = url.split("?")[0];
  return `${base}?auto=format&fit=crop&w=${width}&h=${height}&crop=entropy&q=80`;
}

function fillSelect(select, values) {
  if (!select) return;
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function sortProducts(items, mode) {
  const sorted = [...items];
  if (mode === "priceAsc") sorted.sort((a, b) => a.price - b.price);
  if (mode === "priceDesc") sorted.sort((a, b) => b.price - a.price);
  if (mode === "yearDesc") sorted.sort((a, b) => b.year - a.year);
  if (mode === "featured") sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
  return sorted;
}

function initProductDetail() {
  const container = qs("[data-product-detail]");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const product = products.find((item) => item.id === params.get("id")) || products[0];
  const related = products
    .filter((item) => item.id !== product.id && (item.category === product.category || item.brand === product.brand))
    .slice(0, 3);

  document.title = `${product.name} ${product.year} | TitanMaq Capital`;
  qs("[data-dynamic-description]")?.setAttribute(
    "content",
    `${product.name} ${product.model}: ${product.power}, ${product.hours}, ${product.condition}, precio ${currency.format(product.price)} en ${product.location}.`
  );
  qs("[data-dynamic-og-title]")?.setAttribute("content", `${product.name} | TitanMaq Capital`);
  qs("[data-whatsapp-detail]")?.setAttribute(
    "href",
    `https://wa.me/51950920030?text=${encodeURIComponent(`Hola, quiero cotizar ${product.name} ${product.model} ${product.year}`)}`
  );

  container.innerHTML = `
    <section class="detail-shell section-shell">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Inicio</a>
        <span>/</span>
        <a href="productos.html">Inventario</a>
        <span>/</span>
        <strong>${product.name}</strong>
      </nav>

      <div class="detail-top">
        <div class="product-gallery" data-reveal>
          <div class="main-slide">
            <img data-main-image src="${product.images[0]}" alt="${product.name}">
            <div class="slider-controls">
              <button class="icon-btn" data-slide-prev aria-label="Imagen anterior"><i data-lucide="chevron-left"></i></button>
              <button class="icon-btn" data-slide-next aria-label="Imagen siguiente"><i data-lucide="chevron-right"></i></button>
            </div>
          </div>
          <div class="thumb-grid">
            ${product.images
              .map(
                (image, index) => `
                  <button class="thumb ${index === 0 ? "is-active" : ""}" data-thumb="${index}" aria-label="Ver imagen ${index + 1}">
                    <img src="${image}" alt="${product.name} vista ${index + 1}" loading="lazy">
                  </button>
                `
              )
              .join("")}
          </div>
        </div>

        <aside class="detail-summary glass-panel" data-reveal>
          <span class="eyebrow">${product.brand} | ${product.category}</span>
          <h1>${product.name}</h1>
          <p class="lead">${product.model} con configuracion ${product.type.toLowerCase()}, inspeccion tecnica y disponibilidad para evaluacion comercial.</p>
          <div class="summary-meta">
            <span><strong>${product.year}</strong>Año</span>
            <span><strong>${product.condition}</strong>Condicion</span>
            <span><strong>${product.power}</strong>Potencia</span>
            <span><strong>${product.location}</strong>Ubicacion</span>
          </div>
          <div class="detail-price">
            <span>Precio de referencia</span>
            <strong>${currency.format(product.price)}</strong>
          </div>
          <div class="detail-actions">
            <a class="btn btn-primary" href="#cotizar"><i data-lucide="send"></i>Cotizar ahora</a>
            <a class="btn btn-ghost" target="_blank" rel="noopener" href="https://wa.me/51950920030?text=${encodeURIComponent(
              `Hola, quiero informacion de ${product.name}`
            )}"><i data-lucide="message-circle"></i>WhatsApp</a>
          </div>
        </aside>
      </div>

      <div class="detail-sections">
        <div>
          <section class="spec-panel" data-reveal>
            <h2>Ficha tecnica</h2>
            <div class="spec-table">
              ${specRow("Motor", product.engine)}
              ${specRow("Potencia", product.power)}
              ${specRow("Peso / PBV", product.weight)}
              ${specRow("Año", product.year)}
              ${specRow("Horas de uso", product.hours)}
              ${specRow("Kilometraje", product.mileage)}
              ${specRow("Transmision", product.transmission)}
              ${specRow("Combustible", product.fuel)}
              ${specRow("Estado", product.state)}
              ${specRow("Ubicacion", product.location)}
            </div>
          </section>

          <section class="features-panel" data-reveal>
            <h2>Caracteristicas</h2>
            <ul class="features-list">
              ${product.features.map((feature) => `<li>${feature}</li>`).join("")}
            </ul>
          </section>

          <section class="video-panel" data-reveal>
            <h2>Video operativo</h2>
            <div class="video-shell">
              <video controls playsinline poster="${product.images[0]}">
                <source src="${product.video}" type="video/mp4">
                Tu navegador no puede reproducir este video.
              </video>
            </div>
          </section>
        </div>

        <aside class="quote-card glass-panel" id="cotizar" data-reveal>
          <h2>Cotizar unidad</h2>
          <p>Recibe ficha ampliada, opciones de credito, disponibilidad y agenda de inspeccion.</p>
          <form data-detail-quote-form>
            <label>
              Nombre
              <input type="text" name="nombre" required placeholder="Nombre completo">
            </label>
            <label>
              Telefono
              <input type="tel" name="telefono" required placeholder="+51 999 999 999">
            </label>
            <label>
              Empresa
              <input type="text" name="empresa" placeholder="Razon social">
            </label>
            <label>
              Mensaje
              <textarea name="mensaje">Estoy interesado en ${product.name} ${product.model} ${product.year}.</textarea>
            </label>
            <button class="btn btn-primary" type="submit"><i data-lucide="send"></i>Enviar cotizacion</button>
            <p class="form-status" data-form-status></p>
          </form>
        </aside>

      </div>

      <section class="related-panel" data-reveal>
        <h2>Vehiculos relacionados</h2>
        <div class="related-grid">
          ${related.map(productCard).join("")}
        </div>
      </section>
    </section>
  `;

  initGallery(product);
  initReveal();
  initQuoteForms();
  initIcons();
}

function specRow(label, value) {
  return `
    <div class="spec-row">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `;
}

function initGallery(product) {
  const main = qs("[data-main-image]");
  const thumbs = qsa("[data-thumb]");
  const next = qs("[data-slide-next]");
  const prev = qs("[data-slide-prev]");
  let active = 0;

  if (!main || !thumbs.length) return;

  const setSlide = (index) => {
    active = (index + product.images.length) % product.images.length;
    main.src = product.images[active];
    thumbs.forEach((thumb) => thumb.classList.toggle("is-active", Number(thumb.dataset.thumb) === active));
  };

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => setSlide(Number(thumb.dataset.thumb)));
  });

  next?.addEventListener("click", () => setSlide(active + 1));
  prev?.addEventListener("click", () => setSlide(active - 1));
}
