let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const botonesAgregar = document.querySelectorAll(".agregar-carrito");
const carritoIcono = document.getElementById("carrito-icono");
const carritoPanel = document.getElementById("carrito-panel");
const cerrarCarrito = document.getElementById("cerrar-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total");
const btnVaciar = document.getElementById("vaciar-carrito");
const btnComprar = document.getElementById("comprar-btn");

const carritoNavbar = document.getElementById("carrito-navbar");

carritoNavbar.addEventListener("click", (e) => {
  e.preventDefault();
  carritoPanel.classList.add("abierto");
});

cerrarCarrito.addEventListener("click", () => {
  carritoPanel.classList.remove("abierto");
});


botonesAgregar.forEach((btn) => {
  btn.addEventListener("click", agregarProducto);
});

function agregarProducto(e) {
  const producto = e.target.parentElement;

  const nombre = producto.querySelector("h3").textContent;
  const precio = parseFloat(producto.querySelector(".precio").textContent.replace("$", "").replace(".", ""));

  const existe = carrito.find((item) => item.nombre === nombre);

  if (existe) {
    existe.cantidad++;
  } else {
    carrito.push({
      nombre,
      precio,
      cantidad: 1,
    });
  }

  actualizarCarrito();
}

function actualizarCarrito() {
  listaCarrito.innerHTML = "";

  carrito.forEach((item) => {
    const fila = document.createElement("li");
    fila.innerHTML = `
      <span>${item.nombre} x${item.cantidad}</span>
      <span>$${(item.precio * item.cantidad).toLocaleString()}</span>
    `;
    listaCarrito.appendChild(fila);
  });

  const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
  totalCarrito.textContent = "$" + total.toLocaleString();

  localStorage.setItem("carrito", JSON.stringify(carrito));
}

btnVaciar.addEventListener("click", () => {
  carrito = [];
  actualizarCarrito();
});

btnComprar.addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }

  alert("¡Compra realizada! Gracias por elegirnos en PXQ.PIZZAS 🍕✨");

  carrito = [];
  actualizarCarrito();
});

actualizarCarrito();
