const ARCHIVOS_FILTRO = ["model.min.js", "group1-shard1of1.min.js", "nsfwjs.min.js"];
const CLASES_NO_PERMITIDAS = ["Porn", "Hentai", "Sexy"];
const LIMITE = 0.6;
let filtro;

function cargarArchivo(nombre) {
  return new Promise((listo, error) => {
    const script = document.createElement("script");
    script.src = `js/filtro/${nombre}`;
    script.onload = listo;
    script.onerror = error;
    document.head.append(script);
  });
}

async function cargarFiltro() {
  for (const nombre of ARCHIVOS_FILTRO) await cargarArchivo(nombre);
  return nsfwjs.load("MobileNetV2");
}

function prepararFiltro() {
  filtro ??= cargarFiltro().catch((error) => {
    filtro = undefined;
    throw error;
  });
  return filtro;
}

async function imagenPermitida(imagen) {
  const modelo = await prepararFiltro();
  const resultados = await modelo.classify(imagen);
  const riesgo = resultados
    .filter((resultado) => CLASES_NO_PERMITIDAS.includes(resultado.className))
    .reduce((suma, resultado) => suma + resultado.probability, 0);
  return riesgo < LIMITE;
}
