
let productos = [];
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const listaProductos = document.getElementById("lista-productos");
const cuerpoCarrito = document.getElementById("cuerpo-carrito");
const contador = document.getElementById("contador");
const totalCarrito = document.getElementById("total");
const mensaje = document.getElementById("mensaje");


function formatearPrecio(numero) {
    return "$" + numero.toLocaleString("es-AR");
}

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function mostrarMensaje(texto) {
    mensaje.textContent = texto;
}

// productos,estan en el json
async function cargarProductos() {
    try {
        const respuesta = await fetch("./productos.json");
        if (!respuesta.ok) {
            throw new Error("Error " + respuesta.status);
        }
        productos = await respuesta.json();
        mostrarProductos();
    } catch (error) {
        listaProductos.innerHTML = '<p class="aviso">No pudimos cargar los paquetes. Probá de nuevo más tarde.</p>';
    }
}

function mostrarProductos() {
    listaProductos.innerHTML = "";
    productos.forEach((producto) => {
        listaProductos.innerHTML += `
            <article class="product-card">
                <img src="${producto.imagen}" alt="${producto.alt}" loading="lazy" class="product-img">
                <div class="product-content">
                    <span class="product-category">${producto.categoria}</span>
                    <h3 class="product-title">${producto.titulo}</h3>
                    <p class="product-description">${producto.descripcion}</p>
                    <p class="product-price">${formatearPrecio(producto.precio)}</p>
                    <button type="button" class="product-button" data-id="${producto.id}">Agregar al carrito</button>
                </div>
            </article>`;
    });
}


function agregarAlCarrito(id) {
    const producto = productos.find((p) => p.id === id);
    const item = carrito.find((p) => p.id === id);

    if (item) {
        item.cantidad++;
    } else {
        carrito.push({ id: producto.id, titulo: producto.titulo, precio: producto.precio, cantidad: 1 });
    }
    guardarCarrito();
    mostrarCarrito();
    mostrarMensaje(producto.titulo + " se agregó al carrito.");
}

function cambiarCantidad(id, cambio) {
    const item = carrito.find((p) => p.id === id);
    item.cantidad += cambio;
    if (item.cantidad <= 0) {
        eliminarDelCarrito(id);
        return;
    }
    guardarCarrito();
    mostrarCarrito();
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter((p) => p.id !== id);
    guardarCarrito();
    mostrarCarrito();
}

function mostrarCarrito() {
    cuerpoCarrito.innerHTML = "";
    let total = 0;
    let cantidadTotal = 0;

    if (carrito.length === 0) {
        cuerpoCarrito.innerHTML = '<tr><td colspan="5">Tu carrito está vacío. Elegí un paquete para empezar.</td></tr>';
    }

    carrito.forEach((item) => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        cantidadTotal += item.cantidad;
        cuerpoCarrito.innerHTML += `
            <tr>
                <td>${item.titulo}</td>
                <td>${formatearPrecio(item.precio)}</td>
                <td>
                    <button type="button" class="btn btn-sm btn-outline-dark" data-accion="restar" data-id="${item.id}" aria-label="Quitar una unidad de ${item.titulo}">-</button>
                    ${item.cantidad}
                    <button type="button" class="btn btn-sm btn-outline-dark" data-accion="sumar" data-id="${item.id}" aria-label="Agregar una unidad de ${item.titulo}">+</button>
                </td>
                <td>${formatearPrecio(subtotal)}</td>
                <td><button type="button" class="btn btn-sm btn-danger" data-accion="eliminar" data-id="${item.id}">Quitar</button></td>
            </tr>`;
    });

    totalCarrito.textContent = formatearPrecio(total);
    contador.textContent = cantidadTotal;
}


listaProductos.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button");
    if (boton) {
        agregarAlCarrito(Number(boton.dataset.id));
    }
});

cuerpoCarrito.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button");
    if (!boton) return;
    const id = Number(boton.dataset.id);

    if (boton.dataset.accion === "sumar") cambiarCantidad(id, 1);
    if (boton.dataset.accion === "restar") cambiarCantidad(id, -1);
    if (boton.dataset.accion === "eliminar") eliminarDelCarrito(id);
});

document.getElementById("btn-vaciar").addEventListener("click", () => {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();
    mostrarMensaje("El carrito quedó vacío.");
});

document.getElementById("btn-comprar").addEventListener("click", () => {
    if (carrito.length === 0) {
        mostrarMensaje("Agregá al menos un paquete antes de finalizar.");
        return;
    }
    carrito = [];
    guardarCarrito();
    mostrarCarrito();
    mostrarMensaje("¡Gracias! Simulamos tu reserva. Te vamos a contactar para confirmar la fecha.");
});


const formulario = document.getElementById("form-contacto");

const campos = [
    { id: "name", valido: (v) => v.trim().length >= 2, error: "Escribí tu nombre." },
    { id: "email", valido: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), error: "Ingresá un correo válido, por ejemplo nombre@correo.com." },
    { id: "message", valido: (v) => v.trim().length >= 10, error: "El mensaje debe tener al menos 10 caracteres." }
];

formulario.addEventListener("submit", (evento) => {
    let todoOk = true;

    campos.forEach((campo) => {
        const input = document.getElementById(campo.id);
        const error = document.getElementById("error-" + campo.id);

        if (campo.valido(input.value)) {
            error.textContent = "";
            input.removeAttribute("aria-invalid");
        } else {
            error.textContent = campo.error;
            input.setAttribute("aria-invalid", "true");
            todoOk = false;
        }
    });

    if (!todoOk) {
        evento.preventDefault();
    }
});
//api de clima 
const URL_CLIMA = "https://api.open-meteo.com/v1/forecast?latitude=-34.79&longitude=-58.21&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=America%2FArgentina%2FBuenos_Aires&forecast_days=3";
const climaLista = document.getElementById("clima-lista");

function describirClima(codigo) {
    if (codigo === 0) return "Despejado";
    if (codigo <= 3) return "Parcialmente nublado";
    if (codigo === 45 || codigo === 48) return "Niebla";
    if (codigo >= 51 && codigo <= 67) return "Lluvia";
    if (codigo >= 71 && codigo <= 77) return "Nieve";
    if (codigo >= 80 && codigo <= 82) return "Chubascos";
    if (codigo >= 95) return "Tormenta";
    return "Variable";
}

async function cargarClima() {
    try {
        const respuesta = await fetch(URL_CLIMA);
        if (!respuesta.ok) {
            throw new Error("Error " + respuesta.status);
        }
        const datos = await respuesta.json();
        const dias = datos.daily;
        climaLista.innerHTML = "";

        dias.time.forEach((fecha, i) => {
            const nombre = new Date(fecha + "T00:00:00").toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "short" });
            climaLista.innerHTML += `
                <article class="weather-card">
                    <h3>${nombre}</h3>
                    <p>${describirClima(dias.weather_code[i])}</p>
                    <p class="weather-temp">${Math.round(dias.temperature_2m_min[i])}° / ${Math.round(dias.temperature_2m_max[i])}°C</p>
                </article>`;
        });
    } catch (error) {
        climaLista.innerHTML = '<p class="aviso">No pudimos cargar el pronóstico en este momento.</p>';
    }
}

cargarProductos();
mostrarCarrito();
cargarClima();