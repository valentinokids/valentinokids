/* =========================================================
   VALENTINO KIDS INDUMENTARIA - Lógica de la tienda
   ========================================================= */

// ⚠️ CONFIGURACIÓN: cambiá el número de WhatsApp por el real
// Formato: código país + área + número, SIN + ni espacios
// Ejemplo Argentina: 5491123456789
const CONFIG = {
  whatsappNumber: "549381338-2231",
};

// =========================================================
// PRODUCTOS (8 prendas de ejemplo - editables)
// Para cambiar una foto: reemplazá el valor de "imagen"
// por la ruta local, ej: "assets/foto1.jpg"
// =========================================================
const PRODUCTOS = [
  {
    id: 1,
    nombre: "Conjunto Buzo + Jogger Osito",
    categoria: "Bebés",
    precio: 18500,
    talles: ["1", "2", "4"],
    imagen: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    nombre: "Body Algodón Estampado",
    categoria: "Bebés",
    precio: 9800,
    talles: ["1", "2", "4", "6"],
    imagen: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    nombre: "Vestido Floral Primavera",
    categoria: "Niñas",
    precio: 22000,
    talles: ["2", "4", "6", "8", "10"],
    imagen: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    nombre: "Conjunto Remera + Pollera",
    categoria: "Niñas",
    precio: 19500,
    talles: ["4", "6", "8", "10"],
    imagen: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    nombre: "Camisa Lino + Bermuda",
    categoria: "Niños",
    precio: 24000,
    talles: ["4", "6", "8", "10"],
    imagen: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    nombre: "Remera Algodón Peinado",
    categoria: "Niños",
    precio: 11500,
    talles: ["2", "4", "6", "8"],
    imagen: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    nombre: "Campera Polar Corderito",
    categoria: "Abrigos",
    precio: 32000,
    talles: ["2", "4", "6", "8", "10"],
    imagen: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    nombre: "Buzo Canguro Frisa",
    categoria: "Abrigos",
    precio: 26500,
    talles: ["4", "6", "8", "10"],
    imagen: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80",
  },
];

// =========================================================
// ESTADO
// =========================================================
let carrito = [];
let categoriaActual = "Todos";
let talleActual = "Todos";
let busquedaActual = "";

// =========================================================
// UTILIDADES
// =========================================================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function formatearPrecio(numero) {
  return "$" + numero.toLocaleString("es-AR");
}

// Imagen de respaldo (SVG pastel) si una foto externa falla
function imagenFallback(nombre) {
  const iniciales = nombre
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="630">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#DDF3FB"/>
          <stop offset="100%" stop-color="#A9DDF2"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <circle cx="300" cy="270" r="90" fill="#FFFFFF" opacity="0.75"/>
      <text x="300" y="295" text-anchor="middle" font-family="Arial, sans-serif"
            font-size="64" font-weight="bold" fill="#4FA8C9">${iniciales}</text>
      <text x="300" y="420" text-anchor="middle" font-family="Arial, sans-serif"
            font-size="24" fill="#5D7485">Valentino Kids</text>
    </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// =========================================================
// LOCALSTORAGE
// =========================================================
function cargarCarrito() {
  try {
    const guardado = JSON.parse(localStorage.getItem("valentino_cart"));
    if (Array.isArray(guardado)) carrito = guardado;
  } catch (e) {
    carrito = [];
  }
}

function guardarCarrito() {
  localStorage.setItem("valentino_cart", JSON.stringify(carrito));
}

// =========================================================
// RENDER DE PRODUCTOS
// =========================================================
function renderProductos() {
  const grid = $("#productosGrid");
  const sinResultados = $("#sinResultados");

  const filtrados = PRODUCTOS.filter((p) => {
    const coincideCategoria =
      categoriaActual === "Todos" || p.categoria === categoriaActual;
    const coincideTalle =
      talleActual === "Todos" || p.talles.includes(talleActual);
    const coincideBusqueda =
      busquedaActual === "" ||
      p.nombre.toLowerCase().includes(busquedaActual.toLowerCase());
    return coincideCategoria && coincideTalle && coincideBusqueda;
  });

  grid.innerHTML = "";

  if (filtrados.length === 0) {
    sinResultados.hidden = false;
    return;
  }
  sinResultados.hidden = true;

  filtrados.forEach((p) => {
    const card = document.createElement("article");
    card.className = "producto-card";

    const opcionesTalles = p.talles
      .map((t) => `<option value="${t}">Talle ${t}</option>`)
      .join("");

    card.innerHTML = `
      <div class="producto-img-wrap">
        <span class="producto-categoria">${p.categoria}</span>
        <img src="${p.imagen}" alt="${p.nombre}" loading="lazy"
             onerror="this.onerror=null; this.src='${imagenFallback(p.nombre)}';" />
      </div>
      <div class="producto-info">
        <h3 class="producto-nombre">${p.nombre}</h3>
        <p class="producto-precio">${formatearPrecio(p.precio)}</p>
        <div class="producto-talle-row">
          <label for="talle-${p.id}">Talle:</label>
          <select id="talle-${p.id}" data-talle-select="${p.id}">
            ${opcionesTalles}
          </select>
        </div>
        <button class="btn-agregar" data-agregar="${p.id}">Agregar al carrito</button>
      </div>
    `;

    grid.appendChild(card);
  });
}

// =========================================================
// CARRITO
// =========================================================
function agregarAlCarrito(idProducto, talle) {
  const producto = PRODUCTOS.find((p) => p.id === idProducto);
  if (!producto) return;

  const existente = carrito.find(
    (item) => item.id === idProducto && item.talle === talle
  );

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
      talle: talle,
      cantidad: 1,
    });
  }

  guardarCarrito();
  renderCarrito();
  mostrarToast(`🛒 ${producto.nombre} (Talle ${talle}) agregado`);
}

function cambiarCantidad(idProducto, talle, delta) {
  const item = carrito.find(
    (i) => i.id === idProducto && i.talle === talle
  );
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto, talle);
    return;
  }

  guardarCarrito();
  renderCarrito();
}

function eliminarDelCarrito(idProducto, talle) {
  carrito = carrito.filter(
    (i) => !(i.id === idProducto && i.talle === talle)
  );
  guardarCarrito();
  renderCarrito();
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  renderCarrito();
  mostrarToast("Carrito vaciado");
}

function calcularTotal() {
  return carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
}

function renderCarrito() {
  const contenedor = $("#cartItems");
  const footer = $("#cartFooter");
  const badge = $("#cartBadge");
  const totalEl = $("#cartTotal");

  const cantidadTotal = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  badge.textContent = cantidadTotal;

  if (carrito.length === 0) {
    contenedor.innerHTML = `
      <div class="cart-vacio">
        <span>🛍️</span>
        Tu carrito está vacío.<br />¡Agregá tus prendas favoritas!
      </div>
    `;
    footer.style.display = "none";
    return;
  }

  footer.style.display = "flex";

  contenedor.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.imagen}" alt="${item.nombre}"
             onerror="this.onerror=null; this.src='${imagenFallback(item.nombre)}';" />
        <div class="cart-item-info">
          <p class="cart-item-nombre">${item.nombre}</p>
          <p class="cart-item-talle">Talle: ${item.talle}</p>
          <p class="cart-item-precio">${formatearPrecio(item.precio)} c/u</p>
        </div>
        <div class="cart-item-controles">
          <div class="cantidad-control">
            <button data-menos="${item.id}" data-talle="${item.talle}" aria-label="Restar">−</button>
            <span>${item.cantidad}</span>
            <button data-mas="${item.id}" data-talle="${item.talle}" aria-label="Sumar">+</button>
          </div>
          <button class="btn-eliminar" data-eliminar="${item.id}" data-talle="${item.talle}">Eliminar</button>
        </div>
      </div>
    `
    )
    .join("");

  totalEl.textContent = formatearPrecio(calcularTotal());
}

// =========================================================
// WHATSAPP
// =========================================================
function enviarPedidoWhatsapp() {
  if (carrito.length === 0) {
    mostrarToast("Tu carrito está vacío");
    return;
  }

  const nombre = $("#clienteNombre").value.trim();
  const total = calcularTotal();

  let mensaje = "¡Hola Valentino Kids! 👋 Quiero hacer este pedido:\n\n";
  if (nombre) mensaje += `👤 Nombre: ${nombre}\n\n`;

  mensaje += "🧾 Detalle del pedido:\n";
  carrito.forEach((item) => {
    mensaje += `• ${item.nombre} — Talle ${item.talle} x${item.cantidad} — ${formatearPrecio(
      item.precio * item.cantidad
    )}\n`;
  });

  mensaje += `\n💰 Total: ${formatearPrecio(total)}\n\n`;
  mensaje += "¿Me confirmás disponibilidad y forma de envío? ¡Gracias! 💙";

  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(
    mensaje
  )}`;
  window.open(url, "_blank");
}

// =========================================================
// UI: DRAWER, MENÚ, TOAST
// =========================================================
function abrirCarrito() {
  $("#cartDrawer").classList.add("open");
  $("#overlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function cerrarCarrito() {
  $("#cartDrawer").classList.remove("open");
  $("#overlay").classList.remove("active");
  $("#nav").classList.remove("open");
  document.body.style.overflow = "";
}

let toastTimeout;
function mostrarToast(texto) {
  const toast = $("#toast");
  toast.textContent = texto;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2400);
}

// =========================================================
// EVENTOS
// =========================================================
function inicializarEventos() {
  // Filtros de categoría
  $("#categoriaFiltros").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    $$("#categoriaFiltros .chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    categoriaActual = btn.dataset.categoria;
    renderProductos();
  });

  // Filtro de talle
  $("#talleFiltro").addEventListener("change", (e) => {
    talleActual = e.target.value;
    renderProductos();
  });

  // Buscador
  $("#buscador").addEventListener("input", (e) => {
    busquedaActual = e.target.value;
    renderProductos();
  });

  // Delegación: agregar al carrito desde las cards
  $("#productosGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-agregar]");
    if (!btn) return;
    const id = Number(btn.dataset.agregar);
    const select = document.querySelector(`[data-talle-select="${id}"]`);
    const talle = select ? select.value : "";
    agregarAlCarrito(id, talle);
  });

  // Delegación: controles dentro del carrito
  $("#cartItems").addEventListener("click", (e) => {
    const btnMas = e.target.closest("[data-mas]");
    const btnMenos = e.target.closest("[data-menos]");
    const btnElim
