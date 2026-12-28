const campoTitulo = document.getElementById("titulo");
const campoAutor = document.getElementById("autor");

function escribir(selector, texto) {
  document.querySelectorAll(selector).forEach((elemento) => {
    elemento.textContent = texto;
    elemento.classList.toggle("largo", texto.length > 22);
  });
}

function actualizarPortada() {
  escribir("[data-titulo]", campoTitulo.value.trim() || "Tu libro");
  escribir("[data-autor]", campoAutor.value.trim() || "Tu nombre");
}

campoTitulo.addEventListener("input", actualizarPortada);
campoAutor.addEventListener("input", actualizarPortada);
actualizarPortada();
