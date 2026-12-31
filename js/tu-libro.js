const tuLibro = { titulo: "", autor: "", tela: "espigas", marco: "arco", foto: "" };

try {
  Object.assign(tuLibro, JSON.parse(sessionStorage.getItem("mi-libro")));
} catch {}

function escribir(selector, texto) {
  document.querySelectorAll(selector).forEach((elemento) => {
    elemento.textContent = texto;
    elemento.classList.toggle("largo", texto.length > 22);
  });
}

function mostrarTuLibro() {
  escribir("[data-titulo]", tuLibro.titulo.trim() || "Tu libro");
  escribir("[data-autor]", tuLibro.autor.trim() || "Tu nombre");

  document.querySelectorAll("[data-tu-libro]").forEach((elemento) => {
    elemento.dataset.tela = tuLibro.tela;
    elemento.dataset.marco = tuLibro.marco;
  });

  document.querySelectorAll("[data-imagen]").forEach((imagen) => {
    imagen.src = tuLibro.foto || "img/dibujos/persona.webp";
    imagen.parentElement.classList.toggle("foto", tuLibro.foto !== "");
  });
}

function guardarTuLibro(cambio) {
  Object.assign(tuLibro, cambio);
  mostrarTuLibro();
  try {
    sessionStorage.setItem("mi-libro", JSON.stringify(tuLibro));
  } catch {}
}

mostrarTuLibro();
