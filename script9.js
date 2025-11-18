const formulario = document.getElementById("formulario-tarea");
const input = document.getElementById("nueva-tarea");
const lista = document.getElementById("lista-tareas");
const alerta = document.getElementById("alerta");

// EVENTO AGREGAR TAREA
formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    const texto = input.value.trim();
    if (texto === "") return;

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
        ${texto}
        <button class="btn btn-danger btn-sm eliminar">X</button>
    `;

    lista.appendChild(li);

    mostrarAlerta();
    input.value = "";
});

// FUNCION MOSTRAR ALERTA
function mostrarAlerta() {
    alerta.classList.remove("d-none");

    setTimeout(() => {
        alerta.classList.add("d-none");
    }, 1500);
}

// ELIMINAR TAREAS (event delegation)
lista.addEventListener("click", function(e) {
    if (e.target.classList.contains("eliminar")) {
        e.target.parentElement.remove();
    }
});
