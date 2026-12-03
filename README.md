# 🌴 Palmaar Eventos - Salón de Fiestas

Sitio web de un salón de fiestas ubicado en Ranelagh, Zona Sur de Buenos Aires. Cuenta con capacidad para más de 100 personas y realiza fiestas infantiles, casamientos, cumpleaños, 15 años, comuniones, bautismos y más.

El sitio permite ver los paquetes disponibles, agregarlos a un carrito de compras (que se guarda aunque se cierre la página), simular la reserva y enviar consultas por un formulario de contacto.

## 🚀 Sitio en vivo
https://denliz35.github.io/Mi-Proyecto/

## 🛠️ Tecnologías
- **HTML5** semántico (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** con Flexbox, Grid, Media Queries y Google Fonts (Bodoni Moda y Forum)
- **Bootstrap 5** para tablas, botones y campos del formulario
- **JavaScript** (DOM, eventos, `fetch`, `localStorage`)
- **Formspree** para el envío del formulario
- **Git y GitHub Pages** para el control de versiones y la publicación

## 📌 Funcionalidades
- Paquetes cargados con `fetch` desde `productos.json` y mostrados como cards
- Carrito: agregar, sumar/restar cantidades, quitar, total dinámico y contador en el menú
- Persistencia del carrito con `localStorage`
- Simulación de compra
- Formulario con validación (nombre, correo y mensaje) y envío por Formspree
- Diseño responsive, imágenes con `alt`, navegación por teclado y metaetiquetas SEO

## 📂 Estructura
```text
Mi-Proyecto/
├── assts/          # Imágenes y recursos multimedia
├── css/style.css   # Estilos
├── index.html      # Página principal
├── script.js       # Interactividad (productos, carrito y formulario)
├── productos.json  # Datos de los paquetes
└── README.md
```

## ▶️ Cómo verlo en tu computadora
Abrilo con la extensión **Live Server** de VS Code. Si abrís `index.html` con doble clic, el navegador bloquea `fetch` y los paquetes no se cargan.
