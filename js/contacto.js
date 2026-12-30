const CORREO = "hola@bukine.com";
const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const obra = document.getElementById("obra");
const mensaje = document.getElementById("mensaje");
const caracteres = document.getElementById("caracteres");
const aviso = document.getElementById("aviso");

window.addEventListener("pageshow", () => {
  obra.value ||= tuLibro.titulo.trim();
  nombre.value ||= tuLibro.autor.trim();
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const titulo = obra.value.trim();
  const asunto = titulo ? `Sobre mi libro: ${titulo}` : "Sobre mi libro";
  const avance = caracteres.value.trim();
  const cuerpo = [
    mensaje.value.trim(),
    avance && `Caracteres con espacios del texto ya escrito: ${avance}`,
    nombre.value.trim(),
  ].filter(Boolean).join("\n\n");
  location.href = `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  aviso.textContent = `Tu app de correo se abre con el mensaje listo para enviar. Si no se abre, escríbenos a ${CORREO}.`;
});
