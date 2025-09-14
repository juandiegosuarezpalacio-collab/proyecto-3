/* JUANDI TOUR – deploy build (no JSON fetch) */
(() => {
  'use strict';

  // ----- Config contacto -----
  const CONTACT = { whatsappIntl: '573154137032', email: '' };

  // WhatsApp links
  (function applyContact(){
    const waUrl = CONTACT.whatsappIntl ? `https://wa.me/${CONTACT.whatsappIntl}?text=Hola%20Juandi%20Tour%2C%20quiero%20reservar%20un%20recorrido` : '#';
    const waBtn = document.getElementById('cta-whatsapp');
    const waA = document.getElementById('contact-whatsapp');
    if (waBtn) waBtn.href = waUrl;
    if (waA) { waA.href = waUrl; waA.textContent = CONTACT.whatsappIntl || 'Agregar número'; }
    const mailA = document.getElementById('contact-email');
    if (mailA) mailA.href = CONTACT.email ? `mailto:${CONTACT.email}` : '#';
  })();

  // Single QR
  (function makeQR(){
    const el = document.getElementById('qr-unico');
    if (el && window.QRCode) new QRCode(el, { text: window.location.href.split('#')[0], width: 128, height: 128 });
  })();

  // ----- Imágenes asignadas desde PDF -----
  const IMG = {
    cocora:   "images/pdfimg_p4_12.png",
    filandia: "images/pdfimg_p5_15.png",
    recuca:   "images/pdfimg_p6_18.png",
    termales: "images/pdfimg_p7_21.png",
    balsaje:  "images/pdfimg_p2_4.png"
  };

  // ----- Tours embebidos -----
  const tours = [
    {
      id: "tour-cocora-salento",
      title: "City Tour Opción 1 – Cocora y Salento",
      summary: "Caminata por el Valle de Cocora (palma de cera, miradores y naturaleza) y visita a Salento (Calle Real, mirador, artesanías y gastronomía).",
      schedule: "Salida 8:00 AM | Regreso 5:00 PM",
      duration: "Día completo",
      includes: ["Transporte", "Guía local", "Tiempo para fotos"],
      image: IMG.cocora
    },
    {
      id: "tour-quimbaya-filandia-recuca",
      title: "City Tour Opción 2 – Quimbaya, Filandia y Finca Cafetera Recuca",
      summary: "Filandia (mirador y artesanías), experiencia cafetera completa en la Finca Recuca y cierre en Quimbaya.",
      schedule: "Salida 8:00 AM",
      duration: "Medio día – Día completo",
      includes: ["Transporte", "Guía especializado"],
      image: IMG.filandia
    },
    {
      id: "tour-recuca-casa-al-reves-pueblo",
      title: "City Tour Opción 3 – Recuca (Finca Cafetera), Casa al Revés y Pueblo",
      summary: "Inmersión cafetera en Recuca; fotos en la Casa al Revés; paseo por el pueblo cercano.",
      schedule: "Salida 8:00 AM",
      duration: "Medio día",
      includes: ["Transporte", "Guía"],
      image: IMG.recuca
    },
    {
      id: "tour-termas",
      title: "Termales",
      summary: "Relájate en cálidas aguas termales; plan perfecto para desconectar y recargar energía.",
      schedule: "Turno recomendado: 8:00 AM",
      duration: "2h 30m aprox.",
      includes: ["Transporte", "Guía"],
      image: IMG.termales
    },
    {
      id: "tour-balsaje",
      title: "¡Nuevo! Balsaje por el Río La Vieja",
      summary: "Balsas de guadua con paisajes cafeteros y baño opcional.",
      schedule: "Salida 8:00 AM | Regreso 3:30 PM aprox.",
      duration: "Medio día – Día completo",
      includes: ["Transporte", "Guía fluvial", "Chaleco", "Seguro básico"],
      image: IMG.balsaje
    }
  ];

  // ----- Rutas del mapa (salidas desde Hotel Campestre Montecarlo) -----
  const routes = {
    "Hotel Campestre Montecarlo": [4.566, -75.751],
    "Valle de Cocora": [4.637, -75.487],
    "Salento": [4.637, -75.570],
    "Filandia": [4.674, -75.659],
    "Recuca": [4.514, -75.646],
    "Quimbaya": [4.623, -75.763],
    "Casa al Revés": [4.514, -75.646],
    "Montenegro (pueblo)": [4.566, -75.751],
    "Termales Santa Rosa": [4.870, -75.542],
    "Puerto Alejandría (Balsaje)": [4.509, -75.806]
  };
  const tourRoutes = {
    "tour-cocora-salento": ["Hotel Campestre Montecarlo","Salento","Valle de Cocora","Hotel Campestre Montecarlo"],
    "tour-quimbaya-filandia-recuca": ["Hotel Campestre Montecarlo","Filandia","Recuca","Quimbaya","Hotel Campestre Montecarlo"],
    "tour-recuca-casa-al-reves-pueblo": ["Hotel Campestre Montecarlo","Recuca","Casa al Revés","Montenegro (pueblo)","Hotel Campestre Montecarlo"],
    "tour-termas": ["Hotel Campestre Montecarlo","Termales Santa Rosa","Hotel Campestre Montecarlo"],
    "tour-balsaje": ["Hotel Campestre Montecarlo","Puerto Alejandría (Balsaje)","Hotel Campestre Montecarlo"]
  };

  // ----- Render de tours -----
  (function renderTours(){
    const container = document.getElementById('tours-list');
    if (!container) return;
    container.innerHTML = '';
    tours.forEach(t => {
      const sec = document.createElement('section');
      sec.id = t.id; sec.className = 'section card'; sec.setAttribute('role','article');
      sec.innerHTML = `
        <div class="card-media"><img src="${t.image}" alt="${t.title}" loading="lazy"></div>
        <div class="card-body">
          <h3>${t.title}</h3>
          <p>${t.summary}</p>
          ${t.schedule ? `<p><strong>Horario:</strong> ${t.schedule}</p>` : ''}
          ${t.duration ? `<p><strong>Duración:</strong> ${t.duration}</p>` : ''}
          ${t.includes?.length ? `<p><strong>Incluye:</strong> ${t.includes.join(', ')}</p>` : ''}
        </div>`;
      container.appendChild(sec);
    });
  })();

  // ----- Mapa -----
  (function initMap(){
    if (!window.L) return;
    const el = document.getElementById('map');
    if (!el) return;
    const map = L.map('map').setView(routes["Hotel Campestre Montecarlo"], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(map);
    Object.entries(routes).forEach(([name, coord]) => L.marker(coord).addTo(map).bindPopup(name));
    const colors = ['#e63946','#ffd166','#06d6a0','#118ab2','#9b5de5','#073b4c'];
    let i = 0;
    Object.values(tourRoutes).forEach(points => {
      const latlngs = points.map(p => routes[p]);
      L.polyline(latlngs, { weight: 4, opacity: .85, color: colors[i % colors.length] }).addTo(map);
      i++;
    });
  })();

  // ----- Pruebas rápidas -----
  try {
    console.assert(document.querySelectorAll('#qr-unico').length === 1, 'QR único');
    console.assert(document.querySelector('#tour-quimbaya-filandia-recuca'), 'Tour Filandia + Recuca existe');
    console.assert(document.querySelector('link[href="css/style.css"]'), 'CSS link presente');
    console.assert(document.querySelector('script[src="js/app.js"]'), 'JS link presente');
  } catch(e) { console.warn(e); }
})();
