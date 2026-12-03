# somospacket-web

Sitio web de Packet, [somospacket.com](https://somospacket.com). HTML, CSS y JavaScript puros: no hay que instalar ni compilar nada.

## Estructura

```
index.html        Todo el contenido de la página
css/styles.css    Estilos (colores y medidas de marca al inicio, en :root)
js/main.js        Menú en celular, desplazamiento suave y envío del formulario
logo/ iconos/ favicon/ simbolo/   Archivos de marca
```

## Publicar en Hostinger

Sube **todo el contenido** de esta carpeta (no la carpeta en sí) a `public_html` con el Administrador de archivos o por FTP. `index.html` debe quedar en la raíz de `public_html`.

## Editar los textos

Todos los textos están en `index.html`, en el orden en que aparecen en la página. Cada sección empieza con un comentario (`<!-- 3. EL PROBLEMA -->`, `<!-- 7. PREGUNTAS FRECUENTES -->`, etc.).

- Busca los textos entre corchetes, por ejemplo `[Qué pasa y cuánto tarda.]`, y reemplázalos (corchetes incluidos).
- Preguntas frecuentes: cada pregunta es un bloque `<details>`; la pregunta va en `<summary>` y la respuesta en `<p>`. El atributo `open` deja la pregunta abierta al cargar.
- El título y la descripción para Google y redes están en las etiquetas `<title>` y `<meta>` del inicio de `index.html`.

## Conectar el formulario

El formulario usa **[FormSubmit](https://formsubmit.co)**, gratuito y sin cuenta: envía cada solicitud a `hola@somospacket.com`.

1. Publica el sitio y envía el formulario una vez.
2. Llegará a `hola@somospacket.com` un correo de FormSubmit pidiendo activar el formulario. Haz clic en **Activate Form**.
3. Desde ese momento, cada envío llega a ese correo y la página muestra el mensaje de confirmación.

Para cambiar el correo de destino, reemplaza `hola@somospacket.com` en los atributos `action` y `data-ajax` del `<form id="form-diagnostico">` en `index.html`.

**Alternativa con Formspree** (panel con historial de mensajes, 50 envíos/mes gratis): crea un formulario en [formspree.io](https://formspree.io) con destino `hola@somospacket.com`, copia su dirección (`https://formspree.io/f/xxxxxxx`) y ponla en `action` y `data-ajax` del formulario. No hace falta tocar el JavaScript.
Sitio web de Packet
