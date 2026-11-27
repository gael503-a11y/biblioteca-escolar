// Lista de libros
let libros = JSON.parse(localStorage.getItem("libros")) || [];
console.log("JavaScript conectado correctamemte")

// Elementos del HTML
const formulario = document.getElementById("formularioLibro");
const listaLibros = document.getElementById("listaLibros");
const busqueda = document.getElementById("busqueda");

// Guardar libros
function guardarLibros() {
    localStorage.setItem("libros", JSON.stringify(libros));
}

// Mostrar libros
function mostrarLibros(datos = libros) {
    listaLibros.innerHTML = "";

    datos.forEach((libro) => {
        const fila = document.createElement("tr");

        [libro.codigo, libro.titulo, libro.autor, libro.estado]
            .forEach(valor => {
                const celda = document.createElement("td");
                celda.textContent = valor;
                fila.appendChild(celda);
            });

        const acciones = document.createElement("td");

        const botonModificar = document.createElement("button");
        botonModificar.textContent = "Modificar";
        botonModificar.onclick = () => modificarLibro(libro.codigo);

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.onclick = () => eliminarLibro(libro.codigo);

        acciones.append(botonModificar, botonEliminar);
        fila.appendChild(acciones);

        listaLibros.appendChild(fila);
    });
}

// Agregar libros
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const titulo = document.getElementById("titulo").value.trim();
    const autor = document.getElementById("autor").value.trim();
    const estado = document.getElementById("estado").value;

    if (libros.some(libro => libro.codigo === codigo)) {
        alert("Ese código ya existe.");
        return;
    }

    libros.push({ codigo, titulo, autor, estado });

    guardarLibros();
    mostrarLibros();
    formulario.reset();

    alert("Libro agregado correctamente.");
});

// Buscar libros
busqueda.addEventListener("input", function() {
    const texto = busqueda.value.toLowerCase();

    const resultados = libros.filter(libro =>
        libro.codigo.toLowerCase().includes(texto) ||
        libro.titulo.toLowerCase().includes(texto) ||
        libro.autor.toLowerCase().includes(texto)
    );

    mostrarLibros(resultados);
});

// Modificar libros
function modificarLibro(codigo) {
    const libro = libros.find(libro => libro.codigo === codigo);

    const titulo = prompt("Nuevo título:", libro.titulo);
    if (titulo === null) return;

    const autor = prompt("Nuevo autor:", libro.autor);
    if (autor === null) return;

    const estado = prompt(
        "Nuevo estado (Disponible o Prestado):",
        libro.estado
    );

    if (estado === null) return;

    if (!titulo.trim() || !autor.trim() ||
        !["Disponible", "Prestado"].includes(estado.trim())) {
        alert("Ingresá datos válidos.");
        return;
    }

    libro.titulo = titulo.trim();
    libro.autor = autor.trim();
    libro.estado = estado.trim();

    guardarLibros();
    mostrarLibros();

    alert("Libro modificado correctamente.");
}

// Eliminar libros
function eliminarLibro(codigo) {
    if (confirm("¿Estás seguro de eliminar este libro?")) {
        libros = libros.filter(libro => libro.codigo !== codigo);

        guardarLibros();
        mostrarLibros();

        alert("Libro eliminado correctamente.");
    }
}

// Mostrar al iniciar
mostrarLibros();