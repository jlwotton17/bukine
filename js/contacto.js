const CORREO = "hola@bukine.com";
const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const obra = document.getElementById("obra");
const mensaje = document.getElementById("mensaje");
const aviso = document.getElementById("aviso");

campoTitulo.addEventListener("change", () => {
  obra.value = campoTitulo.value.trim();
});

campoAutor.addEventListener("change", () => {
  nombre.value = campoAutor.value.trim();
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const titulo = obra.value.trim();
  const asunto = titulo ? `Sobre mi libro: ${titulo}` : "Sobre mi libro";
  const cuerpo = `${mensaje.value.trim()}\n\n${nombre.value.trim()}`;
  location.href = `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  aviso.textContent = `Tu app de correo se abre con el mensaje listo para enviar. Si no se abre, escríbenos a ${CORREO}.`;
});
