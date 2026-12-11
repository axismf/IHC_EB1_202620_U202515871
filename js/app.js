// ==========================================================================
// LÓGICA PRINCIPAL DE EXPLORA PERÚ (IHC)
// Maneja:
// - Estado del Segmento Objetivo (SO 1, SO 2, SO 3) desde el Index Madre
// - Modo Accesible (A+) automático en SO 3 o manual en cualquier vista
// - Ocultamiento dinámico de "Perfil" en Modo Accesible
// - Caché de búsquedas recientes (localStorage) para Segmento 1
// - Carrito transparente y Confirmación "Durante el viaje"
// - Simulación conceptual del Asistente de Voz IA + MCP
// ==========================================================================

const SO_METADATA = {
  "1": {
    badge: "SO 1: Turista Estándar",
    desc: "Enfoque: Caché de búsquedas, proveedores verificados, reseñas y desglose transparente de gastos."
  },
  "2": {
    badge: "SO 2: Turista con Niños",
    desc: "Enfoque: Restricciones por edad, sugerencias infantiles y alternativas similares aptas para niños."
  },
  "3": {
    badge: "SO 3: Adulto Mayor / Discapacidad",
    desc: "Enfoque: Modo Accesible activo (fuente ampliada, Perfil oculto) + Boceto Asistente de Voz IA (MCP)."
  }
};

// Obtener o definir SO activo
function getSegmentoActivo() {
  const params = new URLSearchParams(window.location.search);
  const urlSo = params.get("so");
  if (urlSo && ["1", "2", "3"].includes(urlSo)) {
    sessionStorage.setItem("segmentoActivo", urlSo);
    return urlSo;
  }
  return sessionStorage.getItem("segmentoActivo") || "1";
}

function cambiarSegmentoGlobal(so) {
  sessionStorage.setItem("segmentoActivo", so);
  if (so === "3") {
    sessionStorage.setItem("modoAccesible", "true");
  } else {
    sessionStorage.setItem("modoAccesible", "false");
  }
  window.location.reload();
}

// Modo Accesible (A+)
function aplicarEstadoAccesibilidad(so) {
  const savedAcc = sessionStorage.getItem("modoAccesible");
  const isAcc = savedAcc !== null ? savedAcc === "true" : so === "3";
  if (isAcc) {
    document.body.classList.add("modo-accesible");
  } else {
    document.body.classList.remove("modo-accesible");
  }
  const btnAcc = document.getElementById("btn-accesible-toggle");
  if (btnAcc) {
    btnAcc.innerHTML = isAcc ? "♿ Modo Accesible: ON" : "A+ Modo Accesible";
  }
}

function toggleModoAccesible() {
  const currentlyAcc = document.body.classList.contains("modo-accesible");
  sessionStorage.setItem("modoAccesible", (!currentlyAcc).toString());
  aplicarEstadoAccesibilidad(getSegmentoActivo());
}

// Renderizar Barra Superior de Evaluación IHC + Navbar + Modales Globales
function initGlobalShell(activePage) {
  const so = getSegmentoActivo();
  const meta = SO_METADATA[so];

  // 1. Barra académica superior
  const evalBar = document.getElementById("ihc-eval-bar");
  if (evalBar) {
    evalBar.innerHTML = `
      <div class="ihc-eval-info">
        <span class="ihc-badge">🎓 PROYECTO IHC — ${meta.badge}</span>
        <span>${meta.desc}</span>
      </div>
      <div class="ihc-eval-actions">
        <span>Cambiar vista:</span>
        <button class="ihc-switch-btn ${so === '1' ? 'active' : ''}" onclick="cambiarSegmentoGlobal('1')">SO 1: Turista</button>
        <button class="ihc-switch-btn ${so === '2' ? 'active' : ''}" onclick="cambiarSegmentoGlobal('2')">SO 2: Con Niños</button>
        <button class="ihc-switch-btn ${so === '3' ? 'active' : ''}" onclick="cambiarSegmentoGlobal('3')">SO 3: Adulto Mayor</button>
        <a href="index.html" class="ihc-home-link">← Index Madre</a>
      </div>
    `;
  }

  // 2. Navbar Global
  const navbar = document.getElementById("global-navbar");
  if (navbar) {
    const cartCount = getCarrito().reduce((acc, item) => acc + item.cantidad, 0);
    navbar.innerHTML = `
      <div class="navbar-inner">
        <a href="home.html" class="brand-logo">
          <div class="brand-icon">🧭</div>
          <span>Explora <em>Perú</em></span>
        </a>
        <div class="nav-links">
          <a href="home.html" class="nav-item ${activePage === 'home' ? 'active' : ''}">Inicio</a>
          <a href="catalogo.html" class="nav-item ${activePage === 'catalogo' ? 'active' : ''}">Categorías</a>
          <button id="btn-accesible-toggle" class="btn-accesible-toggle" onclick="toggleModoAccesible()" title="Activa alto contraste, letra grande y simplifica la barra">
            A+ Modo Accesible
          </button>
          <button class="btn-ia-nav" onclick="abrirModalIA()" title="Boceto conceptual de compra asistida por voz mediante MCP">
            🎙️ Asistente Voz IA
          </button>
          <button id="nav-perfil" class="nav-item nav-perfil-mock" onclick="alert('Módulo Perfil: Solo bosquejo visual en el Navbar (fuera de alcance del prototipo sin login). En el Segmento 3 se oculta automáticamente mediante el Modo Accesible.')">
            👤 Perfil
          </button>
          <a href="carrito.html" class="btn-cart-nav">
            🛒 Carrito <span class="cart-badge" id="navbar-cart-count">${cartCount}</span>
          </a>
        </div>
      </div>
    `;
  }

  // 3. Inyectar Modal Conceptual del Asistente IA + MCP (Segmento 3)
  if (!document.getElementById("modal-ia-mcp")) {
    const modalDiv = document.createElement("div");
    modalDiv.id = "modal-ia-mcp";
    modalDiv.className = "modal-backdrop";
    modalDiv.innerHTML = `
      <div class="modal-window">
        <div class="modal-header">
          <div>
            <strong>🎙️ Asistente de Voz Explora Perú (IA + MCP)</strong>
            <div style="font-size:0.8rem; opacity:0.85;">Boceto conceptual de interfaz conversacional (Segmento 3)</div>
          </div>
          <button class="modal-close" onclick="cerrarModalIA()">✕</button>
        </div>
        <div class="modal-body">
          <p style="color:var(--text-muted); font-size:0.92rem; margin-bottom:10px;">
            Diseñado para que adultos mayores o personas con discapacidad puedan buscar y reservar sin depender de familiares, conectando la voz con operadores verificados vía <strong>Model Context Protocol (MCP)</strong>.
          </p>
          <div style="text-align:center; background:var(--primary-soft); padding:16px; border-radius:12px; border:1px solid var(--primary-border);">
            <button class="mic-pulse-btn" onclick="simularComandoVoz(0)" title="Simular comando de voz">🎙️</button>
            <div style="font-weight:700; color:var(--primary-dark);">Presiona el micrófono o prueba un comando de ejemplo:</div>
            <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap; margin-top:10px;">
              <button class="cache-chip" onclick="simularComandoVoz(0)">"Paseo en Cusco sin caminatas"</button>
              <button class="cache-chip" onclick="simularComandoVoz(1)">"Aguas termales con enfermera"</button>
            </div>
          </div>

          <div id="ia-dialog-box" style="margin-top:16px;">
            <div style="background:#F3F4F6; padding:12px; border-radius:8px; margin-bottom:10px;">
              <strong>🗣️ Usuario (Voz detectada):</strong>
              <p id="ia-user-quote" style="font-style:italic; margin-top:4px;">"Quiero un paseo tranquilo en Cusco para 2 adultos mayores este sábado, sin escaleras."</p>
            </div>

            <div class="mcp-terminal" id="ia-mcp-log">
              <div>[MCP Client] → Conectando servidor: mcp://explora-peru/operadores-accesibles</div>
              <div>[MCP Tool: buscar_accesible] → Filtro: destino="Cusco", movilidad="rampa/plano"</div>
              <div>[MCP Response] → 1 coincidencia verificada: "Experiencia Inclusiva en Moray" (S/ 120 c/u)</div>
            </div>

            <div style="background:var(--accent-soft); border:2px solid var(--accent); padding:16px; border-radius:10px; display:flex; justify-content:space-between; align-items:center; gap:14px;">
              <div>
                <span style="font-size:0.78rem; font-weight:800; color:var(--accent-hover); text-transform:uppercase;">Propuesta de Compra por Voz (MCP)</span>
                <h4 id="ia-propuesta-titulo" style="margin:4px 0;">Experiencia Inclusiva en Moray y Maras (x2)</h4>
                <div id="ia-propuesta-precio" style="font-size:0.9rem; color:var(--text-muted);">Total todo incluido: <strong>S/ 240.00</strong> • Operador: Cusco Vivo Tours</div>
              </div>
              <button id="ia-confirm-btn" class="btn btn-accent" onclick="confirmarCompraPorVoz('moray-inclusivo')">
                ✅ Confirmar por Voz
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalDiv);
  }

  aplicarEstadoAccesibilidad(so);
}

function abrirModalIA() {
  document.getElementById("modal-ia-mcp").classList.add("open");
}

function cerrarModalIA() {
  document.getElementById("modal-ia-mcp").classList.remove("open");
}

function simularComandoVoz(idx) {
  const escenarios = [
    {
      quote: '"Quiero un paseo tranquilo en Cusco para 2 adultos mayores este sábado, sin escaleras."',
      log: `<div>[MCP Client] → Conectando servidor: mcp://explora-peru/operadores-accesibles</div>
            <div>[MCP Tool: buscar_accesible] → Filtro: destino="Cusco", movilidad="rampa/plano"</div>
            <div>[MCP Response] → Coincidencia verificada: "Experiencia Inclusiva en Moray" (S/ 120 c/u)</div>`,
      titulo: "Experiencia Inclusiva en Moray y Maras (x2)",
      precio: "Total todo incluido: <strong>S/ 240.00</strong> • Operador: Cusco Vivo Tours",
      id: "moray-inclusivo"
    },
    {
      quote: '"Busco baños termales cerca de Lima con barandas y asistencia médica para el domingo."',
      log: `<div>[MCP Client] → Conectando servidor: mcp://explora-peru/bienestar-senior</div>
            <div>[MCP Tool: filtrar_salud] → Filtro: asistencia="enfermera", acceso="barandas"</div>
            <div>[MCP Response] → Coincidencia verificada: "Circuito Termal y Relax en Churín" (S/ 100 c/u)</div>`,
      titulo: "Circuito Termal y Relax en Churín (x2)",
      precio: "Total todo incluido: <strong>S/ 200.00</strong> • Operador: Ruta Salud & Termas Perú",
      id: "banos-termales-churin"
    }
  ];
  const sc = escenarios[idx] || escenarios[0];
  document.getElementById("ia-user-quote").textContent = sc.quote;
  document.getElementById("ia-mcp-log").innerHTML = sc.log;
  document.getElementById("ia-propuesta-titulo").textContent = sc.titulo;
  document.getElementById("ia-propuesta-precio").innerHTML = sc.precio;
  document.getElementById("ia-confirm-btn").setAttribute("onclick", `confirmarCompraPorVoz('${sc.id}')`);
}

function confirmarCompraPorVoz(actId) {
  agregarAlCarrito(actId, 2, false);
  cerrarModalIA();
  window.location.href = "carrito.html?confirmado=voice";
}

// ==========================================================================
// CACHÉ DE BÚSQUEDAS RECIENTES (LOCALSTORAGE - SEGMENTO 1)
// ==========================================================================
function getCacheBusquedas() {
  const defaultCache = ["Moray Inclusivo", "Islas Ballestas Paracas", "Barranco Gastronómico"];
  try {
    const raw = localStorage.getItem("explora_cache_busquedas");
    if (!raw) {
      localStorage.setItem("explora_cache_busquedas", JSON.stringify(defaultCache));
      return defaultCache;
    }
    return JSON.parse(raw);
  } catch (e) {
    return defaultCache;
  }
}

function guardarBusquedaEnCache(termino) {
  const clean = termino.trim();
  if (!clean) return;
  let lista = getCacheBusquedas();
  lista = [clean, ...lista.filter(item => item.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
  localStorage.setItem("explora_cache_busquedas", JSON.stringify(lista));
}

function limpiarCacheBusquedas() {
  localStorage.setItem("explora_cache_busquedas", JSON.stringify([]));
  if (typeof renderCacheChips === "function") renderCacheChips();
}

// ==========================================================================
// CARRITO TRANSPARENTE (LOCALSTORAGE)
// ==========================================================================
function getCarrito() {
  try {
    const raw = localStorage.getItem("explora_carrito");
    if (!raw) {
      // Pre-cargar 1 actividad de ejemplo para facilitar evaluación directa en pantalla 4
      const inicial = [{ id: "moray-inclusivo", cantidad: 2 }];
      localStorage.setItem("explora_carrito", JSON.stringify(inicial));
      return inicial;
    }
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

function agregarAlCarrito(idActividad, cantidad = 1, redirigir = true) {
  const carrito = getCarrito();
  const existente = carrito.find(item => item.id === idActividad);
  if (existente) {
    existente.cantidad += cantidad;
  } else {
    carrito.push({ id: idActividad, cantidad: cantidad });
  }
  localStorage.setItem("explora_carrito", JSON.stringify(carrito));
  const badge = document.getElementById("navbar-cart-count");
  if (badge) {
    badge.textContent = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  }
  if (redirigir) {
    window.location.href = "carrito.html";
  }
}

function eliminarDelCarrito(idActividad) {
  const carrito = getCarrito().filter(item => item.id !== idActividad);
  localStorage.setItem("explora_carrito", JSON.stringify(carrito));
  window.location.reload();
}
