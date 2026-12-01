
// ===== BUSCADOR Y FILTRO INTELIGENTE =====

const buscador = document.getElementById("buscarDevolucion");
const filtro = document.getElementById("filtroEstado");

const filas = document.querySelectorAll(
    ".tabla-devoluciones tbody tr"
);

// Normalizar texto para ignorar tildes y mayúsculas
function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

// Función para buscar y filtrar préstamos
function filtrarDevoluciones() {

    const texto = normalizarTexto(buscador.value);
    const estadoSeleccionado = filtro.value;

    filas.forEach(function(fila) {

        const alumno = normalizarTexto(fila.cells[0].textContent);
        const libro = normalizarTexto(fila.cells[1].textContent);

        const estado = fila.querySelector(".estado")
            .classList.contains("atrasado")
            ? "atrasado"
            : "vigente";

        const coincideTexto =
            alumno.includes(texto) || libro.includes(texto);

        const coincideEstado =
            estadoSeleccionado === "todos" ||
            estadoSeleccionado === estado;

        fila.style.display =
            coincideTexto && coincideEstado ? "" : "none";

    });
}

// Detectar escritura y cambios de filtro
buscador.addEventListener("input", filtrarDevoluciones);
filtro.addEventListener("change", filtrarDevoluciones);

// ===== SISTEMA DE CONFIRMACIÓN DE DEVOLUCIONES =====

const modal = document.getElementById("modalDevolucion");
const nombreLibroModal = document.getElementById("nombreLibroModal");

const btnCancelar = document.getElementById("cancelarDevolucion");
const btnConfirmar = document.getElementById("confirmarDevolucion");

let filaSeleccionada = null;

// Abrir la ventana al presionar Devolver
document.querySelectorAll(".btn-devolver").forEach(function(boton) {

    boton.addEventListener("click", function() {

        filaSeleccionada = boton.closest("tr");

        const nombreLibro = filaSeleccionada.cells[1].textContent;

        nombreLibroModal.textContent = nombreLibro;

        modal.style.display = "flex";

    });

});

// Cerrar la ventana al cancelar
btnCancelar.addEventListener("click", function() {

    modal.style.display = "none";

    filaSeleccionada = null;

});

// ===== REGISTRAR DEVOLUCIÓN =====

const mensajeExito = document.getElementById("mensajeExito");

btnConfirmar.addEventListener("click", function() {

    if (filaSeleccionada === null) {
        return;
    }

    // Comprobar si el préstamo estaba atrasado
    const estabaAtrasado = filaSeleccionada
        .querySelector(".estado")
        .classList.contains("atrasado");

    // Obtener las estadísticas
    const estadisticas = document.querySelectorAll(".tarjeta h3");

    let activos = Number(estadisticas[0].textContent);
    let devueltos = Number(estadisticas[1].textContent);
    let atrasados = Number(estadisticas[2].textContent);

    // Actualizar los contadores
    estadisticas[0].textContent = activos - 1;
    estadisticas[1].textContent = devueltos + 1;

    if (estabaAtrasado) {
        estadisticas[2].textContent = atrasados - 1;
    }

    // Quitar el préstamo de la tabla
    filaSeleccionada.remove();

    // Cerrar la ventana de confirmación
    modal.style.display = "none";
    filaSeleccionada = null;

    // Mostrar mensaje de éxito
    mensajeExito.style.display = "flex";

    // Ocultar el mensaje después de 4 segundos
    setTimeout(function() {
        mensajeExito.style.display = "none";
    }, 4000);

});
