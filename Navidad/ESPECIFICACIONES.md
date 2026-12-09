# Especificaciones: Árbol de Navidad · Bolas y Jingles

Diseña una aplicación web en un único archivo `index.html` (HTML5, CSS y JavaScript puro, sin librerías externas), con interfaz en español.

## 1. Estructura de archivos

- `index.html`: la aplicación.
- `Fondos/`: imágenes `.png` (por ejemplo `Red.png`, `Col.png`).
- `Bolas/`: imágenes `.png` de las bolas (por ejemplo `Col.png`).
- `Jingles/`: videos `.mp4` (por ejemplo `Red.mp4`, `Col.mp4`).

Como el navegador no puede listar carpetas, la lista de bolas es un arreglo al inicio del código:

```js
const BOLAS = ["Red", "Col", "Ven", "Arg", "Bol", "Chi", "Cub", "Ecu", "Esp", "Gua",
               "Hon", "Mex", "PAN", "Par", "PRi", "RDo", "Sal", "Uru", "Usa", "Vie"];
```

Para actualizarla, edita esa línea con los nombres sin extensión. Los fondos y jingles se buscan por el mismo nombre de la bola: `Fondos/<nombre>.png` y `Jingles/<nombre>.mp4`.

## 2. Formato

1. La app tiene formato vertical 9:16 (`aspect-ratio: 9/16`). En escritorio, muestra un contenedor 9:16 centrado que ocupa el máximo alto posible de la ventana. En móvil ocupa toda la pantalla.
2. Todo es responsive y se reescala al cambiar el tamaño o la orientación de la ventana. Los elementos se posicionan con porcentajes o se recalculan al redimensionar.

## 3. Estado inicial

1. El fondo inicial es `Fondos/Red.png`, ajustado al contenedor con `object-fit: cover`. La imagen contiene el árbol, con su estrella en la parte superior.
2. Al inicio se muestra el video `Jingles/Red.mp4` en un reproductor a la **derecha** del árbol, sin recuadro ni título, de modo que no cubra ninguna parte del árbol.
3. Constantes configurables (en porcentajes) para la zona del árbol (triángulo con vértice superior, base izquierda y base derecha), la zona de la estrella y la posición del reproductor.

## 4. Bolas

Se colocan todas las imágenes de `Bolas/` sobre el árbol, en posiciones aleatorias dentro de la zona del árbol, con estas reglas:

- Todas las bolas tienen **exactamente el mismo diámetro**.
- Ninguna bola se superpone con otra; se deja un pequeño margen.
- Ninguna bola tapa la estrella.
- Ninguna bola sale de la zona del árbol ni invade el reproductor del jingle.
- El tamaño se calcula automáticamente: el mayor posible que permita colocarlas todas, dentro de un mínimo y un máximo razonables. Se usa muestreo aleatorio con verificación de distancia entre centros; si no caben todas, se reduce el tamaño gradualmente y se reintenta.
- La distribución se recalcula al cambiar el tamaño de la ventana o la orientación.

## 5. Interacción (ratón y pantalla táctil)

- Se usan Pointer Events (`pointerenter`, `pointerleave`, `pointermove`, `pointerdown`, `click`) para que funcione igual con ratón y con el dedo.
- En móvil, al deslizar el dedo, se detecta la bola bajo el dedo con `document.elementFromPoint` en `pointermove`.
- Se desactiva el scroll y el zoom del gesto con `touch-action: none`.

### 5.1 Al pasar el puntero o el dedo sobre una bola

1. Se identifica la bola (por ejemplo `Col`).
2. **Fondo:** cambia a `Fondos/Col.png` con transición suave (fade). Si no existe, usa `Fondos/Red.png`.
3. **Jingle:** se carga `Jingles/Col.mp4`. Si no existe, usa `Jingles/Red.mp4`. La inexistencia se detecta con el evento `error` del video.
4. **Resaltado:** la bola activa se agranda **2.5 veces** su tamaño y se ilumina para apreciar mejor su diseño.
5. Aparece el mensaje "Haz clic para reproducir o pausar el jingle navideño".

### 5.2 Clic en una bola

- Reproduce el jingle activo si está pausado, o lo pausa si está sonando.

### 5.3 Cambio de bola

- Si el puntero o el dedo pasa de una bola a otra, se detiene el jingle que sonaba (pausa y vuelve al inicio) y se carga el fondo y el jingle de la nueva bola, **sin reproducirlo**.

### 5.4 Salida de las bolas

- Si el puntero o el dedo sale de la bola hacia un espacio que no es una bola, se detiene el jingle, el fondo vuelve a `Red.png`, se muestra `Red.mp4` detenido, listo para reproducir, y el jingle vuelve a su tamaño normal.

### 5.5 Jingle

- **Sin botones de Play y Pause.** Solo se reproduce o pausa con el clic en una bola.
- **Ningún jingle se reproduce automáticamente.** El video tiene `playsinline` y no usa `autoplay`.
- Se amplía un **50 %** para verlo mejor (puede superponerse al árbol) **solo** al pasar el puntero o el dedo sobre el jingle. Si se sale de la pantalla, se desplaza para no recortarse.
- Al pasar el puntero o el dedo sobre una bola, el jingle **no** se amplía. Al hacer clic en una bola tampoco se amplía.

## 6. Detalles técnicos y de calidad

- Precarga de las imágenes de `Fondos/` y `Bolas/`, y de los videos con `preload="metadata"`, para evitar parpadeos.
- Los archivos faltantes se gestionan sin errores visibles en pantalla.
- Código limpio, comentado en español y organizado en secciones: **CONFIGURACIÓN**, **COLOCACIÓN DE BOLAS**, **EVENTOS** y **REPRODUCTOR**.
- Modo de depuración: `MOSTRAR_GUIAS = true` dibuja el triángulo del árbol, la estrella y el reproductor para ajustarlos a la imagen.

## 7. Cómo probar la app

- **Sin terminal:** haz doble clic en `index.html`.
- **Con servidor local** (si algún video no carga al abrir el archivo): en la carpeta del proyecto, ejecuta `python -m http.server 8000` y abre `http://localhost:8000`.

## 8. Constantes que puedes ajustar

| Constante | Qué controla |
|---|---|
| `BOLAS` | Lista de nombres de las bolas. |
| `ARBOL` | Vértices del triángulo del árbol (`apice`, `baseIzq`, `baseDer`), en % de `Red.png`. |
| `ESTRELLA` | Centro y radio de la estrella. |
| `REPRODUCTOR` | Posición y tamaño del jingle, en %. |
| `FACTOR_AMPLIACION_JINGLE` | Cuánto crece el jingle al hacer clic en una bola o al pasar el puntero sobre él (1.5 = 50 %). |
| `DIAMETRO_MAX` / `DIAMETRO_MIN` | Tamaño máximo y mínimo de las bolas, en % del ancho. |
| `MARGEN_BOLAS` / `MARGEN_ZONAS` | Separación entre bolas y con los bordes, la estrella y el jingle. |
| `MOSTRAR_GUIAS` | Dibuja las zonas para ajustarlas. |
