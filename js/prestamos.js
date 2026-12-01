
const CLAVE_LIBROS = "libros";
const CLAVE_ALUMNOS = "biblioteca_escolar_alumnos";
const CLAVE_PRESTAMOS = "biblioteca_escolar_prestamos";

// Elementos del HTML
const formulario = document.getElementById("formularioPrestamo");
const seleccionarAlumno = document.getElementById("alumno");
const seleccionarLibro = document.getElementById("libro");
const fechaInput = document.getElementById("fecha");
const listaPrestamos = document.getElementById("listaPrestamos");

// Cargar datos
function cargarDatos(clave) {
    return JSON.parse(localStorage.getItem(clave)) || [];
}

let prestamos = cargarDatos(CLAVE_PRESTAMOS);

// Guardar préstamos
function guardarPrestamos() {
    localStorage.setItem(
        CLAVE_PRESTAMOS,
        JSON.stringify(prestamos)
    );
}

// Cargar alumnos en el selector
function cargarAlumnos() {
    const alumnos = cargarDatos(CLAVE_ALUMNOS);

    seleccionarAlumno.innerHTML =
        '<option value="">Seleccionar alumno</option>';

    alumnos.forEach(alumno => {
        const opcion = document.createElement("option");

        opcion.value = alumno.dni;
        opcion.textContent =
            alumno.nombre + " " + alumno.apellido +
            " - DNI: " + alumno.dni;

        seleccionarAlumno.appendChild(opcion);
    });
}

// Cargar libros disponibles
function cargarLibros() {
    const libros = cargarDatos(CLAVE_LIBROS);

    seleccionarLibro.innerHTML =
        '<option value="">Seleccionar libro</option>';

    libros.forEach(libro => {
        if (libro.estado === "Disponible") {
            const opcion = document.createElement("option");

            opcion.value = libro.codigo;
            opcion.textContent =
                libro.titulo + " - " + libro.autor;

            seleccionarLibro.appendChild(opcion);
        }
    });
}

// Mostrar préstamos registrados
function mostrarPrestamos() {
    listaPrestamos.innerHTML = "";

    prestamos.forEach(prestamo => {
        const fila = document.createElement("tr");

        const datos = [
            prestamo.alumno,
            prestamo.dni,
            prestamo.libro,
            prestamo.codigo,
            prestamo.fecha,
            prestamo.estado
        ];

        datos.forEach(dato => {
            const celda = document.createElement("td");
            celda.textContent = dato;
            fila.appendChild(celda);
        });

        listaPrestamos.appendChild(fila);
    });
}

// Registrar préstamo
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const dni = seleccionarAlumno.value;
    const codigo = seleccionarLibro.value;
    const fecha = fechaInput.value;

    if (!dni || !codigo || !fecha) {
        alert("Completá todos los campos.");
        return;
    }

    // Obtener los datos actualizados
    const alumnos = cargarDatos(CLAVE_ALUMNOS);
    const libros = cargarDatos(CLAVE_LIBROS);

    const alumno = alumnos.find(a => a.dni === dni);

    const libro = libros.find(l => l.codigo === codigo);

    if (!alumno) {
        alert("El alumno seleccionado ya no existe.");
        cargarAlumnos();
        return;
    }

    if (!libro || libro.estado !== "Disponible") {
        alert("El libro ya no está disponible.");
        cargarLibros();
        return;
    }

    // Crear préstamo
    const nuevoPrestamo = {
        alumno: alumno.nombre + " " + alumno.apellido,
        dni: alumno.dni,
        libro: libro.titulo,
        codigo: libro.codigo,
        fecha: fecha,
        estado: "Activo"
    };

    // Guardar préstamo
    prestamos.push(nuevoPrestamo);
    guardarPrestamos();

    // Cambiar estado del libro
    libro.estado = "Prestado";

    localStorage.setItem(
        CLAVE_LIBROS,
        JSON.stringify(libros)
    );

    alert("Préstamo registrado correctamente.");

    // Actualizar pantalla
    formulario.reset();
    cargarAlumnos();
    cargarLibros();
    mostrarPrestamos();
});

// Cargar información al iniciar
cargarAlumnos();
cargarLibros();
mostrarPrestamos();
