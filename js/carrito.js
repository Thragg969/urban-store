const contenedor = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

if (carrito.length === 0) {
  contenedor.innerHTML = `<p class="text-gray-500">Tu carrito está vacío.</p>`;
  totalElemento.textContent = "";
} else {
  let total = 0;

  carrito.forEach(producto => {
    total += producto.precio;

    const item = document.createElement("div");
    item.className = "flex justify-between border-b border-gray-200 pb-3";

    item.innerHTML = `
      <span>${producto.nombre}</span>
      <span>$${producto.precio.toLocaleString("es-CL")}</span>
    `;

    contenedor.appendChild(item);
  });

  totalElemento.textContent = `Total: $${total.toLocaleString("es-CL")}`;
}
