const CLAVE_ALUMNOS = "biblioteca_escolar_alumnos";

const formAlumno = document.getElementById("form-alumno");
const indiceEdicion = document.getElementById("indice-edicion");
const dniInput = document.getElementById("dni");
const nombreInput = document.getElementById("nombre");
const apellidoInput = document.getElementById("apellido");
const cursoInput = document.getElementById("curso");
const btnGuardar = document.getElementById("btn-guardar");
const btnCancelar = document.getElementById("btn-cancelar");
const buscadorInput = document.getElementById("buscador-alumno");
const listaAlumnos = document.getElementById("lista-alumnos");

let alumnos = cargarAlumnos();

function cargarAlumnos() {
  const datos = localStorage.getItem(CLAVE_ALUMNOS);
  return datos ? JSON.parse(datos) : [];
}

function guardarEnStorage() {
  localStorage.setItem(CLAVE_ALUMNOS, JSON.stringify(alumnos));
}

function limpiarFormulario() {
  formAlumno.reset();
  indiceEdicion.value = "";
  btnGuardar.textContent = "Guardar alumno";
  btnCancelar.style.display = "none";
}

function renderizarAlumnos(textoFiltro = "") {
  listaAlumnos.innerHTML = "";
  const filtro = textoFiltro.trim().toLowerCase();

  alumnos.forEach((alumno, indice) => {
    const coincide =
      alumno.dni.toLowerCase().includes(filtro) ||
      alumno.nombre.toLowerCase().includes(filtro) ||
      alumno.apellido.toLowerCase().includes(filtro) ||
      alumno.curso.toLowerCase().includes(filtro);

    if (!coincide) {
      return;
    }

    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${alumno.dni}</td>
      <td>${alumno.nombre}</td>
      <td>${alumno.apellido}</td>
      <td>${alumno.curso}</td>
      <td>
        <button type="button" onclick="prepararEdicion(${indice})">Modificar</button>
        <button type="button" onclick="eliminarAlumno(${indice})">Eliminar</button>
      </td>
    `;
    listaAlumnos.appendChild(fila);
  });
}

formAlumno.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nuevoAlumno = {
    dni: dniInput.value.trim(),
    nombre: nombreInput.value.trim(),
    apellido: apellidoInput.value.trim(),
    curso: cursoInput.value.trim()
  };

  if (indiceEdicion.value === "") {
    alumnos.push(nuevoAlumno);
  } else {
    const indice = Number(indiceEdicion.value);
    alumnos[indice] = nuevoAlumno;
  }

  guardarEnStorage();
  renderizarAlumnos(buscadorInput.value);
  limpiarFormulario();
});

function prepararEdicion(indice) {
  const alumno = alumnos[indice];
  indiceEdicion.value = indice;
  dniInput.value = alumno.dni;
  nombreInput.value = alumno.nombre;
  apellidoInput.value = alumno.apellido;
  cursoInput.value = alumno.curso;
  btnGuardar.textContent = "Guardar cambios";
  btnCancelar.style.display = "inline";
}

btnCancelar.addEventListener("click", limpiarFormulario);

function eliminarAlumno(indice) {
  alumnos.splice(indice, 1);
  guardarEnStorage();
  renderizarAlumnos(buscadorInput.value);

  if (Number(indiceEdicion.value) === indice) {
    limpiarFormulario();
  }
}

buscadorInput.addEventListener("input", function () {
  renderizarAlumnos(buscadorInput.value);
});

renderizarAlumnos();