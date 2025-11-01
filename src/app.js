const inputOculto = document.getElementById("imagenes-subir-0");
const labelImagenes = document.getElementById("label-imagenes");
const contenedorImagenes = document.querySelector(".images-multiple-container");

const copiaInput = inputOculto.cloneNode(true);
const copiaLabel = labelImagenes.cloneNode(true);

let indice = 0;

inputOculto.addEventListener("change", function (e) {
  const archivos = e.target.files;
  const lector = new FileReader();
  inputOculto.disabled = true;
  lector.onload = function (event) {
    const imagen = document.createElement("img");
    imagen.className = "imagen-preview";
    imagen.src = event.target.result;
    labelImagenes.className = "input-imagen-show";
    labelImagenes.innerText = "";
    labelImagenes.appendChild(imagen);
  };

  lector.readAsDataURL(archivos[0]);

  agregarNuevoInput();
});

function agregarNuevoInput() {
  const nuevoInput = copiaInput.cloneNode(true);
  nuevoInput.id = `imagenes-subir-${++indice}`;
  nuevoInput.value = "";
  const nuevoLabel = copiaLabel.cloneNode(true);
  nuevoLabel.htmlFor = `imagenes-subir-${indice}`;

  contenedorImagenes.appendChild(nuevoInput);
  contenedorImagenes.appendChild(nuevoLabel);

  nuevoInput.addEventListener("change", (e) => mostrarImagenes(e, nuevoLabel));
}

function mostrarImagenes(e, nuevoLabel) {
  const archivos = e.target.files;
  const lector = new FileReader();

  lector.onload = function (event, nuevoInput = e.target) {
    const imagen = document.createElement("img");
    imagen.className = "imagen-preview";
    imagen.src = event.target.result;
    nuevoLabel.className = "input-imagen-show";
    nuevoLabel.innerText = "";
    nuevoLabel.appendChild(imagen);
    nuevoInput.disabled = true;
  };

  lector.readAsDataURL(archivos[0]);
  agregarNuevoInput();
}
