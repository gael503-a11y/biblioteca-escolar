const CLAVE_STORAGE = "biblioteca_escolar_alumnos_v1";
const $ = (id) => document.getElementById(id);

const btnMenuRayas = $("btnMenuRayas");
const menuLateral = $("menuLateralAlumnos");
const irRegistrar = $("irRegistrarAlumno");
const irBuscar = $("irBuscarAlumno");
const irRegistrados = $("irAlumnosRegistrados");

const bienvenida = $("bienvenidaAlumnos");
const panelPrincipal = $("panelContenidoPrincipal");
const secRegistrar = $("secRegistrarAlumno");
const secBuscarYTabla = $("secBuscarYTabla");
const bloqueBuscador = $("bloqueBuscador");
const bloqueTabla = $("bloqueTablaResultados");
const inputBuscador = $("buscador-alumno");
const tbodyLista = $("lista-alumnos");
const msgVacio = $("mensajeVacio");
const msgValidacion = $("mensajeValidacion");

let alumnos = JSON.parse(localStorage.getItem(CLAVE_STORAGE) || "[]");
if (!Array.isArray(alumnos)) alumnos = [];

const guardarStorage = () => localStorage.setItem(CLAVE_STORAGE, JSON.stringify(alumnos));

const escaparTexto = (valor) => String(valor ?? "").replace(/[&<>"']/g, (c) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
));

function alternarBloque(el, visible, displayVisible = "block") {
  if (!el) return;
  el.classList.toggle("seccion-oculta", !visible);
  el.style.display = visible ? displayVisible : "none";
}

function marcarBoton(activo) {
  [irRegistrar, irBuscar, irRegistrados].forEach((btn) => {
    if (btn) btn.classList.toggle("activo", btn === activo);
  });
}

function renderizarAlumnos(lista) {
  tbodyLista.innerHTML = "";
  msgVacio.style.display = lista.length ? "none" : "block";
  lista.forEach((alumno) => {
    const indiceReal = alumnos.indexOf(alumno);
    tbodyLista.insertAdjacentHTML("beforeend", `
      <tr>
        <td>${escaparTexto(alumno.dni)}</td>
        <td>${escaparTexto(alumno.nombre)}</td>
        <td>${escaparTexto(alumno.apellido)}</td>
        <td>${escaparTexto(alumno.curso)}</td>
        <td>
          <button type="button" class="btn-accion editar" data-idx="${indiceReal}">Editar</button>
          <button type="button" class="btn-accion eliminar" data-idx="${indiceReal}">Eliminar</button>
        </td>
      </tr>
    `);
  });
}

function mostrarVista(vista) {
  alternarBloque(bienvenida, false, "flex");
  alternarBloque(panelPrincipal, true, "block");
  alternarBloque(secRegistrar, vista === "registrar", "block");
  alternarBloque(secBuscarYTabla, vista !== "registrar", "block");
  alternarBloque(bloqueBuscador, vista === "buscar", "block");
  alternarBloque(bloqueTabla, vista === "buscar" || vista === "registrados", "block");

  if (vista === "registrar") {
    marcarBoton(irRegistrar);
    msgValidacion.style.display = "none";
  } else if (vista === "buscar") {
    marcarBoton(irBuscar);
    inputBuscador.value = "";
    renderizarAlumnos(alumnos);
    inputBuscador.focus();
  } else if (vista === "registrados") {
    marcarBoton(irRegistrados);
    renderizarAlumnos(alumnos);
  }
}

function limpiarFormulario() {
  $("form-alumno").reset();
  $("indice-edicion").value = "";
  msgValidacion.style.display = "none";
  $("btn-guardar").textContent = "Guardar alumno";
  $("btn-cancelar").style.display = "none";
}

btnMenuRayas.addEventListener("click", () => {
  menuLateral.classList.toggle("abierto");
});

irRegistrar.addEventListener("click", () => mostrarVista("registrar"));
irBuscar.addEventListener("click", () => mostrarVista("buscar"));
irRegistrados.addEventListener("click", () => mostrarVista("registrados"));

$("form-alumno").addEventListener("submit", (e) => {
  e.preventDefault();
  const datos = {
    dni: $("dni").value.trim(),
    nombre: $("nombre").value.trim(),
    apellido: $("apellido").value.trim(),
    curso: $("curso").value.trim()
  };

  if (!datos.dni || !datos.nombre || !datos.apellido || !datos.curso) {
    msgValidacion.style.display = "block";
    return;
  }

  const idx = $("indice-edicion").value;
  if (idx !== "" && alumnos[Number(idx)]) alumnos[Number(idx)] = datos;
  else alumnos.push(datos);

  guardarStorage();
  limpiarFormulario();
  mostrarVista("registrados");
});

$("btn-cancelar").addEventListener("click", limpiarFormulario);

inputBuscador.addEventListener("input", () => {
  const consulta = inputBuscador.value.trim().toLowerCase();
  const filtrados = alumnos.filter((a) =>
    [a.dni, a.nombre, a.apellido, a.curso].some((campo) => String(campo).toLowerCase().includes(consulta))
  );
  renderizarAlumnos(filtrados);
});

tbodyLista.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-accion");
  if (!btn) return;
  const idx = Number(btn.dataset.idx);
  const alumno = alumnos[idx];
  if (!alumno) return;

  if (btn.classList.contains("editar")) {
    $("indice-edicion").value = String(idx);
    $("dni").value = alumno.dni;
    $("nombre").value = alumno.nombre;
    $("apellido").value = alumno.apellido;
    $("curso").value = alumno.curso;
    $("btn-guardar").textContent = "Actualizar alumno";
    $("btn-cancelar").style.display = "inline-block";
    mostrarVista("registrar");
  } else if (btn.classList.contains("eliminar")) {
    alumnos.splice(idx, 1);
    guardarStorage();
    renderizarAlumnos(alumnos);
  }
});