// Lista de libros
let libros = JSON.parse(localStorage.getItem("libros")) || [];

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

        // Código
        const codigo = document.createElement("td");
        codigo.textContent = libro.codigo;
        fila.appendChild(codigo);

        // Título y autor
        const tituloAutor = document.createElement("td");

        const titulo = document.createElement("strong");
        titulo.textContent = libro.titulo;

        const autor = document.createElement("small");
        autor.textContent = libro.autor;

        tituloAutor.append(titulo, document.createElement("br"), autor);
        fila.appendChild(tituloAutor);

        // Estado
        const estado = document.createElement("td");
        const etiqueta = document.createElement("span");

        etiqueta.textContent = libro.estado;
        etiqueta.classList.add("estado");

        if (libro.estado === "Disponible") {
            etiqueta.classList.add("disponible");
        } else {
            etiqueta.classList.add("prestado");
        }

        estado.appendChild(etiqueta);
        fila.appendChild(estado);

        // Acciones
        const acciones = document.createElement("td");

        const botonModificar = document.createElement("button");
        botonModificar.textContent = "Editar";
        botonModificar.classList.add("btn-modificar");
        botonModificar.onclick = () => modificarLibro(libro.codigo);

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.classList.add("btn-eliminar");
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
    const anio = document.getElementById("anio").value;
    const titulo = document.getElementById("titulo").value.trim();
    const autor = document.getElementById("autor").value.trim();
    const editorial = document.getElementById("editorial").value.trim();
    const genero = document.getElementById("genero").value.trim();

    if (libros.some(libro => libro.codigo === codigo)) {
        alert("Ese código ya existe.");
        return;
    }

    libros.push({
        codigo,
        anio,
        titulo,
        autor,
        editorial,
        genero,
        estado: "Disponible"
    });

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