'use strict';

/* ===================== Datos ===================== */

const LETRAS = ['A', 'B', 'C', 'D'];

const ESTRUCTURAS = {
  necessary_assumption: 'Supuesto necesario',
  alternative_cause: 'Causa alternativa',
  reverse_causation: 'Causalidad invertida',
  coincidence_timing: 'Coincidencia temporal',
  sample_selection: 'Selección de muestra',
  proxy_mismatch: 'Variable proxy inadecuada',
  evidence_sufficiency: 'Suficiencia de la evidencia',
  base_rate_neglect: 'Descuido de la tasa base',
  regression_to_mean: 'Regresión a la media',
  simpson_paradox: 'Paradoja de Simpson',
  circular_reasoning: 'Razonamiento circular',
  hasty_generalization: 'Generalización apresurada',
  weak_analogy: 'Analogía débil',
  source_credibility: 'Credibilidad de la fuente'
};

const NOMBRE_MODO = { drill: 'Drill', escena: 'Escena', detective: 'Detective' };

const NIVELES = {
  intro: 'introductorio: brecha visible y distractores claros',
  estandar: 'intermedio: la brecha exige leer con cuidado',
  avanzado: 'avanzado: brecha sutil, distractores plausibles y ninguna pista explícita'
};

/* Proveedores y endpoints tomados de la carpeta Modelo (index.html) */
const PROVEEDORES = {
  free: {
    nombre: 'Red Descartes',
    requiereClave: false,
    ayuda: 'Gratuito y sin registro. No necesitas API key.',
    textoUrl: 'https://node.proyectodescartes.org/api/ia/text',
    imagenUrl: 'https://node.proyectodescartes.org/api/ia/image'
  },
  pollinations: {
    nombre: 'Pollinations',
    requiereClave: true,
    placeholder: 'plln_sk_...',
    ayuda: 'Requiere API key. Obtenla en enter.pollinations.ai/authorize',
    textoUrl: 'https://gen.pollinations.ai/v1/chat/completions',
    imagenUrl: 'https://enter.pollinations.ai/api/generate/image/',
    validarUrl: 'https://gen.pollinations.ai/v1/models'
  },
  openrouter: {
    nombre: 'OpenRouter',
    requiereClave: true,
    placeholder: 'sk-or-...',
    ayuda: 'Requiere API key. Obtenla en openrouter.ai/keys',
    textoUrl: 'https://openrouter.ai/api/v1/chat/completions',
    imagenUrl: 'https://openrouter.ai/api/v1/chat/completions',
    validarUrl: 'https://openrouter.ai/api/v1/key'
  }
};

/* Catálogos de modelos tomados de la carpeta Modelo (MODEL_CATALOGS) */
const CATALOGOS = {
  free: {
    textoDefecto: 'openai/gpt-5.4-nano',
    imagenDefecto: 'zimage',
    texto: [
      { value: 'openai/gpt-5.4-nano', label: 'GPT-5.4 Nano' },
      { value: 'anthropic/claude-haiku-5.5', label: 'Claude Haiku 5.5' },
      { value: 'gemini-search', label: 'Gemini 2.5 (Search)' },
      { value: 'google/gemini-3.8-flash', label: 'Gemini-3.8 Flash (Search)' },
      { value: 'qwen/qwen3.8-flash', label: 'Qwen-3.8 Flash' },
      { value: 'llama', label: 'Llama-3.3 70B' },
      { value: 'xiaomi/mimo-v2.6-flash', label: 'MiMo-2.6 Flash (Xiaomi)' },
      { value: 'perplexity-fast', label: 'Perplexity Fast (Search)' },
      { value: 'gpt-5.4-mini', label: 'GPT-5.4 Mini' },
      { value: 'nova-fast', label: 'Nova Fast' }
    ],
    imagenes: [
      { value: 'zimage', label: 'zimage (Rápido)' },
      { value: 'flux', label: 'flux (Detallado)' },
      { value: 'gptimage', label: 'GPT image 1 (Creativo)' },
      { value: 'klein', label: 'klein (Realista)' },
      { value: 'black-forest-labs/flux-3-image-klein', label: 'Flux 3 Image (Nuevo)' },
      { value: 'recraft/recraft-v4.1-flash', label: 'Recraft 4.1' }
    ]
  },
  pollinations: {
    textoDefecto: 'openai',
    imagenDefecto: 'zimage',
    texto: [
      { value: 'openai', label: 'GPT-5.4 Nano (Recomendado)' },
      { value: 'openai/gpt-5.6-luna', label: 'GPT-5.6-luna' },
      { value: 'moonshotai/kimi-k2.6', label: 'Kimi K2.6' },
      { value: 'x-ai/grok-4.3', label: 'Grok 4.3' },
      { value: 'mistral-small-3.2', label: 'Mistral Small 3.2' },
      { value: 'gemini-fast', label: 'Gemini Flash' }
    ],
    imagenes: [
      { value: 'zimage', label: 'zimage (Rápido / Muy permisivo)' },
      { value: 'krea/krea-2-medium', label: 'krea/krea-2-medium (Artístico)' },
      { value: 'black-forest-labs/flux.2-pro', label: 'flux.2-pro (Alta fidelidad)' },
      { value: 'x-ai/grok-imagine-image', label: 'grok-imagine-image (Grok)' },
      { value: 'ideogram-ai/ideogram-v4-turbo', label: 'ideogram-v4-turbo' },
      { value: 'alibaba/wan-2.7-image-pro', label: 'wan-2.7-image-pro' },
      { value: 'openai/gpt-image-2.5-flare', label: 'gpt-image-2.5-flare (OpenAI)' },
      { value: 'openai/gpt-image-2.5-sunburst', label: 'gpt-image-2.5-sunburst (OpenAI)' },
      { value: 'klein', label: 'klein (Realista)' },
      { value: 'gptimage', label: 'gptimage (Creativo)' }
    ]
  },
  openrouter: {
    textoDefecto: 'google/gemini-2.5-flash',
    imagenDefecto: 'google/gemini-2.5-flash-image',
    texto: [
      { value: 'deepseek/deepseek-chat-v3-0324', label: 'DeepSeek V3' },
      { value: 'deepseek/deepseek-v4-flash', label: 'DeepSeek V4 Flash' },
      { value: 'google/gemini-2.5-flash', label: 'Gemini 2.5 Flash' },
      { value: 'openai/gpt-5-mini', label: 'GPT 5 Mini' },
      { value: 'moonshotai/kimi-k2.6', label: 'Kimi k2.6' },
      { value: 'meta-llama/llama-3.3-70b-instruct', label: 'Llama 3.3 70B' },
      { value: 'minimax/minimax-m3', label: 'Minimax M3' },
      { value: 'mistralai/mistral-small-2603', label: 'Mistral 4 Small' },
      { value: 'qwen/qwen3.5-flash-02-23', label: 'Qwen 3.5 Flash' },
      { value: 'z-ai/glm-4.7-flash', label: 'GLM 4.7 Flash' },
      { value: 'openrouter/free', label: 'Enrutador libre' }
    ],
    imagenes: [
      { value: 'google/gemini-2.5-flash-image', label: 'Gemini 2.5 Flash Image', pureImage: false },
      { value: 'openai/gpt-5-image-mini', label: 'GPT Image mini', pureImage: false },
      { value: 'google/gemini-3.1-flash-image-preview', label: 'Gemini 3.1 Flash Image', pureImage: false },
      { value: 'openai/gpt-5.4-image-2', label: 'GPT Image 2', pureImage: false },
      { value: 'black-forest-labs/flux.2-klein-4b', label: 'Klein', pureImage: true },
      { value: 'microsoft/mai-image-2.5', label: 'MAI Image 2.5', pureImage: true },
      { value: 'x-ai/grok-imagine-image-quality', label: 'Grok xAI', pureImage: true },
      { value: 'recraft/recraft-v4.1-vector', label: 'Recraft V4.1', pureImage: true },
      { value: 'bytedance-seed/seedream-4.5', label: 'Seedream 4.5', pureImage: true },
      { value: 'black-forest-labs/flux.2-flex', label: 'Flux.2 Flex', pureImage: true }
    ]
  }
};

const SISTEMA = 'Eres el entrenador de un gimnasio de pensamiento crítico. El alumno hace el razonamiento; tú lo diriges. Escribes en español. Corriges errores de hecho y de razonamiento, pero nunca impones una postura sobre valores ni declaras ganador entre marcos de valor. Respondes únicamente con JSON válido, sin texto antes ni después. Cuando una respuesta necesite matemáticas, escríbelas en LaTeX entre \\( y \\) (en línea) o entre \\[ y \\] (en bloque). Dentro del JSON, cada barra invertida de LaTeX debe escribirse doble, por ejemplo \\\\frac{1}{2}.';

const ESTILO_IMAGEN = 'editorial illustration, clean composition, no text, no letters, no watermark';

const PASAPORTE_KEY = 'gimnasio_pasaporte_v1';

const estado = {
  proveedor: 'free',
  modo: 'drill',
  sesion: null,
  usarImagen: true,
  nivel: 'estandar',
  campo: '',
  material: ''
};

/* ===================== Utilidades ===================== */

const $ = (selector, raiz = document) => raiz.querySelector(selector);
const $$ = (selector, raiz = document) => Array.from(raiz.querySelectorAll(selector));

function h(tag, props = {}, ...hijos) {
  const el = document.createElement(tag);
  for (const [clave, valor] of Object.entries(props)) {
    if (valor === null || valor === undefined || valor === false) continue;
    if (clave === 'class') el.className = valor;
    else if (clave === 'text') el.textContent = valor;
    else if (clave.startsWith('on')) el.addEventListener(clave.slice(2), valor);
    else el.setAttribute(clave, valor === true ? '' : valor);
  }
  for (const hijo of hijos.flat()) {
    if (hijo === null || hijo === undefined || hijo === false) continue;
    el.append(hijo instanceof Node ? hijo : document.createTextNode(String(hijo)));
  }
  return el;
}

function pausa(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function barajar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function barajarOpciones(opciones, correcta) {
  const orden = barajar([0, 1, 2, 3]);
  return { opciones: orden.map(i => opciones[i]), correcta: orden.indexOf(correcta) };
}

function aleatorioSemilla() {
  return Math.floor(Math.random() * 2900) + 100;
}

function aviso(mensaje, tipo = 'info') {
  const toast = $('#toast');
  toast.textContent = mensaje;
  toast.className = `toast visible ${tipo}`;
  clearTimeout(aviso.temporizador);
  aviso.temporizador = setTimeout(() => toast.classList.remove('visible'), 3800);
}

function renderizarMatematicas(elemento) {
  if (window.MathJax && window.MathJax.typesetPromise) {
    window.MathJax.typesetPromise([elemento]).catch(error => console.warn('MathJax:', error));
  }
}

/* ===================== Almacenamiento ===================== */

function leerClave(proveedor) {
  return localStorage.getItem(`gimnasio_clave_${proveedor}`) || '';
}

function escribirClave(proveedor, valor) {
  if (valor) localStorage.setItem(`gimnasio_clave_${proveedor}`, valor);
  else localStorage.removeItem(`gimnasio_clave_${proveedor}`);
}

function claveActual() {
  return $('#clave').value.trim();
}

function leerPasaporte() {
  try {
    const datos = JSON.parse(localStorage.getItem(PASAPORTE_KEY));
    return { intentos: [], sesiones: [], ...datos };
  } catch {
    return { intentos: [], sesiones: [] };
  }
}

function guardarPasaporte(pasaporte) {
  localStorage.setItem(PASAPORTE_KEY, JSON.stringify(pasaporte));
}

function registrarIntento(estructura, acierto, campo) {
  const pasaporte = leerPasaporte();
  pasaporte.intentos.push({ estructura, acierto, campo, fecha: new Date().toISOString() });
  pasaporte.intentos = pasaporte.intentos.slice(-300);
  guardarPasaporte(pasaporte);
}

function registrarSesion(modo, resumen) {
  const pasaporte = leerPasaporte();
  pasaporte.sesiones.push({ modo, resumen, fecha: new Date().toISOString() });
  pasaporte.sesiones = pasaporte.sesiones.slice(-100);
  guardarPasaporte(pasaporte);
}

/* ===================== Llamadas a los proveedores ===================== */

function extraerTextoRespuesta(raw) {
  let datos;
  try {
    datos = JSON.parse(raw);
  } catch {
    return raw;
  }
  if (typeof datos === 'string') return datos;
  const contenido = datos?.choices?.[0]?.message?.content ?? datos?.text ?? datos?.result ?? datos?.response;
  return typeof contenido === 'string' ? contenido : raw;
}

async function llamarTexto(sistema, usuario) {
  const proveedor = PROVEEDORES[estado.proveedor];
  const modelo = $('#modelo-texto').value;
  const clave = claveActual();
  let respuesta;

  if (estado.proveedor === 'free') {
    respuesta = await fetch(proveedor.textoUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: usuario, system: sistema, model: modelo, json: true })
    });
  } else {
    const cabeceras = { 'Content-Type': 'application/json', Authorization: `Bearer ${clave}` };
    if (estado.proveedor === 'openrouter') {
      cabeceras['HTTP-Referer'] = location.origin;
      cabeceras['X-Title'] = 'Gimnasio de Pensamiento Crítico';
    }
    respuesta = await fetch(proveedor.textoUrl, {
      method: 'POST',
      headers: cabeceras,
      body: JSON.stringify({
        model: modelo,
        messages: [
          { role: 'system', content: sistema },
          { role: 'user', content: usuario }
        ],
        temperature: 0.7
      })
    });
  }

  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  return extraerTextoRespuesta(await respuesta.text());
}

function extraerJSON(texto) {
  const limpio = texto.replace(/```(?:json)?/gi, '').trim();
  const inicio = limpio.search(/[\[{]/);
  if (inicio === -1) throw new Error('La respuesta no contiene JSON');
  const cierre = limpio[inicio] === '[' ? ']' : '}';
  const fin = limpio.lastIndexOf(cierre);
  if (fin < inicio) throw new Error('JSON incompleto');
  const bruto = limpio.slice(inicio, fin + 1);
  try {
    return JSON.parse(bruto);
  } catch {
    return JSON.parse(bruto.replace(/\\(?!["\\\/bfnrtu])/g, '\\\\'));
  }
}

async function pedirJSON(sistema, usuario, normalizar) {
  let ultimoError = new Error('Formato inesperado de la IA');
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const resultado = normalizar(extraerJSON(await llamarTexto(sistema, usuario)));
      if (resultado) return resultado;
    } catch (error) {
      ultimoError = error;
      console.warn(`Intento ${intento} fallido:`, error);
    }
    if (intento < 3) {
      actualizarCarga(`Reintentando (${intento + 1} de 3)…`);
      await pausa(1200);
    }
  }
  throw ultimoError;
}

function blobADataUrl(blob) {
  return new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = () => resolve(lector.result);
    lector.onerror = reject;
    lector.readAsDataURL(blob);
  });
}

async function generarImagen(prompt) {
  const proveedor = PROVEEDORES[estado.proveedor];
  const modelo = $('#modelo-imagen').value;
  const clave = claveActual();
  const texto = `${prompt}. ${ESTILO_IMAGEN}`;
  const semilla = aleatorioSemilla();

  if (estado.proveedor === 'free') {
    const respuesta = await fetch(proveedor.imagenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: texto, model: modelo, seed: semilla, width: 512, height: 512 })
    });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    return blobADataUrl(await respuesta.blob());
  }

  if (estado.proveedor === 'pollinations') {
    return `${proveedor.imagenUrl}${encodeURIComponent(texto)}?key=${encodeURIComponent(clave)}&model=${encodeURIComponent(modelo)}&seed=${semilla}&width=512&height=512`;
  }

  const config = CATALOGOS.openrouter.imagenes.find(m => m.value === modelo);
  const respuesta = await fetch(proveedor.imagenUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${clave}`,
      'HTTP-Referer': location.origin,
      'X-Title': 'Gimnasio de Pensamiento Crítico'
    },
    body: JSON.stringify({
      model: modelo,
      modalities: config?.pureImage ? ['image'] : ['image', 'text'],
      messages: [{ role: 'user', content: texto }],
      ...(config?.pureImage ? {} : { image_config: { aspect_ratio: '4:3' } })
    })
  });
  if (!respuesta.ok) throw new Error(`OpenRouter imagen (${respuesta.status})`);

  const datos = await respuesta.json();
  const mensaje = datos.choices?.[0]?.message;
  const imagen = mensaje?.images?.[0]?.image_url?.url
    || mensaje?.images?.[0]?.imageUrl?.url
    || (Array.isArray(mensaje?.content) ? mensaje.content.find(p => p.type === 'image_url')?.image_url?.url : null);
  if (!imagen) throw new Error('OpenRouter no devolvió una imagen');
  if (imagen.startsWith('data:')) return imagen;

  const imagenRespuesta = await fetch(imagen);
  if (!imagenRespuesta.ok) throw new Error('No se pudo descargar la imagen');
  return blobADataUrl(await imagenRespuesta.blob());
}

function crearFigura(prompt, objeto) {
  if (!estado.usarImagen || !prompt) return null;
  const marco = h('div', { class: 'imagen-marco cargando', text: 'Generando imagen…' });
  generarImagen(prompt)
    .then(src => {
      if (objeto) objeto.src = src;
      marco.replaceChildren(h('img', { src, alt: 'Ilustración generada por IA', class: 'imagen' }));
    })
    .catch(error => {
      console.error('Error generando imagen:', error);
      marco.textContent = 'No fue posible generar la imagen.';
      marco.classList.add('error');
    })
    .finally(() => marco.classList.remove('cargando'));
  return h('figure', { class: 'figura' }, marco);
}

function obtenerFigura(objeto, prompt) {
  if (!('figura' in objeto)) objeto.figura = crearFigura(prompt, objeto);
  return objeto.figura;
}

/* ===================== Configuración de proveedor y modelos ===================== */

function llenarSelect(select, opciones, defecto) {
  select.replaceChildren(...opciones.map(o => h('option', { value: o.value, text: o.label })));
  select.value = defecto;
}

function cambiarProveedor(proveedor) {
  estado.proveedor = proveedor;
  localStorage.setItem('gimnasio_proveedor', proveedor);
  const config = PROVEEDORES[proveedor];
  const catalogo = CATALOGOS[proveedor];

  $('#campo-clave').classList.toggle('oculto', !config.requiereClave);
  $('#clave').value = config.requiereClave ? leerClave(proveedor) : '';
  $('#clave').placeholder = config.placeholder || '';
  $('#ayuda-proveedor').textContent = config.ayuda;

  llenarSelect($('#modelo-texto'), catalogo.texto, catalogo.textoDefecto);
  llenarSelect($('#modelo-imagen'), catalogo.imagenes, catalogo.imagenDefecto);
}

async function validarClave() {
  const clave = claveActual();
  const config = PROVEEDORES[estado.proveedor];
  if (!config.requiereClave) return aviso('Red Descartes no requiere API key.', 'info');
  if (!clave) return aviso('Escribe tu API key primero.', 'error');

  const cabeceras = { Authorization: `Bearer ${clave}` };
  if (estado.proveedor === 'openrouter') {
    cabeceras['HTTP-Referer'] = location.origin;
    cabeceras['X-Title'] = 'Gimnasio de Pensamiento Crítico';
  }

  try {
    const respuesta = await fetch(config.validarUrl, { headers: cabeceras });
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    escribirClave(estado.proveedor, clave);
    aviso(`API key de ${config.nombre} válida y guardada en este navegador.`, 'ok');
  } catch (error) {
    aviso(`No se pudo validar la key: ${error.message}`, 'error');
  }
}

function seleccionarModo(modo) {
  estado.modo = modo;
  $$('.modo-card').forEach(b => b.classList.toggle('activo', b.dataset.modo === modo));
  $('#grupo-numero').classList.toggle('oculto', modo !== 'drill');
  $('#grupo-material').classList.toggle('oculto', modo !== 'escena');
}

function mostrarVista(nombre) {
  $$('.vista').forEach(v => v.classList.toggle('activa', v.id === `vista-${nombre}`));
  $$('.nav-btn').forEach(b => b.classList.toggle('activo', b.dataset.vista === nombre));
  if (nombre === 'pasaporte') renderPasaporte();
  window.scrollTo(0, 0);
}

/* ===================== Componentes comunes de sesión ===================== */

function nuevoContenedor() {
  const contenedor = $('#sesion');
  contenedor.replaceChildren();
  return contenedor;
}

function cabeceraSesion(titulo) {
  return h('div', { class: 'cabecera-sesion' },
    h('h2', { text: titulo }),
    h('div', { class: 'acciones-cabecera' },
      h('button', { class: 'boton-claro', onclick: descargarSesion }, 'Descargar sesión (HTML)'),
      h('button', { class: 'boton-texto', onclick: () => mostrarVista('inicio') }, 'Salir sin registrar')
    )
  );
}

function barraProgreso(fraccion) {
  return h('div', { class: 'progreso' }, h('div', { class: 'progreso-barra', style: `width:${Math.round(fraccion * 100)}%` }));
}

function renderCargando(mensaje) {
  nuevoContenedor().append(h('div', { class: 'carga' },
    h('div', { class: 'spinner' }),
    h('p', { id: 'carga-texto', text: mensaje })
  ));
}

function actualizarCarga(mensaje) {
  const texto = $('#carga-texto');
  if (texto) texto.textContent = mensaje;
}

function renderError(mensaje) {
  nuevoContenedor().append(h('div', { class: 'tarjeta' },
    h('h2', { text: 'No se pudo generar la sesión' }),
    h('p', { text: mensaje }),
    h('div', { class: 'acciones' },
      h('button', { class: 'boton-principal', onclick: () => mostrarVista('inicio') }, 'Volver a configurar')
    )
  ));
}

function renderFinal(titulo, mensaje, detalle) {
  nuevoContenedor().append(h('div', { class: 'tarjeta resumen' },
    h('h2', { text: titulo }),
    h('p', { class: 'grande', text: detalle }),
    h('p', { text: mensaje }),
    h('div', { class: 'acciones' },
      h('button', { class: 'boton-principal', onclick: () => mostrarVista('inicio') }, 'Nueva sesión'),
      h('button', { class: 'boton-secundario', onclick: () => mostrarVista('pasaporte') }, 'Ver pasaporte'),
      h('button', { class: 'boton-secundario', onclick: descargarSesion }, 'Descargar sesión (HTML)')
    )
  ));
  renderizarMatematicas($('#sesion'));
}

function bloqueOpciones(textos, { elegida, correcta, comprobado, onElegir }) {
  return h('div', { class: 'opciones' }, textos.map((texto, i) => {
    let clase = 'opcion';
    if (comprobado) {
      if (i === correcta) clase += ' correcta';
      else if (i === elegida) clase += ' incorrecta';
    } else if (i === elegida) {
      clase += ' elegida';
    }
    return h('button', { class: clase, type: 'button', disabled: comprobado, onclick: () => onElegir(i) },
      h('span', { class: 'letra', text: LETRAS[i] }),
      h('span', { text: texto })
    );
  }));
}

function bloqueRetro(titulo, datos, etiquetas) {
  return h('div', { class: 'retro' },
    h('h4', { text: titulo }),
    Object.entries(etiquetas)
      .filter(([clave]) => datos[clave])
      .map(([clave, etiqueta]) => h('p', {}, h('strong', { text: `${etiqueta}: ` }), datos[clave]))
  );
}

/* ===================== Modo Drill ===================== */

function promptDrill(campo, n, nivel, listaEstructuras) {
  return `Crea ${n} ítems de análisis de argumentos sobre el campo "${campo}", nivel ${NIVELES[nivel]}.
Cada ítem presenta evidencia para una conclusión con UNA brecha lógica o metodológica, que debe corresponder exactamente a la estructura asignada en su posición:
${listaEstructuras}
Cada ítem tiene 4 interpretaciones de la brecha: exactamente una es correcta y las otras son distractores plausibles.
Devuelve SOLO un array JSON con este formato:
[{"argumento":"3 a 5 frases con la evidencia y la conclusión","pregunta":"¿Cuál es el problema principal del argumento?","opciones":["...","...","...","..."],"correcta":0,"analisis":"por qué la correcta es correcta y por qué cada distractor falla","transferible":"el patrón abstracto, en una frase","idea_imagen":"descripción visual en inglés, sin texto ni letras"}]
"correcta" es el índice (0 a 3) de la opción correcta. No reveles la respuesta en el argumento.`;
}

function esOpcionValida(x) {
  return x && typeof x.argumento === 'string' && Array.isArray(x.opciones) && x.opciones.length === 4
    && Number.isInteger(x.correcta) && x.correcta >= 0 && x.correcta <= 3;
}

function normalizarDrill(datos, asignadas) {
  const lista = Array.isArray(datos) ? datos : Object.values(datos || {}).find(Array.isArray);
  if (!lista) return null;
  const validos = lista.filter(esOpcionValida).slice(0, asignadas.length);
  if (!validos.length) return null;
  return validos.map((x, i) => {
    const { opciones, correcta } = barajarOpciones(x.opciones, x.correcta);
    return {
      estructura: asignadas[i],
      argumento: x.argumento,
      pregunta: x.pregunta || '¿Cuál es el problema principal del argumento?',
      opciones,
      correcta,
      analisis: x.analisis || '',
      transferible: x.transferible || '',
      imagen: x.idea_imagen || ''
    };
  });
}

async function iniciarDrill() {
  const n = Number($('#numero').value);
  const asignadas = barajar(Object.keys(ESTRUCTURAS)).slice(0, n);
  const lista = asignadas.map((id, i) => `${i + 1}. ${id} (${ESTRUCTURAS[id]})`).join('\n');
  const items = await pedirJSON(SISTEMA, promptDrill(estado.campo, n, estado.nivel, lista), datos => normalizarDrill(datos, asignadas));
  estado.sesion = { modo: 'drill', items, indice: 0, aciertos: 0, elegida: null, comprobado: false, pista: false };
  renderDrill();
}

function renderDrill() {
  const s = estado.sesion;
  const item = s.items[s.indice];
  const c = nuevoContenedor();
  c.append(cabeceraSesion('Drill · juicio sobre argumentos'), barraProgreso(s.indice / s.items.length));

  const tarjeta = h('div', { class: 'tarjeta' },
    h('p', { class: 'nota', text: `Ítem ${s.indice + 1} de ${s.items.length} · Aciertos: ${s.aciertos}` }),
    obtenerFigura(item, item.imagen),
    h('p', { class: 'argumento', text: item.argumento }),
    h('h3', { text: item.pregunta }),
    bloqueOpciones(item.opciones, {
      elegida: s.elegida,
      correcta: item.correcta,
      comprobado: s.comprobado,
      onElegir: i => { s.elegida = i; renderDrill(); }
    })
  );

  if (!s.comprobado) {
    tarjeta.append(h('div', { class: 'acciones' },
      h('button', { class: 'boton-secundario', onclick: () => { s.pista = true; renderDrill(); } }, 'Pista'),
      h('button', { class: 'boton-principal', disabled: s.elegida === null, onclick: drillComprobar }, 'Comprobar respuesta')
    ));
    if (s.pista) {
      tarjeta.append(h('p', { class: 'pista', text: `Pista: la estructura es «${ESTRUCTURAS[item.estructura]}». ¿Qué se confunde aquí?` }));
    }
  } else {
    const acierto = s.elegida === item.correcta;
    tarjeta.append(
      h('div', { class: acierto ? 'veredicto ok' : 'veredicto mal', text: acierto ? '✔ Correcto' : `✘ Incorrecto. La correcta es la ${LETRAS[item.correcta]}.` }),
      h('div', { class: 'bloque' }, h('h4', { text: 'Análisis' }), h('p', { text: item.analisis })),
      h('div', { class: 'bloque' }, h('h4', { text: `Patrón transferible · ${ESTRUCTURAS[item.estructura]}` }), h('p', { text: item.transferible })),
      h('div', { class: 'acciones' },
        h('button', { class: 'boton-principal', onclick: drillSiguiente }, s.indice + 1 < s.items.length ? 'Siguiente' : 'Ver resultado')
      )
    );
  }
  c.append(tarjeta);
  renderizarMatematicas(c);
}

function drillComprobar() {
  const s = estado.sesion;
  const item = s.items[s.indice];
  const acierto = s.elegida === item.correcta;
  item.respuesta = s.elegida;
  s.comprobado = true;
  if (acierto) s.aciertos++;
  registrarIntento(item.estructura, acierto, estado.campo);
  renderDrill();
}

function drillSiguiente() {
  const s = estado.sesion;
  if (s.indice + 1 < s.items.length) {
    Object.assign(s, { indice: s.indice + 1, elegida: null, comprobado: false, pista: false });
    return renderDrill();
  }
  const total = s.items.length;
  const porcentaje = Math.round((s.aciertos / total) * 100);
  registrarSesion('drill', `${s.aciertos} de ${total}`);
  renderFinal(
    'Sesión terminada',
    porcentaje >= 60
      ? 'Buen trabajo. Revisa en el pasaporte las estructuras que más te cuestan.'
      : 'Sigue practicando. Cada fallo tiene un nombre: revísalo en el pasaporte.',
    `${s.aciertos} de ${total} (${porcentaje}%)`
  );
}

/* ===================== Modo Escena ===================== */

const ETIQUETAS_LECTURA = {
  evidencia_usada: 'Evidencia que usas',
  fortaleza: 'Lo más sólido de tu lectura',
  objecion_mas_fuerte: 'La objeción más fuerte',
  punto_a_revisar: 'Punto a revisar'
};

const ETIQUETAS_CIERRE = {
  objecion_mas_fuerte: 'La objeción más fuerte a tu postura',
  pregunta_de_cierre: 'Pregunta de cierre'
};

function normalizarEscena(datos) {
  if (!datos || typeof datos.escena !== 'string' || !Array.isArray(datos.marcos)) return null;
  const marcos = datos.marcos.filter(m => m && m.nombre && m.interpretacion).slice(0, 6);
  if (marcos.length < 3) return null;
  return {
    titulo: datos.titulo || 'Escena',
    escena: datos.escena,
    idea_imagen: datos.idea_imagen || '',
    marcos
  };
}

async function iniciarEscena() {
  const base = estado.material
    ? `Usa como escena el siguiente material del alumno. Resúmelo sin inventar datos ni cifras: """${estado.material.slice(0, 4000)}"""`
    : `Crea una escena sintética en el campo "${estado.campo}": una decisión, noticia o propuesta con datos incompletos y una afirmación que pide evaluación.`;

  const datos = await pedirJSON(SISTEMA, `${base}

Devuelve SOLO un objeto JSON con esta forma:
{"titulo":"...","escena":"120 a 180 palabras","idea_imagen":"descripción visual en inglés, sin texto","marcos":[seis objetos]}
Cada marco tiene: {"nombre":"...","interpretacion":"cómo lee la escena este marco, en 2 o 3 frases","fortaleza":"la versión más sólida de ese marco","lo_que_no_ve":"qué no explica o qué evidencia le falta"}
Los seis marcos deben ser distintos (por ejemplo: económico, ético, jurídico, técnico, político, de quien resulta afectado). No los ordenes ni declares un ganador.`, normalizarEscena);

  estado.sesion = { modo: 'escena', datos, fase: 'lectura', lectura: '', postura: '', retro: null, retroCierre: null };
  renderEscena();
}

function renderEscena() {
  const s = estado.sesion;
  const d = s.datos;
  const c = nuevoContenedor();
  c.append(
    cabeceraSesion('Escena · lectura socrática'),
    h('div', { class: 'tarjeta' },
      h('h2', { text: d.titulo }),
      obtenerFigura(d, d.idea_imagen),
      h('p', { class: 'escena', text: d.escena })
    )
  );

  if (s.fase === 'lectura') {
    const area = h('textarea', { rows: 4, placeholder: '¿Qué está pasando? ¿Qué afirmación se evalúa y qué evidencia la sostiene?' });
    area.value = s.lectura;
    area.addEventListener('input', () => { s.lectura = area.value; });
    c.append(h('div', { class: 'tarjeta' },
      h('label', { text: 'Tu lectura inicial' }),
      area,
      h('div', { class: 'acciones' },
        h('button', { class: 'boton-principal', onclick: escenaRevelar }, 'Revelar los seis marcos')
      )
    ));
    renderizarMatematicas(c);
    return;
  }

  c.append(
    h('h3', { text: 'Los seis marcos' }),
    h('div', { class: 'marcos' }, d.marcos.map(m => h('article', { class: 'marco-card' },
      h('h4', { text: m.nombre }),
      h('p', { text: m.interpretacion }),
      h('p', {}, h('strong', { text: 'Versión más sólida: ' }), m.fortaleza),
      h('p', {}, h('strong', { text: 'Lo que no ve: ' }), m.lo_que_no_ve)
    )))
  );

  if (s.fase === 'marcos') {
    c.append(s.retro
      ? bloqueRetro('Retroalimentación sobre tu lectura', s.retro, ETIQUETAS_LECTURA)
      : h('p', { class: 'nota', text: 'No se pudo generar la retroalimentación sobre tu lectura.' }));

    const area = h('textarea', { rows: 4, placeholder: 'Qué concluyes, con qué evidencia y frente a qué objeción.' });
    area.value = s.postura;
    area.addEventListener('input', () => { s.postura = area.value; });
    c.append(h('div', { class: 'tarjeta' },
      h('label', { text: 'Tu postura final' }),
      area,
      h('div', { class: 'acciones' },
        h('button', { class: 'boton-principal', onclick: escenaCerrar }, 'Defender postura')
      )
    ));
  }

  if (s.fase === 'cierre') {
    c.append(
      s.retroCierre
        ? bloqueRetro('Objeción a tu postura', s.retroCierre, ETIQUETAS_CIERRE)
        : h('p', { class: 'nota', text: 'No se pudo generar la objeción final.' }),
      h('div', { class: 'acciones' },
        h('button', { class: 'boton-principal', onclick: () => mostrarVista('inicio') }, 'Nueva sesión')
      )
    );
  }
  renderizarMatematicas(c);
}

async function escenaRevelar() {
  const s = estado.sesion;
  if (s.lectura.trim().length < 20) return aviso('Escribe al menos una frase con tu lectura.', 'error');
  s.fase = 'marcos';
  renderCargando('El entrenador lee tu lectura…');
  const d = s.datos;
  try {
    s.retro = await pedirJSON(SISTEMA, `Escena:
${d.escena}

Marcos (no los ordenes ni declares ganador):
${d.marcos.map(m => `- ${m.nombre}: ${m.interpretacion}`).join('\n')}

Lectura del alumno: """${s.lectura}"""

Devuelve SOLO un objeto JSON con estas claves:
{"evidencia_usada":"qué evidencia de la escena usa el alumno","fortaleza":"lo más sólido de su lectura","objecion_mas_fuerte":"la objeción más fuerte a su lectura, con argumento","punto_a_revisar":"un error de hecho o de razonamiento, si lo hay; si no, indícalo"}`,
      x => (x && typeof x.objecion_mas_fuerte === 'string' ? x : null));
  } catch (error) {
    console.error(error);
    s.retro = null;
  }
  renderEscena();
}

async function escenaCerrar() {
  const s = estado.sesion;
  if (s.postura.trim().length < 20) return aviso('Escribe tu postura final (una o dos frases).', 'error');
  renderCargando('Preparando la objeción más fuerte…');
  try {
    s.retroCierre = await pedirJSON(SISTEMA, `Escena:
${s.datos.escena}

Postura final del alumno: """${s.postura}"""

Devuelve SOLO un objeto JSON con estas claves:
{"objecion_mas_fuerte":"la objeción más fuerte a esta postura, con argumento","pregunta_de_cierre":"una pregunta que obligue al alumno a defender su postura frente a esa objeción"}`,
      x => (x && typeof x.objecion_mas_fuerte === 'string' ? x : null));
  } catch (error) {
    console.error(error);
    s.retroCierre = null;
  }
  s.fase = 'cierre';
  registrarSesion('escena', 'Postura final registrada');
  renderEscena();
}

/* ===================== Modo Detective ===================== */

function promptDetective(campo, nivel) {
  return `Crea un caso de investigación en el campo "${campo}" (nivel ${NIVELES[nivel]}) con TRES capas.
El caso hace una afirmación respaldada por datos. Cada capa oculta una falla distinta de esa afirmación (por ejemplo: muestra sesgada, causa alternativa, tasa base ignorada, variable proxy, razonamiento circular). El caso declara al inicio el criterio con el que se evalúa.
Devuelve SOLO un objeto JSON:
{"titulo":"...","marco":"criterio declarado de antemano","caso":"150 a 200 palabras con la afirmación y los datos","idea_imagen":"descripción visual en inglés, sin texto","capas":[{"pista":"dato o fragmento que orienta la búsqueda","pregunta":"¿Cuál es la falla que hay que detectar?","opciones":["...","...","...","..."],"correcta":0,"explicacion":"por qué esa falla invalida la afirmación","clave":"dato corto que se obtiene al detectar la falla (número, nombre o umbral)"}]}
Incluye exactamente 3 capas. "correcta" es el índice (0 a 3) de la opción correcta.`;
}

function normalizarDetective(datos) {
  if (!datos || typeof datos.caso !== 'string' || !Array.isArray(datos.capas)) return null;
  const capas = datos.capas.filter(c => c && typeof c.pregunta === 'string' && esOpcionValida({ argumento: 'ok', ...c })).slice(0, 3);
  if (capas.length < 2) return null;
  return {
    titulo: datos.titulo || 'Caso',
    marco: datos.marco || 'Criterio no declarado',
    caso: datos.caso,
    idea_imagen: datos.idea_imagen || '',
    capas: capas.map(c => {
      const { opciones, correcta } = barajarOpciones(c.opciones, c.correcta);
      return {
        pista: c.pista || '',
        pregunta: c.pregunta,
        opciones,
        correcta,
        explicacion: c.explicacion || '',
        clave: c.clave || '(sin clave)'
      };
    })
  };
}

async function iniciarDetective() {
  const caso = await pedirJSON(SISTEMA, promptDetective(estado.campo, estado.nivel), normalizarDetective);
  estado.sesion = { modo: 'detective', caso, capa: 0, elegida: null, comprobado: false, aciertos: 0 };
  renderDetective();
}

function renderDetective() {
  const s = estado.sesion;
  const caso = s.caso;
  const capa = caso.capas[s.capa];
  const c = nuevoContenedor();

  c.append(
    cabeceraSesion('Detective · caso por capas'),
    h('div', { class: 'tarjeta' },
      h('h2', { text: caso.titulo }),
      obtenerFigura(caso, caso.idea_imagen),
      h('div', { class: 'marco-caso' }, h('strong', { text: 'Criterio declarado: ' }), caso.marco),
      h('p', { class: 'escena', text: caso.caso })
    )
  );

  const tarjeta = h('div', { class: 'tarjeta' },
    barraProgreso(s.capa / caso.capas.length),
    h('h3', { text: `Capa ${s.capa + 1} de ${caso.capas.length}` }),
    h('p', { class: 'pista-caso', text: capa.pista }),
    h('p', { class: 'pregunta', text: capa.pregunta }),
    bloqueOpciones(capa.opciones, {
      elegida: s.elegida,
      correcta: capa.correcta,
      comprobado: s.comprobado,
      onElegir: i => { s.elegida = i; renderDetective(); }
    })
  );

  if (!s.comprobado) {
    tarjeta.append(h('div', { class: 'acciones' },
      h('button', { class: 'boton-principal', disabled: s.elegida === null, onclick: detectiveComprobar }, 'Comprobar')
    ));
  } else {
    const acierto = s.elegida === capa.correcta;
    tarjeta.append(
      h('div', { class: acierto ? 'veredicto ok' : 'veredicto mal', text: acierto ? '✔ Detectaste la falla' : `✘ La falla era la ${LETRAS[capa.correcta]}` }),
      h('p', { text: capa.explicacion }),
      h('div', { class: 'clave' }, h('span', { text: 'Clave obtenida' }), h('strong', { text: capa.clave })),
      h('div', { class: 'acciones' },
        h('button', { class: 'boton-principal', onclick: detectiveSiguiente }, s.capa + 1 < caso.capas.length ? 'Siguiente capa' : 'Cerrar caso')
      )
    );
  }
  c.append(tarjeta);
  renderizarMatematicas(c);
}

function detectiveComprobar() {
  const s = estado.sesion;
  const capa = s.caso.capas[s.capa];
  if (s.elegida === capa.correcta) s.aciertos++;
  capa.respuesta = s.elegida;
  s.comprobado = true;
  renderDetective();
}

function detectiveSiguiente() {
  const s = estado.sesion;
  s.capa++;
  s.elegida = null;
  s.comprobado = false;
  if (s.capa < s.caso.capas.length) return renderDetective();

  const total = s.caso.capas.length;
  const claveFinal = s.caso.capas[total - 1].clave;
  registrarSesion('detective', `${s.aciertos} de ${total} capas`);
  renderFinal(
    'Caso cerrado',
    `La clave final es «${claveFinal}». Revisa en el pasaporte qué fallas te costaron más.`,
    `${s.aciertos} de ${total} capas detectadas`
  );
}

/* ===================== Inicio de sesión ===================== */

async function iniciarSesion() {
  const config = PROVEEDORES[estado.proveedor];
  if (config.requiereClave && !claveActual()) {
    return aviso(`Escribe tu API key de ${config.nombre}.`, 'error');
  }

  const campo = $('#campo').value.trim();
  const material = $('#material').value.trim();
  if (estado.modo !== 'escena' && !campo) {
    return aviso('Escribe un campo de estudio, por ejemplo: Salud pública.', 'error');
  }
  if (estado.modo === 'escena' && !campo && !material) {
    return aviso('Escribe un campo o pega tu propio material.', 'error');
  }

  estado.campo = campo || 'material propio';
  estado.material = material;
  estado.nivel = $('#nivel').value;
  estado.usarImagen = $('#usar-imagen').checked;

  mostrarVista('sesion');
  renderCargando('Generando la sesión…');

  try {
    if (estado.modo === 'drill') await iniciarDrill();
    else if (estado.modo === 'escena') await iniciarEscena();
    else await iniciarDetective();
  } catch (error) {
    console.error(error);
    renderError('El proveedor no respondió o el modelo no devolvió un formato válido. Revisa la consola (F12), prueba otro modelo o proveedor e intenta de nuevo.');
  }
}

/* ===================== Descarga de la sesión (copia funcional) ===================== */

const CSS_SESION_EXPORTADA = `
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #1f1b2e; background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%) fixed; min-height: 100vh; line-height: 1.5; }
  .oculto { display: none !important; }
  .encabezado-exp { color: #fff; padding: 22px 24px 8px; text-align: center; }
  .encabezado-exp h1 { margin: 0 0 4px; font-size: 1.4rem; }
  .encabezado-exp p { margin: 0; opacity: .9; font-size: .92rem; }
  .contenedor { max-width: 900px; margin: 0 auto; padding: 16px; }
  .tarjeta { background: #fff; border-radius: 14px; box-shadow: 0 6px 24px rgba(40,20,90,.15); padding: 22px; margin-bottom: 18px; }
  .tarjeta h2 { margin: 0 0 12px; color: #4a148c; font-size: 1.2rem; }
  .tarjeta h3 { margin: 14px 0 8px; font-size: 1.08rem; }
  .tarjeta h4 { margin: 14px 0 4px; color: #4a148c; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  label { display: block; font-weight: 600; font-size: .92rem; margin-bottom: 10px; }
  input, select, textarea { width: 100%; margin-top: 6px; padding: 10px 12px; border: 1px solid #d9d2ec; border-radius: 10px; font: inherit; font-weight: 400; }
  textarea { resize: vertical; }
  input:focus, select:focus, textarea:focus { outline: 2px solid #2575fc; outline-offset: 1px; }
  .cabecera-sesion { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; color: #fff; margin-bottom: 12px; }
  .cabecera-sesion h2 { margin: 0; font-size: 1.2rem; color: #fff; }
  .progreso { height: 10px; background: #d9d2ec; border-radius: 999px; overflow: hidden; margin-bottom: 12px; }
  .progreso-barra { height: 100%; background: linear-gradient(90deg, #4a148c, #2575fc); }
  .figura { margin: 0 0 14px; }
  .imagen { width: 100%; border-radius: 12px; display: block; max-height: 380px; object-fit: cover; }
  .argumento, .escena, .pregunta { font-size: 1.02rem; white-space: pre-line; }
  .escena { background: #f5f2fb; padding: 16px; border-radius: 10px; border-left: 4px solid #7e57c2; }
  .pista-caso { color: #6b6480; font-style: italic; }
  .marco-caso { background: #fff8e1; border-left: 4px solid #f9a825; padding: 10px 14px; border-radius: 8px; margin-bottom: 12px; }
  .pista { background: #fff8e1; padding: 10px 14px; border-radius: 8px; font-size: .95rem; }
  .nota { color: #6b6480; font-style: italic; }
  .opciones { display: grid; gap: 10px; margin-top: 12px; }
  .opcion { display: flex; gap: 12px; align-items: flex-start; text-align: left; padding: 12px 14px; border: 2px solid #d9d2ec; border-radius: 10px; background: #fff; color: #1f1b2e; font: inherit; font-size: .98rem; cursor: pointer; transition: all .15s; }
  .opcion:hover:not(:disabled) { border-color: #7e57c2; background: #f5f2fb; }
  .opcion:disabled { cursor: default; }
  .opcion .letra { flex: 0 0 28px; height: 28px; border-radius: 50%; background: #d9d2ec; display: grid; place-items: center; font-weight: 700; font-size: .85rem; }
  .opcion.elegida { border-color: #4a148c; background: #f5f2fb; }
  .opcion.elegida .letra { background: #4a148c; color: #fff; }
  .opcion.correcta { border-color: #2e7d32; background: #e8f5e9; }
  .opcion.correcta .letra { background: #2e7d32; color: #fff; }
  .opcion.incorrecta { border-color: #c62828; background: #ffebee; }
  .opcion.incorrecta .letra { background: #c62828; color: #fff; }
  .veredicto { margin-top: 16px; padding: 12px 14px; border-radius: 10px; font-weight: 700; }
  .veredicto.ok { background: #e8f5e9; color: #2e7d32; }
  .veredicto.mal { background: #ffebee; color: #c62828; }
  .bloque { margin-top: 14px; }
  .bloque h4 { margin: 0 0 4px; }
  .bloque p { margin: 0; }
  .clave { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 14px; padding: 12px 14px; background: #e3f2fd; border-radius: 10px; flex-wrap: wrap; }
  .retro { background: #f5f2fb; border-radius: 12px; padding: 16px; margin-top: 14px; }
  .retro h4 { margin: 0 0 8px; }
  .retro p { margin: 6px 0; }
  .marcos { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin: 14px 0; }
  .marco-card { background: #fff; border: 1px solid #d9d2ec; border-radius: 12px; padding: 14px; }
  .marco-card h4 { margin: 0 0 6px; }
  .marco-card p { margin: 6px 0; font-size: .93rem; }
  .resumen { text-align: center; }
  .resumen .grande { font-size: 2rem; font-weight: 800; color: #4a148c; margin: 8px 0; }
  .carga { text-align: center; padding: 30px; }
  .acciones { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 16px; }
  .acciones .boton-principal { flex: 1; min-width: 180px; }
  .boton-principal, .boton-secundario { font: inherit; font-weight: 700; cursor: pointer; border-radius: 10px; padding: 13px 16px; transition: all .2s; }
  .boton-principal { border: none; background: linear-gradient(135deg, #4a148c, #2575fc); color: #fff; }
  .boton-principal:disabled { background: #b0a9c2; cursor: not-allowed; }
  .boton-principal:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,.2); }
  .boton-secundario { border: 2px solid #4a148c; background: #fff; color: #4a148c; }
  .boton-secundario:hover { background: #f5f2fb; }
  .cabecera-sesion .boton-secundario { border-color: #fff; color: #fff; background: rgba(255,255,255,.15); padding: 8px 14px; }
  .pie-exp { text-align: center; color: #fff; font-size: .9rem; padding: 18px 16px 28px; }
  @media (max-width: 680px) { .marcos, .grid-2 { grid-template-columns: 1fr; } }
`;

function escapar(texto) {
  return String(texto ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

async function imagenParaExportar(src) {
  if (!src) return null;
  if (src.startsWith('data:')) return src;
  try {
    const respuesta = await fetch(src);
    if (!respuesta.ok) return null;
    return await blobADataUrl(await respuesta.blob());
  } catch {
    return null;
  }
}

async function prepararSesionExportable() {
  const s = estado.sesion;
  const imagen = async objeto => (objeto?.src ? imagenParaExportar(objeto.src) : null);
  const base = {
    modo: s.modo,
    campo: estado.campo,
    nivel: estado.nivel,
    fecha: new Date().toLocaleString('es'),
    proveedores: PROVEEDORES,
    catalogos: CATALOGOS,
    sistema: SISTEMA,
    etiquetas: { lectura: ETIQUETAS_LECTURA, cierre: ETIQUETAS_CIERRE }
  };

  if (s.modo === 'drill') {
    base.items = await Promise.all(s.items.map(async it => ({
      estructura: ESTRUCTURAS[it.estructura],
      argumento: it.argumento,
      pregunta: it.pregunta,
      opciones: it.opciones,
      correcta: it.correcta,
      analisis: it.analisis,
      transferible: it.transferible,
      figura: await imagen(it)
    })));
  } else if (s.modo === 'escena') {
    base.escena = {
      titulo: s.datos.titulo,
      escena: s.datos.escena,
      marcos: s.datos.marcos,
      figura: await imagen(s.datos)
    };
  } else {
    base.caso = {
      titulo: s.caso.titulo,
      marco: s.caso.marco,
      caso: s.caso.caso,
      figura: await imagen(s.caso),
      capas: s.caso.capas.map(c => ({
        pista: c.pista,
        pregunta: c.pregunta,
        opciones: c.opciones,
        correcta: c.correcta,
        explicacion: c.explicacion,
        clave: c.clave
      }))
    };
  }
  return base;
}

/*
 * Motor de la copia descargada. Se serializa con toString() y se incrusta en el HTML,
 * así que debe ser autocontenido: no puede usar variables externas a la función.
 */
function reproductorSesion(SESION) {
  'use strict';

  const LETRAS = ['A', 'B', 'C', 'D'];
  const MODO = SESION.modo;
  const raiz = document.getElementById('app');

  function h(tag, props = {}, ...hijos) {
    const el = document.createElement(tag);
    for (const [clave, valor] of Object.entries(props)) {
      if (valor === null || valor === undefined || valor === false) continue;
      if (clave === 'class') el.className = valor;
      else if (clave === 'text') el.textContent = valor;
      else if (clave.startsWith('on')) el.addEventListener(clave.slice(2), valor);
      else el.setAttribute(clave, valor === true ? '' : valor);
    }
    for (const hijo of hijos.flat()) {
      if (hijo === null || hijo === undefined || hijo === false) continue;
      el.append(hijo instanceof Node ? hijo : document.createTextNode(String(hijo)));
    }
    return el;
  }

  const st = {};
  function reiniciarEstado() {
    Object.assign(st, {
      indice: 0, elegida: null, comprobado: false, pista: false, respuestas: [],
      fase: 'lectura', lectura: '', postura: '', retro: null, retroCierre: null, aviso: ''
    });
  }
  reiniciarEstado();

  function reiniciar() {
    reiniciarEstado();
    renderTodo();
  }

  const contenido = h('div', { class: 'contenido' });
  raiz.append(contenido);

  let ctrl = null;
  if (MODO === 'escena') {
    ctrl = crearControlesCoach();
    raiz.insertBefore(ctrl.bloque, contenido);
  }

  function crearControlesCoach() {
    const proveedores = SESION.proveedores;
    const catalogos = SESION.catalogos;
    const selProv = h('select', {}, Object.entries(proveedores).map(([k, v]) => h('option', { value: k, text: v.nombre })));
    const selMod = h('select', {});
    const inputClave = h('input', { type: 'password', placeholder: 'Solo si el proveedor lo exige', autocomplete: 'off' });
    const bloqueClave = h('label', {}, 'API key (no se guarda en el archivo)', inputClave);

    function llenarModelos() {
      const p = selProv.value;
      selMod.replaceChildren(...catalogos[p].texto.map(m => h('option', { value: m.value, text: m.label })));
      selMod.value = catalogos[p].textoDefecto;
      bloqueClave.classList.toggle('oculto', !proveedores[p].requiereClave);
    }
    selProv.addEventListener('change', llenarModelos);
    llenarModelos();

    const bloque = h('div', { class: 'tarjeta' },
      h('h3', { text: 'Retroalimentación del entrenador (opcional)' }),
      h('p', { class: 'nota', text: 'Para recibir comentarios sobre tu lectura necesitas conexión. Red Descartes no pide clave; con los demás proveedores escribe tu propia API key.' }),
      h('div', { class: 'grid-2' },
        h('label', {}, 'Proveedor', selProv),
        h('label', {}, 'Modelo de texto', selMod)
      ),
      bloqueClave
    );
    return { bloque, proveedor: selProv, modelo: selMod, clave: inputClave };
  }

  async function llamarCoach(sistema, usuario) {
    const p = ctrl.proveedor.value;
    const config = SESION.proveedores[p];
    const modelo = ctrl.modelo.value;
    const clave = ctrl.clave.value.trim();
    let respuesta;

    if (p === 'free') {
      respuesta = await fetch(config.textoUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: usuario, system: sistema, model: modelo, json: true })
      });
    } else {
      if (!clave) throw new Error('Falta la API key del proveedor');
      const cabeceras = { 'Content-Type': 'application/json', Authorization: `Bearer ${clave}` };
      if (p === 'openrouter') {
        cabeceras['HTTP-Referer'] = location.origin;
        cabeceras['X-Title'] = 'Gimnasio de Pensamiento Crítico';
      }
      respuesta = await fetch(config.textoUrl, {
        method: 'POST',
        headers: cabeceras,
        body: JSON.stringify({
          model: modelo,
          messages: [{ role: 'system', content: sistema }, { role: 'user', content: usuario }],
          temperature: 0.7
        })
      });
    }
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);

    const raw = await respuesta.text();
    let texto = raw;
    try {
      const datos = JSON.parse(raw);
      if (typeof datos === 'string') texto = datos;
      else {
        const contenidoIA = datos?.choices?.[0]?.message?.content ?? datos?.text ?? datos?.result ?? datos?.response;
        if (typeof contenidoIA === 'string') texto = contenidoIA;
      }
    } catch (e) { /* respuesta en texto plano */ }

    const limpio = texto.replace(/```(?:json)?/gi, '').trim();
    const inicio = limpio.search(/[\[{]/);
    if (inicio === -1) throw new Error('La respuesta no contiene JSON');
    const cierre = limpio[inicio] === '[' ? ']' : '}';
    const fin = limpio.lastIndexOf(cierre);
    const bruto = limpio.slice(inicio, fin + 1);
    try {
      return JSON.parse(bruto);
    } catch {
      return JSON.parse(bruto.replace(/\\(?!["\\\/bfnrtu])/g, '\\\\'));
    }
  }

  async function consultarCoach(sistema, usuario) {
    try {
      const resultado = await llamarCoach(sistema, usuario);
      if (resultado && typeof resultado.objecion_mas_fuerte === 'string') return resultado;
      st.aviso = 'El entrenador no devolvió una retroalimentación válida.';
    } catch (error) {
      st.aviso = `No se pudo obtener la retroalimentación: ${error.message}.`;
    }
    return null;
  }

  function figuraDe(objeto, alt) {
    return objeto && objeto.figura
      ? h('figure', { class: 'figura' }, h('img', { src: objeto.figura, alt, class: 'imagen' }))
      : h('span', { class: 'oculto' });
  }

  function renderTodo() {
    contenido.replaceChildren();
    if (MODO === 'escena') renderEscena();
    else renderPreguntas();
    typesetear();
  }

  function typesetear() {
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise([raiz]).catch(() => {});
    }
  }

  function elementos() {
    return MODO === 'drill' ? SESION.items : SESION.caso.capas;
  }

  function aciertos() {
    return elementos().filter((el, i) => st.respuestas[i] === el.correcta).length;
  }

  function cabecera(titulo) {
    return h('div', { class: 'cabecera-sesion' },
      h('h2', { text: titulo }),
      h('button', { class: 'boton-secundario', onclick: reiniciar }, 'Reiniciar sesión')
    );
  }

  function finalizar() {
    const lista = elementos();
    const total = lista.length;
    const ok = aciertos();
    const porcentaje = Math.round((ok / total) * 100);
    let mensaje;
    let titulo;
    if (MODO === 'drill') {
      titulo = 'Sesión terminada';
      mensaje = porcentaje >= 60
        ? 'Buen trabajo. Revisa qué estructuras te costaron más.'
        : 'Sigue practicando. Cada fallo tiene un nombre: revísalo y vuelve a intentarlo.';
    } else {
      titulo = 'Caso cerrado';
      mensaje = `La clave final es «${SESION.caso.capas[total - 1].clave}».`;
    }
    const resumen = MODO === 'drill'
      ? `${ok} de ${total} (${porcentaje}%)`
      : `${ok} de ${total} capas detectadas`;
    contenido.replaceChildren(
      h('div', { class: 'tarjeta resumen' },
        h('h2', { text: titulo }),
        h('p', { class: 'grande', text: resumen }),
        h('p', { text: mensaje }),
        h('div', { class: 'acciones' },
          h('button', { class: 'boton-principal', onclick: reiniciar }, 'Repetir sesión')
        )
      )
    );
  }

  function renderPreguntas() {
    const esDrill = MODO === 'drill';
    const lista = elementos();
    const el = lista[st.indice];

    if (!esDrill) {
      contenido.append(h('div', { class: 'tarjeta' },
        h('h2', { text: SESION.caso.titulo }),
        figuraDe(SESION.caso, 'Ilustración del caso'),
        h('div', { class: 'marco-caso' }, h('strong', { text: 'Criterio declarado: ' }), SESION.caso.marco),
        h('p', { class: 'escena', text: SESION.caso.caso })
      ));
    }

    contenido.append(
      cabecera(esDrill ? 'Drill · juicio sobre argumentos' : 'Detective · caso por capas'),
      h('div', { class: 'progreso' }, h('div', { class: 'progreso-barra', style: `width:${Math.round((st.indice / lista.length) * 100)}%` }))
    );

    const tarjeta = h('div', { class: 'tarjeta' },
      h('p', { class: 'nota', text: esDrill
        ? `Ítem ${st.indice + 1} de ${lista.length} · Aciertos: ${aciertos()}`
        : `Capa ${st.indice + 1} de ${lista.length}` })
    );

    if (esDrill) {
      tarjeta.append(figuraDe(el, 'Ilustración del ítem'), h('p', { class: 'argumento', text: el.argumento }));
    } else {
      tarjeta.append(h('p', { class: 'pista-caso', text: el.pista }));
    }

    tarjeta.append(h('h3', { text: el.pregunta }));
    tarjeta.append(h('div', { class: 'opciones' }, el.opciones.map((texto, i) => {
      let clase = 'opcion';
      if (st.comprobado) {
        if (i === el.correcta) clase += ' correcta';
        else if (i === st.respuestas[st.indice]) clase += ' incorrecta';
      } else if (i === st.elegida) {
        clase += ' elegida';
      }
      return h('button', {
        class: clase,
        type: 'button',
        disabled: st.comprobado,
        onclick: () => { st.elegida = i; renderTodo(); }
      }, h('span', { class: 'letra', text: LETRAS[i] }), h('span', { text: texto }));
    })));

    if (!st.comprobado) {
      if (esDrill && st.pista) {
        tarjeta.append(h('p', { class: 'pista', text: `Pista: la estructura es «${el.estructura}». ¿Qué se confunde aquí?` }));
      }
      tarjeta.append(h('div', { class: 'acciones' },
        esDrill ? h('button', { class: 'boton-secundario', onclick: () => { st.pista = true; renderTodo(); } }, 'Pista') : null,
        h('button', {
          class: 'boton-principal',
          disabled: st.elegida === null,
          onclick: () => {
            st.respuestas[st.indice] = st.elegida;
            st.comprobado = true;
            renderTodo();
          }
        }, esDrill ? 'Comprobar respuesta' : 'Comprobar')
      ));
    } else {
      const acierto = st.respuestas[st.indice] === el.correcta;
      tarjeta.append(h('div', {
        class: acierto ? 'veredicto ok' : 'veredicto mal',
        text: esDrill
          ? (acierto ? '✔ Correcto' : `✘ Incorrecto. La correcta es la ${LETRAS[el.correcta]}.`)
          : (acierto ? '✔ Detectaste la falla' : `✘ La falla era la ${LETRAS[el.correcta]}`)
      }));
      if (esDrill) {
        tarjeta.append(
          h('div', { class: 'bloque' }, h('h4', { text: 'Análisis' }), h('p', { text: el.analisis })),
          h('div', { class: 'bloque' }, h('h4', { text: `Patrón transferible · ${el.estructura}` }), h('p', { text: el.transferible }))
        );
      } else {
        tarjeta.append(
          h('p', { text: el.explicacion }),
          h('div', { class: 'clave' }, h('span', { text: 'Clave obtenida' }), h('strong', { text: el.clave }))
        );
      }
      const esUltimo = st.indice + 1 >= lista.length;
      tarjeta.append(h('div', { class: 'acciones' },
        h('button', {
          class: 'boton-principal',
          onclick: () => {
            st.indice++;
            st.elegida = null;
            st.comprobado = false;
            st.pista = false;
            if (st.indice >= lista.length) finalizar();
            else renderTodo();
          }
        }, esUltimo ? (esDrill ? 'Ver resultado' : 'Cerrar caso') : (esDrill ? 'Siguiente' : 'Siguiente capa'))
      ));
    }
    contenido.append(tarjeta);
  }

  async function revelarEscena() {
    if (st.lectura.trim().length < 20) return alert('Escribe al menos una frase con tu lectura.');
    st.fase = 'marcos';
    st.aviso = '';
    contenido.replaceChildren(h('div', { class: 'tarjeta carga' }, h('p', { text: 'El entrenador lee tu lectura…' })));
    const d = SESION.escena;
    st.retro = await consultarCoach(SESION.sistema, `Escena:
${d.escena}

Marcos (no los ordenes ni declares ganador):
${d.marcos.map(m => `- ${m.nombre}: ${m.interpretacion}`).join('\n')}

Lectura del alumno: """${st.lectura}"""

Devuelve SOLO un objeto JSON con estas claves:
{"evidencia_usada":"qué evidencia de la escena usa el alumno","fortaleza":"lo más sólido de su lectura","objecion_mas_fuerte":"la objeción más fuerte a su lectura, con argumento","punto_a_revisar":"un error de hecho o de razonamiento, si lo hay; si no, indícalo"}`);
    renderTodo();
  }

  async function cerrarEscena() {
    if (st.postura.trim().length < 20) return alert('Escribe tu postura final (una o dos frases).');
    contenido.replaceChildren(h('div', { class: 'tarjeta carga' }, h('p', { text: 'Preparando la objeción más fuerte…' })));
    st.retroCierre = await consultarCoach(SESION.sistema, `Escena:
${SESION.escena.escena}

Postura final del alumno: """${st.postura}"""

Devuelve SOLO un objeto JSON con estas claves:
{"objecion_mas_fuerte":"la objeción más fuerte a esta postura, con argumento","pregunta_de_cierre":"una pregunta que obligue al alumno a defender su postura frente a esa objeción"}`);
    st.fase = 'cierre';
    renderTodo();
  }

  function bloqueRetro(titulo, datos, etiquetas) {
    return h('div', { class: 'retro' },
      h('h4', { text: titulo }),
      Object.entries(etiquetas)
        .filter(([clave]) => datos[clave])
        .map(([clave, etiqueta]) => h('p', {}, h('strong', { text: `${etiqueta}: ` }), datos[clave]))
    );
  }

  function renderEscena() {
    const d = SESION.escena;
    contenido.append(h('div', { class: 'tarjeta' },
      h('h2', { text: d.titulo }),
      figuraDe(d, 'Ilustración de la escena'),
      h('p', { class: 'escena', text: d.escena })
    ));

    if (st.fase === 'lectura') {
      const area = h('textarea', { rows: 4, placeholder: '¿Qué está pasando? ¿Qué afirmación se evalúa y qué evidencia la sostiene?' });
      area.value = st.lectura;
      area.addEventListener('input', () => { st.lectura = area.value; });
      contenido.append(h('div', { class: 'tarjeta' },
        h('label', { text: 'Tu lectura inicial' }),
        area,
        h('div', { class: 'acciones' }, h('button', { class: 'boton-principal', onclick: revelarEscena }, 'Revelar los seis marcos'))
      ));
    } else {
      contenido.append(h('h3', { text: 'Los seis marcos' }), h('div', { class: 'marcos' }, d.marcos.map(m => h('article', { class: 'marco-card' },
        h('h4', { text: m.nombre }),
        h('p', { text: m.interpretacion }),
        h('p', {}, h('strong', { text: 'Versión más sólida: ' }), m.fortaleza),
        h('p', {}, h('strong', { text: 'Lo que no ve: ' }), m.lo_que_no_ve)
      ))));

      if (st.fase === 'marcos') {
        contenido.append(st.retro
          ? bloqueRetro('Retroalimentación sobre tu lectura', st.retro, SESION.etiquetas.lectura)
          : h('p', { class: 'nota', text: st.aviso || 'Sin retroalimentación.' }));
        const area = h('textarea', { rows: 4, placeholder: 'Qué concluyes, con qué evidencia y frente a qué objeción.' });
        area.value = st.postura;
        area.addEventListener('input', () => { st.postura = area.value; });
        contenido.append(h('div', { class: 'tarjeta' },
          h('label', { text: 'Tu postura final' }),
          area,
          h('div', { class: 'acciones' }, h('button', { class: 'boton-principal', onclick: cerrarEscena }, 'Defender postura'))
        ));
      } else {
        contenido.append(st.retroCierre
          ? bloqueRetro('Objeción a tu postura', st.retroCierre, SESION.etiquetas.cierre)
          : h('p', { class: 'nota', text: st.aviso || 'Sin objeción final.' }));
        contenido.append(h('div', { class: 'acciones' }, h('button', { class: 'boton-principal', onclick: reiniciar }, 'Repetir sesión')));
      }
    }
  }

  renderTodo();
}

function construirHTMLFuncional(datos) {
  const nombre = NOMBRE_MODO[datos.modo];
  const json = JSON.stringify(datos)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sesión ${escapar(nombre)} · Gimnasio de Pensamiento Crítico</title>
<script>window.MathJax = { tex: { inlineMath: [['\\\\(', '\\\\)']], displayMath: [['\\\\[', '\\\\]'], ['$$', '$$']] } };</script>
<script src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js" async></script>
<style>${CSS_SESION_EXPORTADA}</style>
</head>
<body>
<header class="encabezado-exp">
  <h1>Gimnasio de Pensamiento Crítico · ${escapar(nombre)}</h1>
  <p>Campo: ${escapar(datos.campo)} · Nivel: ${escapar(datos.nivel)} · ${escapar(datos.fecha)}</p>
</header>
<main id="app" class="contenedor"></main>
<footer class="pie-exp">Diseñado por Juan Guillermo Rivera Berrío con tecnología Claude Haiku 5.4, a partir de la propuesta de Edward Cheng-I Wu en GitHub</footer>
<script>(${reproductorSesion.toString()})(${json});</script>
</body>
</html>`;
}

async function descargarSesion() {
  if (!estado.sesion) return aviso('Aún no hay una sesión para descargar.', 'error');
  aviso('Preparando la descarga (incluye las imágenes)…');
  try {
    const datos = await prepararSesionExportable();
    const url = URL.createObjectURL(new Blob([construirHTMLFuncional(datos)], { type: 'text/html;charset=utf-8' }));
    const enlace = h('a', { href: url, download: `sesion-${estado.sesion.modo}-${new Date().toISOString().slice(0, 10)}.html` });
    document.body.append(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  } catch (error) {
    console.error(error);
    aviso('No se pudo generar el archivo de la sesión.', 'error');
  }
}

/* ===================== Pasaporte ===================== */

function estadistica(etiqueta, valor) {
  return h('div', { class: 'estadistica' }, h('strong', { text: String(valor) }), h('span', { text: etiqueta }));
}

function renderPasaporte() {
  const pasaporte = leerPasaporte();
  const intentos = pasaporte.intentos;
  const aciertos = intentos.filter(i => i.acierto).length;

  const porEstructura = {};
  for (const id of Object.keys(ESTRUCTURAS)) porEstructura[id] = { n: 0, ok: 0 };
  intentos.forEach(i => {
    const registro = porEstructura[i.estructura];
    if (registro) {
      registro.n++;
      if (i.acierto) registro.ok++;
    }
  });

  const fallosRecientes = intentos.filter(i => !i.acierto).slice(-5);
  const conteo = {};
  fallosRecientes.forEach(i => { conteo[i.estructura] = (conteo[i.estructura] || 0) + 1; });
  const [top] = Object.entries(conteo).sort((a, b) => b[1] - a[1]);

  let mensajePatron;
  if (intentos.length < 5) mensajePatron = 'Necesitas al menos 5 respuestas de drill para ver patrones.';
  else if (!top) mensajePatron = 'No hay fallos recientes. Buen trabajo.';
  else mensajePatron = `De tus últimos ${fallosRecientes.length} fallos, ${top[1]} ${top[1] === 1 ? 'corresponde' : 'corresponden'} a «${ESTRUCTURAS[top[0]]}».`;

  $('#pasaporte').replaceChildren(
    h('div', { class: 'tarjeta' },
      h('h2', { text: 'Resumen' }),
      h('div', { class: 'estadisticas' },
        estadistica('Respuestas de drill', intentos.length),
        estadistica('Aciertos', intentos.length ? `${Math.round((aciertos / intentos.length) * 100)}%` : '—'),
        estadistica('Sesiones completadas', pasaporte.sesiones.length)
      )
    ),
    h('div', { class: 'tarjeta' },
      h('h2', { text: 'Patrones' }),
      h('p', { text: mensajePatron })
    ),
    h('div', { class: 'tarjeta' },
      h('h2', { text: 'Estructuras' }),
      h('div', { class: 'tabla-wrap' },
        h('table', {},
          h('thead', {}, h('tr', {},
            h('th', { text: 'Estructura' }), h('th', { text: 'Intentos' }), h('th', { text: 'Aciertos' }), h('th', { text: '% acierto' })
          )),
          h('tbody', {}, Object.entries(porEstructura).map(([id, r]) => h('tr', {},
            h('td', { text: ESTRUCTURAS[id] }),
            h('td', { text: r.n }),
            h('td', { text: r.ok }),
            h('td', { text: r.n ? `${Math.round((r.ok / r.n) * 100)}%` : '—' })
          )))
        )
      )
    ),
    h('div', { class: 'tarjeta' },
      h('h2', { text: 'Últimas sesiones' }),
      pasaporte.sesiones.length
        ? h('ul', { class: 'lista-sesiones' }, pasaporte.sesiones.slice(-10).reverse().map(s =>
          h('li', { text: `${NOMBRE_MODO[s.modo]} · ${new Date(s.fecha).toLocaleString('es')} · ${s.resumen}` })))
        : h('p', { text: 'Aún no hay sesiones registradas.' })
    ),
    h('div', { class: 'acciones' },
      h('button', { class: 'boton-secundario', onclick: borrarPasaporte }, 'Borrar pasaporte')
    )
  );
}

function borrarPasaporte() {
  if (!confirm('¿Borrar todo el pasaporte de este navegador?')) return;
  localStorage.removeItem(PASAPORTE_KEY);
  renderPasaporte();
  aviso('Pasaporte borrado.', 'ok');
}

/* ===================== Arranque ===================== */

function init() {
  const guardado = localStorage.getItem('gimnasio_proveedor');
  const proveedorInicial = PROVEEDORES[guardado] ? guardado : 'free';
  $('#proveedor').value = proveedorInicial;
  cambiarProveedor(proveedorInicial);

  $('#proveedor').addEventListener('change', e => {
    const anterior = estado.proveedor;
    if (PROVEEDORES[anterior].requiereClave) escribirClave(anterior, claveActual());
    cambiarProveedor(e.target.value);
  });

  $('#clave').addEventListener('change', () => escribirClave(estado.proveedor, claveActual()));
  $('#btn-validar').addEventListener('click', validarClave);
  $('#btn-borrar').addEventListener('click', () => {
    escribirClave(estado.proveedor, '');
    $('#clave').value = '';
    aviso('API key eliminada de este navegador.', 'ok');
  });

  $$('.modo-card').forEach(b => b.addEventListener('click', () => seleccionarModo(b.dataset.modo)));
  $$('.nav-btn').forEach(b => b.addEventListener('click', () => mostrarVista(b.dataset.vista)));
  $('#btn-empezar').addEventListener('click', iniciarSesion);

  seleccionarModo(estado.modo);
  mostrarVista('inicio');
}

document.addEventListener('DOMContentLoaded', init);
