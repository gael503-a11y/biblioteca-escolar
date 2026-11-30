
// =====================================
// OBTENER LOS DATOS GUARDADOS
// =====================================

const libros = JSON.parse(localStorage.getItem("libros")) || [];

const alumnos = JSON.parse(
    localStorage.getItem("biblioteca_escolar_alumnos")
) || [];


// =====================================
// ELEMENTOS DEL HTML
// =====================================

const buscarLibro = document.getElementById("buscarLibro");
const buscarAlumno = document.getElementById("buscarAlumno");

const resultadosLibros = document.getElementById("resultadosLibros");
const resultadosAlumnos = document.getElementById("resultadosAlumnos");

const btnBuscarLibro = document.getElementById("btnBuscarLibro");
const btnBuscarAlumno = document.getElementById("btnBuscarAlumno");

const botonesFiltro = document.querySelectorAll(".filtro");

let filtroActual = "titulo";


// =====================================
// FUNCION PARA MOSTRAR LOS LIBROS
// =====================================

function mostrarLibros(texto = "") {

    resultadosLibros.innerHTML = "";

    const busqueda = texto.toLowerCase().trim();

    const encontrados = libros.filter(function(libro) {

        const titulo = String(libro.titulo || "").toLowerCase();
        const autor = String(libro.autor || "").toLowerCase();
        const codigo = String(libro.codigo || "").toLowerCase();

        if (filtroActual === "titulo") {
            return titulo.includes(busqueda);
        }

        if (filtroActual === "autor") {
            return autor.includes(busqueda);
        }

        if (filtroActual === "codigo") {
            return codigo.includes(busqueda);
        }

    });

    if (encontrados.length === 0) {

        resultadosLibros.innerHTML =
            '<p class="mensaje-vacio">No se encontraron libros.</p>';

        return;
    }

    encontrados.forEach(function(libro, indice) {

        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta";

        const portada = document.createElement("div");
        portada.className = "portada-libro";
        portada.textContent = "▣";

        const titulo = document.createElement("h3");
        titulo.textContent = libro.titulo;

        const autor = document.createElement("p");
        autor.textContent = libro.autor;

        const codigo = document.createElement("p");
        codigo.textContent = "Código: " + libro.codigo;

        const estado = document.createElement("span");
        estado.className = "estado";

        estado.textContent = libro.estado || "Sin estado";

        if (libro.estado === "Prestado") {
            estado.classList.add("prestado");
        }

        tarjeta.appendChild(portada);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(autor);
        tarjeta.appendChild(codigo);
        tarjeta.appendChild(estado);

        resultadosLibros.appendChild(tarjeta);

    });

}


// =====================================
// FUNCION PARA BUSCAR ALUMNOS
// =====================================

function mostrarAlumnos(texto = "") {

    resultadosAlumnos.innerHTML = "";

    const busqueda = texto.toLowerCase().trim();

    const encontrados = alumnos.filter(function(alumno) {

        const nombre = String(alumno.nombre || "").toLowerCase();
        const apellido = String(alumno.apellido || "").toLowerCase();
        const dni = String(alumno.dni || "").toLowerCase();

        return nombre.includes(busqueda) ||
               apellido.includes(busqueda) ||
               dni.includes(busqueda);

    });

    if (encontrados.length === 0) {

        resultadosAlumnos.innerHTML =
            '<p class="mensaje-vacio">No se encontraron alumnos.</p>';

        return;
    }

    encontrados.forEach(function(alumno) {

        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta";

        const portada = document.createElement("div");
        portada.className = "portada-libro";
        portada.textContent = "👤";

        const nombre = document.createElement("h3");
        nombre.textContent = alumno.nombre + " " + alumno.apellido;

        const dni = document.createElement("p");
        dni.textContent = "DNI: " + alumno.dni;

        const curso = document.createElement("p");
        curso.textContent = "Curso: " + alumno.curso;

        tarjeta.appendChild(portada);
        tarjeta.appendChild(nombre);
        tarjeta.appendChild(dni);
        tarjeta.appendChild(curso);

        resultadosAlumnos.appendChild(tarjeta);

    });

}


// =====================================
// BOTONES DE FILTRO DE LIBROS
// =====================================

botonesFiltro.forEach(function(boton) {

    boton.addEventListener("click", function() {

        botonesFiltro.forEach(function(otroBoton) {
            otroBoton.classList.remove("activo");
        });

        boton.classList.add("activo");

        filtroActual = boton.dataset.filtro;

        mostrarLibros(buscarLibro.value);

    });

});


// =====================================
// EVENTOS DE BUSQUEDA
// =====================================

buscarLibro.addEventListener("input", function() {
    mostrarLibros(buscarLibro.value);
});

btnBuscarLibro.addEventListener("click", function() {
    mostrarLibros(buscarLibro.value);
});

buscarAlumno.addEventListener("input", function() {
    mostrarAlumnos(buscarAlumno.value);
});

btnBuscarAlumno.addEventListener("click", function() {
    mostrarAlumnos(buscarAlumno.value);
});


// =====================================
// MOSTRAR LOS REGISTROS AL INICIAR
// =====================================

mostrarLibros();
mostrarAlumnos();
