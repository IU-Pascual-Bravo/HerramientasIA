# Gimnasio de Pensamiento Crítico

Aplicación web en HTML5, CSS y JavaScript puro que genera sesiones de entrenamiento de pensamiento crítico con inteligencia artificial. La IA hace de entrenador; tú haces el razonamiento.

> Diseñado por **Juan Guillermo Rivera Berrío** con tecnología Claude Haiku 5.4, a partir de la propuesta de **Edward Cheng-I Wu** en GitHub.

---

## Contenido

- [Qué es](#qué-es)
- [Características](#características)
- [Modos de entrenamiento](#modos-de-entrenamiento)
- [Proveedores y modelos de IA](#proveedores-y-modelos-de-ia)
- [Inicio rápido](#inicio-rápido)
- [Uso paso a paso](#uso-paso-a-paso)
- [Descargar una sesión](#descargar-una-sesión)
- [Pasaporte de aprendizaje](#pasaporte-de-aprendizaje)
- [Gestión de API keys y privacidad](#gestión-de-api-keys-y-privacidad)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Arquitectura técnica](#arquitectura-técnica)
- [Solución de problemas](#solución-de-problemas)
- [Limitaciones](#limitaciones)
- [Créditos y licencia](#créditos-y-licencia)

---

## Qué es

Muchas personas son rigurosas en su campo profesional y, sin embargo, caen ante el mismo tipo de error lógico cuando aparece en un contexto desconocido: una noticia alarmista, una propuesta comercial o un informe con una cifra mal usada. La destreza no se transfiere sola.

Esta aplicación es un gimnasio para ese entrenamiento. Genera casos nuevos con IA, te pide que comprometas una respuesta o una lectura, y luego analiza contigo qué estructura de razonamiento estaba en juego. Está inspirada en el proyecto [critical-thinking-for-humans](https://github.com/Imbad0202/critical-thinking-for-humans) de Edward Cheng-I Wu (repositorio del usuario `Imbad0202`), que propone tres modos de práctica: *drill*, *scene* y *detective*.

## Características

- **Tres modos de práctica** (drill, escena y detective), con contenido generado en tiempo real.
- **Tres proveedores de IA**: Red Descartes (gratuito, sin API key), Pollinations y OpenRouter.
- **Generación de texto e imágenes** con los modelos definidos en la carpeta `Modelo` del proyecto original.
- **Ilustraciones** para cada ítem, escena o caso (opcionales).
- **Pasaporte de aprendizaje** local: registra tus aciertos y fallos por estructura de razonamiento y detecta patrones.
- **Descarga de la sesión** en un archivo HTML independiente, con las imágenes incluidas.
- **Fórmulas matemáticas** renderizadas con MathJax, tanto en la app como en las sesiones descargadas (LaTeX entre `\(...\)` o `\[...\]`).
- **Interfaz en español**, responsiva (escritorio, tableta y teléfono).

## Modos de entrenamiento

### Drill: juicio sobre argumentos

Recibes un argumento con una brecha lógica o metodológica. Eliges una interpretación de cuatro opciones **antes** de ver el análisis. Después, la app explica por qué la opción correcta lo es, por qué fallan los distractores y cuál es el patrón transferible.

Las estructuras de razonamiento que se practican son catorce:

| Estructura | Qué detecta |
|---|---|
| Supuesto necesario | Una premisa que el argumento da por hecha sin justificarla |
| Causa alternativa | Un tercer factor que explica lo mismo |
| Causalidad invertida | Que la causa y el efecto estén al revés |
| Coincidencia temporal | Que dos cosas ocurran juntas sin relación demostrada |
| Selección de muestra | Una muestra que excluye los casos que podrían refutar la tesis |
| Variable proxy inadecuada | Una métrica que mide otra cosa distinta a la que se afirma |
| Suficiencia de la evidencia | Una conclusión general sostenida con evidencia insuficiente |
| Descuido de la tasa base | Ignorar la frecuencia previa de un fenómeno |
| Regresión a la media | Atribuir a una intervención lo que es fluctuación natural |
| Paradoja de Simpson | Una tendencia que se invierte al separar los grupos |
| Razonamiento circular | Usar la conclusión como premisa |
| Generalización apresurada | Extender un caso a toda una población |
| Analogía débil | Comparar dos cosas en aspectos que no son relevantes |
| Credibilidad de la fuente | Dar peso a una fuente sin evaluar sus rasgos verificables |

### Escena: lectura socrática

La app presenta una situación sintética (una decisión, noticia o propuesta con datos incompletos) o el **material que tú pegues** (una noticia, un informe o una propuesta real). Tu tarea:

1. Escribes tu **lectura inicial**: qué pasa, qué afirmación se evalúa y qué evidencia la sostiene.
2. La app revela **seis marcos de lectura** (económico, ético, jurídico, técnico, político y del afectado), cada uno con su versión más sólida y lo que no puede ver.
3. El entrenador comenta tu lectura: evidencia que usas, lo más sólido, la objeción más fuerte y un punto a revisar.
4. Escribes tu **postura final** y el entrenador te presenta la objeción más fuerte y una pregunta de cierre.

Los marcos de valor nunca se ordenan ni se declara un ganador. El entrenador corrige errores de hecho y de razonamiento, no opiniones sobre valores.

### Detective: caso por capas

Recibes un caso de investigación en tres capas. El caso declara desde el principio el criterio con el que se evalúa. En cada capa hay una falla oculta; al detectarla obtienes una **clave** (un número, un nombre o un umbral). La clave de la última capa corresponde a la verdad del caso.

## Proveedores y modelos de IA

La app toma sus proveedores, endpoints y catálogos de modelos de la carpeta `Modelo` del proyecto.

| Proveedor | Texto | Imágenes | API key |
|---|---|---|---|
| **Red Descartes** | GPT-5.4 Nano, Claude Haiku 5.5, Gemini, Qwen, Llama, MiMo, Perplexity, GPT-5.4 Mini, Nova… | zimage, flux, gptimage, klein, Flux 3, Recraft 4.1 | No requerida |
| **Pollinations** | GPT-5.4 Nano, GPT-5.6-luna, Kimi K2.6, Grok 4.3, Mistral Small 3.2, Gemini Flash | zimage, krea, flux.2-pro, grok-imagine, ideogram, wan, gpt-image, klein, gptimage | Requerida |
| **OpenRouter** | DeepSeek V3 y V4, Gemini 2.5 Flash, GPT-5 Mini, Kimi K2.6, Llama 3.3, Minimax M3, Mistral 4 Small, Qwen 3.5, GLM 4.7, Enrutador libre | Gemini Flash Image, GPT Image, Klein, MAI, Grok, Recraft, Seedream, Flux.2 | Requerida |

Puedes cambiar el modelo de texto y el de imagen desde la pantalla de configuración.

**Endpoints utilizados:**

- Red Descartes: `https://node.proyectodescartes.org/api/ia/text` e `/api/ia/image`
- Pollinations: `https://gen.pollinations.ai/v1/chat/completions` e imágenes en `https://enter.pollinations.ai/api/generate/image/`
- OpenRouter: `https://openrouter.ai/api/v1/chat/completions` (texto e imagen)

## Inicio rápido

### Requisitos

- Un navegador moderno (Chrome, Edge, Firefox o Safari, versiones recientes).
- Conexión a Internet.
- Una API key de Pollinations u OpenRouter, si quieres usar esos proveedores. Red Descartes no requiere ninguna.

### Ejecutar la aplicación

La forma más sencilla es servir la carpeta con un servidor local. Desde una terminal, dentro de la carpeta del proyecto:

```bash
python -m http.server 8000
```

Luego abre <http://localhost:8000> en el navegador.

También puedes abrir `index.html` directamente con doble clic. Algunos navegadores bloquean las llamadas a las APIs desde archivos locales; si eso ocurre, usa el servidor local.

## Uso paso a paso

1. **Elige el proveedor** y el **modelo de texto**. Si usas Pollinations u OpenRouter, escribe tu API key y pulsa **Validar**.
2. **Elige si generas imágenes** y el **modelo de imagen**.
3. **Elige un modo**: Drill, Escena o Detective.
4. **Escribe el campo de estudio**, por ejemplo *Salud pública*, *Economía* o *Educación*. En Escena también puedes pegar tu propio material.
5. **Elige el nivel** (introductorio, estándar o avanzado) y, en Drill, el número de ítems.
6. Pulsa **Empezar sesión** y espera a que la IA genere el contenido.

Durante la sesión, el botón **Salir sin registrar** te devuelve a la configuración sin guardar el resultado. El botón **Descargar sesión (HTML)** está disponible en todo momento.

## Descargar una sesión

El botón **Descargar sesión (HTML)** genera un archivo `sesion-<modo>-<fecha>.html` que es una **copia funcional** de la sesión: se abre en cualquier navegador y funciona igual que la app.

- **Interactiva:** puedes elegir respuestas, pulsar *Comprobar*, ver el análisis, usar *Pista* (en drill), avanzar entre ítems o capas y ver el resultado final, igual que en la app.
- **Autocontenida:** el contenido y las imágenes van incrustados en el archivo (base64), así que no necesita el servidor ni la app para funcionar.
- **Reiniciable:** el botón *Reiniciar sesión* vuelve a empezar, de modo que puedes repetir el mismo caso las veces que quieras. La copia empieza sin respuestas previas.
- **Escena con retroalimentación:** el panel *Retroalimentación del entrenador* permite elegir proveedor y modelo. Red Descartes no requiere clave. Con Pollinations u OpenRouter, escribe tu propia API key en el panel; **la key no se guarda en el archivo**.

Sin conexión, todo funciona salvo la retroalimentación del entrenador, que necesita acceso al proveedor elegido.

> Si una imagen no se pudo obtener del proveedor al exportar, esa sesión se descarga sin ella y el resto del contenido sigue funcionando.

## Pasaporte de aprendizaje

La pestaña **Pasaporte** guarda en tu navegador (`localStorage`) el historial de la práctica:

- **Resumen**: respuestas totales, porcentaje de aciertos y sesiones completadas.
- **Patrones**: a partir de tus últimos cinco fallos de drill, indica qué estructura aparece con más frecuencia.
- **Estructuras**: tabla con intentos, aciertos y porcentaje de acierto para cada una de las catorce estructuras.
- **Últimas sesiones**: lista con modo, fecha y resumen.

Puedes borrar todo el pasaporte con el botón **Borrar pasaporte**. Los datos nunca salen de tu navegador, salvo las solicitudes necesarias para generar contenido.

## Gestión de API keys y privacidad

- Las API keys se guardan **solo en el almacenamiento local de tu navegador**. No se envían a ningún servidor de este proyecto, porque no existe tal servidor.
- Las keys solo viajan al proveedor correspondiente, para validarlas y generar contenido.
- **Validar** comprueba la key contra el proveedor y la guarda si es válida.
- **Borrar** elimina la key del navegador (no revoca la key en el proveedor; para eso usa el panel del proveedor).
- Ten en cuenta que, con Pollinations, la key se incluye en la URL de cada imagen. Es el mismo mecanismo de la aplicación original. Si compartes la pantalla o el historial del navegador, revoca la key y crea una nueva.
- Usa siempre un navegador de confianza y no compartas el equipo mientras tengas una key guardada.

## Estructura del proyecto

```
Gimnasio-Pensamiento-Critico/
├── index.html      # Estructura de la aplicación
├── styles.css      # Estilos (responsivos)
├── app.js          # Lógica: modos, proveedores, pasaporte y descarga
├── README.md       # Este documento (Markdown)
└── README.html     # Este documento (HTML)
```

## Arquitectura técnica

- **Frontend**: HTML5, CSS3 y JavaScript vanilla (sin frameworks ni dependencias de construcción).
- **Comunicación**: `fetch` hacia las APIs REST de cada proveedor.
- **Persistencia**: `localStorage` para keys, preferencias de proveedor y pasaporte.
- **Formato de datos**: la IA responde en JSON; la app extrae el bloque JSON, lo valida y reintenta hasta tres veces si el formato no es correcto.
- **Imágenes**: Red Descartes y OpenRouter devuelven datos que se convierten a `data:` URL; Pollinations entrega una URL directa. Al exportar, las URLs se descargan y se incrustan en base64.
- **Seguridad del DOM**: todo el contenido generado por la IA se inserta con `textContent` o con escape HTML explícito (`escapar`), para evitar inyección de código.

### Funciones principales (`app.js`)

| Función | Propósito |
|---|---|
| `llamarTexto()` | Envía el prompt al proveedor y modelo de texto seleccionados |
| `pedirJSON()` | Llama a la IA, extrae y valida el JSON, con reintentos |
| `generarImagen()` | Genera la imagen según el proveedor |
| `iniciarDrill()`, `iniciarEscena()`, `iniciarDetective()` | Crean cada tipo de sesión |
| `renderDrill()`, `renderEscena()`, `renderDetective()` | Dibujan cada modo en pantalla |
| `prepararSesionExportable()` | Reúne los datos de la sesión y descarga las imágenes |
| `reproductorSesion()` | Motor interactivo que se incrusta en el HTML descargado |
| `construirHTMLFuncional()` | Genera el documento HTML descargable |
| `descargarSesion()` | Crea el archivo y dispara la descarga |
| `registrarIntento()`, `registrarSesion()` | Escriben en el pasaporte |
| `renderPasaporte()` | Muestra estadísticas y patrones |

## Solución de problemas

**"No se pudo generar la sesión"**
El proveedor no respondió o el modelo devolvió un formato inválido. Prueba con otro modelo o proveedor y revisa la consola del navegador (F12).

**Error al validar la API key**
Comprueba que la key esté completa y vigente. Si el error persiste, el navegador puede estar bloqueando la llamada: prueba con el servidor local descrito en [Inicio rápido](#inicio-rápido).

**Las imágenes no aparecen**
Desmarca y vuelve a marcar *Generar imágenes*, prueba otro modelo de imagen o revisa tu conexión. En la descarga, las imágenes que no pudieron obtenerse se omiten.

**No veo el pasaporte**
El pasaporte se guarda en el navegador en el que hiciste la práctica. Si cambias de navegador o de perfil, empezará vacío.

## Limitaciones

- El contenido lo genera un modelo de IA y **puede contener errores**. En *drill*, la clave de respuesta la produce la misma IA y no está verificada por una persona. Trata la aplicación como un compañero de práctica, no como una fuente de verdad.
- La calidad de los ítems depende del modelo elegido y del campo de estudio.
- El pasaporte es local: no se sincroniza entre dispositivos.
- Los modos de la app original que requieren packs verificados (*expedition*) no están incluidos.
- Esta herramienta es de práctica. No garantiza mejoras en exámenes ni en decisiones profesionales, académicas, médicas, legales o financieras.

## Créditos y licencia

- **Concepto original**: Edward Cheng-I Wu, proyecto [critical-thinking-for-humans](https://github.com/Imbad0202/critical-thinking-for-humans) (repositorio de GitHub del usuario `Imbad0202`), con licencia **CC BY-NC 4.0**.
- **Diseño y desarrollo de esta aplicación**: Juan Guillermo Rivera Berrío, con tecnología Claude Haiku 5.4.
- **Proveedores de IA**: Red Descartes, Pollinations y OpenRouter, según la carpeta `Modelo` del proyecto.

Dado que la obra original está bajo **CC BY-NC 4.0**, cualquier uso o redistribución de esta aplicación debe mantener la atribución al autor original y ser **no comercial**.

---

*Versión 1.0 · Para practicar el razonamiento; no sustituye la revisión crítica de cada persona.*
