# 🌴 Palmaar Eventos - Salón de Fiestas

Sitio web de un salón de fiestas ubicado en Ranelagh, Zona Sur de Buenos Aires. Cuenta con capacidad para más de 100 personas y realiza fiestas infantiles, casamientos, cumpleaños, 15 años, comuniones, bautismos y más.

El sitio permite ver los paquetes disponibles, agregarlos a un carrito de compras (que se guarda aunque se cierre la página), simular la reserva, consultar el clima de la zona y enviar consultas por un formulario de contacto.

## 🚀 Sitio en vivo
https://denliz35.github.io/Mi-Proyecto/

## 🛠️ Tecnologías
- **HTML5** semántico (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** con Flexbox, Grid, Media Queries y Google Fonts (Bodoni Moda y Forum)
- **Bootstrap 5** para tablas, botones y campos del formulario
- **JavaScript** (DOM, eventos, `fetch`, `async/await`, `localStorage`)
- **API REST pública [Open-Meteo](https://open-meteo.com/)** (gratuita y sin clave) para el pronóstico del tiempo
- **Formspree** para el envío del formulario de contacto
- **Git y GitHub Pages** para el control de versiones y la publicación

## 🌤️ API utilizada
El sitio consume la API de **Open-Meteo** con `fetch` para mostrar el pronóstico de 3 días en Ranelagh (temperatura mínima, máxima y estado del tiempo). Los datos llegan en formato JSON, se procesan en `script.js` y se muestran en tarjetas dentro de la sección "El clima en Ranelagh". Si la API no responde, la página muestra un aviso y sigue funcionando.

Los paquetes del salón se cargan también con `fetch`, desde el archivo local `productos.json`.

## 📌 Funcionalidades
- Video de fondo en la portada y mapa de ubicación integrado (`iframe`)
- Paquetes mostrados como cards, cargados dinámicamente
- Carrito: agregar, sumar y restar cantidades, quitar, total dinámico y contador en el menú
- Persistencia del carrito con `localStorage`
- Simulación de compra
- Pronóstico del tiempo en tiempo real desde una API externa
- Formulario con validación (nombre, correo y mensaje) y envío por Formspree
- Diseño responsive, imágenes con `alt`, navegación por teclado y metaetiquetas SEO

## 📂 Estructura del proyecto
```text
Mi-Proyecto/
├── assts/
│   ├── img/            # Imágenes
│   └── video/          # Video de portada
├── css/
│   └── style.css       # Estilos
├── index.html          # Página principal
├── script.js           # Productos, carrito, clima y formulario
├── productos.json      # Datos de los paquetes
└── README.md           # Documentación
```

## ▶️ Cómo verlo en tu computadora
Abrilo con la extensión **Live Server** de VS Code. Si abrís `index.html` con doble clic, el navegador bloquea `fetch` y los paquetes no se cargan.

## 👩‍💻 Autora
Proyecto final del curso Front-End JS de Talento Tech.