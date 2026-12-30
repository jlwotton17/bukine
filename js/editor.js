const opciones = [...document.querySelectorAll('.editor input[type="radio"]')];
const campoFoto = document.getElementById("foto");
const botonQuitar = document.getElementById("quitar");
const avisoFoto = document.getElementById("aviso-foto");

function cambiarPortada(cambio) {
  guardarTuLibro(cambio);
  marcarOpciones();
  mostrarPagina(0);
}

function marcarOpciones() {
  opciones.forEach((opcion) => {
    opcion.checked = opcion.value === tuLibro[opcion.name];
  });
  botonQuitar.hidden = !tuLibro.foto;
}

async function reducirFoto(archivo) {
  const original = new Image();
  original.src = URL.createObjectURL(archivo);
  await original.decode();

  const escala = Math.min(1, 700 / Math.max(original.width, original.height));
  const lienzo = document.createElement("canvas");
  lienzo.width = original.width * escala;
  lienzo.height = original.height * escala;
  const dibujo = lienzo.getContext("2d");
  dibujo.fillStyle = "white";
  dibujo.fillRect(0, 0, lienzo.width, lienzo.height);
  dibujo.drawImage(original, 0, 0, lienzo.width, lienzo.height);
  URL.revokeObjectURL(original.src);
  return lienzo;
}

["titulo", "autor"].forEach((dato) => {
  const campo = document.getElementById(dato);
  campo.value = tuLibro[dato];
  campo.addEventListener("input", () => guardarTuLibro({ [dato]: campo.value }));
});

opciones.forEach((opcion) => {
  opcion.addEventListener("change", () => cambiarPortada({ [opcion.name]: opcion.value }));
});

campoFoto.addEventListener("click", () => prepararFiltro().catch(() => {}));

campoFoto.addEventListener("change", async () => {
  const [archivo] = campoFoto.files;
  campoFoto.value = "";
  if (!archivo) return;

  avisoFoto.textContent = "Revisando tu imagen...";
  try {
    const foto = await reducirFoto(archivo);
    if (await imagenPermitida(foto)) {
      const marco = tuLibro.marco === "ninguno" ? "arco" : tuLibro.marco;
      cambiarPortada({ foto: foto.toDataURL("image/jpeg", 0.85), marco });
      avisoFoto.textContent = "";
    } else {
      avisoFoto.textContent = "Esa imagen no se puede usar en la portada. Prueba con otra.";
    }
  } catch {
    avisoFoto.textContent = "No pudimos revisar esa imagen. Prueba con otra en JPG o PNG.";
  }
});

botonQuitar.addEventListener("click", () => cambiarPortada({ foto: "" }));

marcarOpciones();
