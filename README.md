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

## Formulario

El formulario de diagnóstico usa **Netlify Forms**. Netlify lo detecta solo al publicar el sitio, gracias al atributo `data-netlify="true"` del `<form name="diagnostico">` en `index.html`; no hay que conectar ningún servicio externo.

- **Ver los mensajes:** en el panel de Netlify, sección **Forms → diagnostico**.
- **Recibirlos por correo:** en el panel de Netlify, **Forms → Form notifications**, agrega una notificación por correo hacia `hola@somospacket.com` (o el correo que prefieras).
- **Antispam:** el campo oculto `bot-field` es una trampa para bots; Netlify descarta los envíos que lo traen lleno.
- Si el envío falla o tarda más de 15 segundos, la página muestra un mensaje de error con el correo de contacto y el botón vuelve a funcionar.
