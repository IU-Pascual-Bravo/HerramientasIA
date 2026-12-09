# Árbol de Navidad · Bolas y Jingles

Aplicación web de una sola página (`index.html`) con HTML5, CSS y JavaScript puro, sin librerías externas. Muestra un árbol de Navidad con bolas de países; al pasar el puntero o el dedo sobre una bola, cambia el fondo y el jingle correspondiente.

## Estructura de archivos

```
Navidad/
├── index.html      ← la aplicación
├── README.md       ← este documento
├── Fondos/         ← imágenes .png (Red.png es el fondo inicial)
├── Bolas/          ← imágenes .png de las bolas
└── Jingles/        ← videos .mp4 (Red.mp4 es el jingle inicial)
```

Cada bola usa tres archivos con el mismo nombre:

| Archivo | Uso | Si falta |
|---|---|---|
| `Bolas/<nombre>.png` | Imagen de la bola | Se dibuja un círculo rojo |
| `Fondos/<nombre>.png` | Fondo al pasar sobre la bola | Se usa `Fondos/Red.png` |
| `Jingles/<nombre>.mp4` | Jingle al pasar sobre la bola | Se usa `Jingles/Red.mp4` |

## Cómo abrir la aplicación

**Opción 1 (sin terminal):** haz doble clic en `index.html`.

**Opción 2 (con servidor local):** si algún video no carga al abrir el archivo directamente, abre una terminal en la carpeta del proyecto y ejecuta:

```bash
python -m http.server 8000
```

Después entra en `http://localhost:8000`. Los mensajes `404` de `/health` o `favicon.ico` en la terminal vienen del navegador o de otra herramienta. La aplicación no los necesita y no afectan a su funcionamiento.

## Cómo actualizar la lista de bolas

La página no puede leer el contenido de una carpeta, así que la lista de bolas está en un arreglo al inicio de `index.html`, en la sección **CONFIGURACIÓN**:

```js
const BOLAS = ["Red", "Col", "Ven", "Arg", "Bol", "Chi", "Cub", "Ecu", "Esp", "Gua",
               "Hon", "Mex", "PAN", "Par", "PRi", "RDo", "Sal", "Uru", "Usa", "Vie"];
```

Para agregar o quitar una bola:

1. Escribe el nombre **sin extensión**, entre comillas y separado por comas.
2. Coloca los archivos `Bolas/<nombre>.png`, `Fondos/<nombre>.png` y `Jingles/<nombre>.mp4`.
3. Guarda el archivo y recarga la página (F5).

Los nombres deben coincidir exactamente con los archivos, incluidas mayúsculas y minúsculas (`PAN.png`, no `Pan.png`).

## Comportamiento

- **Formato:** contenedor 9:16 centrado que ocupa el máximo alto posible en escritorio y toda la pantalla en móvil. Se reescala al cambiar el tamaño de la ventana o la orientación.
- **Fondo inicial:** `Fondos/Red.png`, ajustado con `object-fit: cover`.
- **Jingle inicial:** `Jingles/Red.mp4` a la derecha del árbol, sin recuadro ni título. No se reproduce solo.
- **Bolas:** todas tienen el mismo diámetro, no se superponen, no tapan la estrella, no salen del árbol y no invaden el jingle. El tamaño se calcula automáticamente: es el mayor que permite colocarlas todas, dentro de un rango mínimo y máximo.
- **Pasar el puntero o el dedo sobre una bola:**
  - La bola se agranda al doble para verla mejor.
  - Aparece el mensaje "Haz clic para reproducir o pausar el jingle navideño".
  - Cambia el fondo a `Fondos/<nombre>.png` (con fundido) y carga el jingle `Jingles/<nombre>.mp4`, sin reproducirlo.
  - Si al pasar a otra bola el jingle estaba sonando, se detiene y vuelve al inicio.
- **Clic (o toque) en una bola:** reproduce el jingle si está pausado y lo pausa si está sonando. Además, el jingle se amplía un 50 %.
- **Pasar el puntero o el dedo sobre el jingle:** se amplía un 50 % para verlo mejor. Si se sale de la pantalla, se desplaza para no recortarse.
- **Salir de las bolas hacia un espacio vacío:** se detiene el jingle, el fondo vuelve a `Red.png`, se muestra `Red.mp4` listo para reproducir y el jingle vuelve a su tamaño normal.
- **Táctil:** la app usa Pointer Events y `touch-action: none`, así que el deslizamiento no hace scroll ni zoom.

## Ajustar las zonas a tu imagen

Todas las medidas están en porcentajes de `Fondos/Red.png`, en la sección **CONFIGURACIÓN** de `index.html`:

| Constante | Qué define |
|---|---|
| `ARBOL` | Triángulo donde van las bolas: `apice`, `baseIzq` y `baseDer`. |
| `ESTRELLA` | Centro (`x`, `y`) y `radio` de la estrella. El radio se mide en % del ancho. |
| `REPRODUCTOR` | Esquina superior izquierda (`x`, `y`) y tamaño (`ancho`, `alto`) del jingle. |
| `FACTOR_AMPLIACION_JINGLE` | Cuánto crece el jingle al hacer clic en una bola o al pasar el puntero sobre él (1.5 = 50 %). |
| `DIAMETRO_MAX` / `DIAMETRO_MIN` | Tamaño máximo y mínimo de las bolas, en % del ancho. |
| `MARGEN_BOLAS` / `MARGEN_ZONAS` | Separación entre bolas y con los bordes, la estrella y el jingle. |
| `MOSTRAR_GUIAS` | Si es `true`, dibuja las zonas sobre la imagen para ajustarlas. |

**Consejo:** pon `MOSTRAR_GUIAS = true`, recarga, ajusta los valores hasta que el triángulo (verde), la estrella (amarillo) y el jingle (rojo) coincidan con tu imagen, y vuelve a poner `false`.

Si las bolas no caben, reduce `DIAMETRO_MIN` o `MARGEN_BOLAS`. Todos los fondos deben tener la misma composición que `Red.png` para que el árbol no cambie de sitio.
