const libro = document.getElementById("libro");
const hojas = [...libro.querySelectorAll(".hoja")];
const etapas = [...libro.querySelectorAll(".etapa")];
const base = libro.querySelector(".base");
const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");
const etapaNombre = document.getElementById("etapa-nombre");
const etapaTexto = document.getElementById("etapa-texto");

let pagina = 0;
let inicioToque = 0;

function mostrarPagina(nueva) {
  pagina = Math.max(0, Math.min(nueva, hojas.length));
  libro.dataset.pagina = pagina;

  hojas.forEach((hoja, i) => {
    hoja.classList.toggle("pasada", i < pagina);
    hoja.querySelector(".frente").inert = i !== pagina;
    hoja.querySelector(".reverso").inert = i !== pagina - 1;
  });
  base.inert = pagina !== hojas.length;

  const etapa = etapas[pagina - 1];
  etapaNombre.textContent = etapa ? etapa.querySelector("h2").textContent : "Abre el libro";
  etapaTexto.textContent = etapa ? etapa.querySelector("p").textContent : "";

  botonAnterior.disabled = pagina === 0;
  botonSiguiente.disabled = pagina === hojas.length;
}

botonAnterior.addEventListener("click", () => mostrarPagina(pagina - 1));
botonSiguiente.addEventListener("click", () => mostrarPagina(pagina + 1));

libro.addEventListener("click", (evento) => {
  if (evento.target.closest("a")) return;
  const { left, width } = libro.getBoundingClientRect();
  const ladoIzquierdo = evento.clientX < left + width / 2;
  mostrarPagina(pagina + (ladoIzquierdo ? -1 : 1));
});

libro.addEventListener("touchstart", (evento) => {
  inicioToque = evento.changedTouches[0].clientX;
}, { passive: true });

libro.addEventListener("touchend", (evento) => {
  const avance = evento.changedTouches[0].clientX - inicioToque;
  if (Math.abs(avance) > 40) mostrarPagina(pagina + (avance < 0 ? 1 : -1));
});

mostrarPagina(0);
