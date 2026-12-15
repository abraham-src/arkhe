# Arkhé · Tecnología Empresarial

Arkhé es una empresa de software, automatización e inteligencia artificial para negocios de todos los sectores en CDMX y el Estado de México. Este repositorio contiene su identidad de marca y todo el sistema que produce su contenido de marketing.

Nada del material se diseña a mano en un editor gráfico. Todo se genera **como código**:
- El logo, la portada y las publicaciones son HTML y CSS que se renderizan con Chrome sin interfaz.
- Los reels se animan cuadro por cuadro y se codifican a MP4.
- La música de los reels es **síntesis propia** en Node.js, así que no tiene derechos de terceros.

![Portada](img/portada.png)

## Qué incluye

| Carpeta | Contenido |
|---|---|
| `kit.html`, `img/` | Kit de marca: símbolo (un cuadrado con un arco), logotipo, foto de perfil y portada |
| `posts.html`, `posts/` | 6 publicaciones de lanzamiento (1080×1350) generadas desde una sola plantilla |
| `reels/` | Reels verticales (1080×1920, 30 fps) y su motor de animación común (`base.js`, `base.css`) |
| `marca/` | Exploración de nombre y logotipo: tableros de opciones y variantes descartadas |
| `tools/` | Scripts de render: imágenes, video, música, hojas de contacto |

## Reels

| Reel | Formato | Idea |
|---|---|---|
| `01-origen` | Presentación de marca | "Antes de cada gran empresa hubo un principio" y 3 automatizaciones |
| `02-libreta` | Historia ilustrativa | El dueño que cuadra la caja a mano a las 11:48 p. m. |
| `03-diciembre` | De temporada | "Es el mes que más vendes… y el que más pierdes" |
| `04-amano` | Lista que invita a comentar | 5 cosas que tu negocio todavía hace a mano |

Cada reel es un HTML con escenas marcadas con `data-in` y `data-out`. El motor expone `window.__seek(t)` para dibujar cualquier instante. Gracias a eso, el render es determinista: no se graba la pantalla, se calcula y captura cada cuadro.

## Cómo se usa

```bash
cd tools && npm install            # puppeteer-core + ffmpeg-static (usa el Chrome instalado)

node tools/kit.js                  # regenera img/ desde kit.html
node tools/posts.js                # regenera posts/ desde posts.html

# Música original: archivo, duración, cortes de escena, inicio del cierre
node tools/musica.js reels/02-libreta.wav 24.5 0,2.8,5.6,8.4,11.2,14,16.8,19.6 19.6

# Video final con audio normalizado a -14 LUFS
node tools/render.js reels/02-libreta.html reels/02-libreta.mp4 30 reels/02-libreta.wav

# Hoja de contacto para revisar cuadros antes del render completo
node tools/hoja.js reels/02-libreta.html revision.png 1.5,4.5,10,23
```

## Decisiones de diseño

- **Paleta:** tinta `#0f1f1b`, hueso `#f4f2ee`, gris `#8a948f` y un acento verde `#2f8f6c`.
- **Tipografía:** Inter Tight. Minimalista y corporativa, con poco texto por escena y jerarquía clara.
- **Ritmo:** cortes de 2.6 a 2.8 s. Los golpes de la música caen exactamente en cada corte, porque el sintetizador recibe la misma lista de tiempos que las escenas.
- **Honestidad en el contenido:** las historias se marcan como "Historia ilustrativa". No se publican precios ni testimonios inventados.

## Stack

HTML/CSS · JavaScript · Node.js · Puppeteer (Chrome sin interfaz) · FFmpeg (H.264 + AAC, `loudnorm`) · síntesis de audio PCM en JavaScript puro.

---
Contacto: [Arkhé en Facebook](https://www.facebook.com/profile.php?id=61597167643538) · [@arkhe.tecnologia](https://www.instagram.com/arkhe.tecnologia/)
