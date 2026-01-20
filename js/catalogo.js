const productos = [
  { id: 1, nombre: "Zapatilla Street Negra", precio: 59990 },
  { id: 2, nombre: "Hoodie Urbano Gris", precio: 39990 },
  { id: 3, nombre: "Zapatilla Blanca Classic", precio: 69990 },
];

const contenedor = document.getElementById("catalogo");

productos.forEach(producto => {
  const card = document.createElement("div");
  card.className = `
    border border-gray-200 
    p-6 
    flex 
    flex-col 
    hover:shadow-xl 
    transition
  `;

  card.innerHTML = `
    <div class="h-56 bg-gray-100 mb-6 flex items-center justify-center">
      <span class="text-gray-400 text-sm">Imagen</span>
    </div>

    <h2 class="font-bold text-lg mb-1">
      ${producto.nombre}
    </h2>

    <p class="text-gray-500 mb-6">
      $${producto.precio.toLocaleString("es-CL")}
    </p>

    <button 
      class="mt-auto bg-black text-white py-3 font-bold tracking-wide hover:bg-gray-900 transition"
      onclick="agregarAlCarrito(${producto.id})">
      AGREGAR
    </button>
  `;

  contenedor.appendChild(card);
});

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  carrito.push(producto);
  localStorage.setItem("carrito", JSON.stringify(carrito));

  alert("Producto agregado al carrito 🛒");
}
