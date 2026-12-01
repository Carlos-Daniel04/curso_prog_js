// La lista de tareas: un arreglo de objetos.
const tareas = [
  // { titulo: "Comprar café", prioridad: "alta", estado: "pendiente" },
  // { titulo: "Leer", prioridad: "media", estado: "completada" },
];

// ¿Es válido el título? (entre 3 y 80 caracteres)
function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

// Crear una tarea solo si el título es válido. Devuelve true o false.
function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido");
    return false;
  }
  tareas.push({ titulo: titulo, prioridad: prioridad, estado: "pendiente" });
  return true;
}

// Contar las pendientes.
function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

// Listar todas en la consola.
function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}

const lista = document.querySelector(".lista-tareas");

function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
  }

  for (let i = 0; i < tareas.length; i++) {
    const tarea = tareas[i];
    const li = document.createElement("li");
    li.textContent = `${tarea.titulo} `; //(${tarea.prioridad}) 
    li.classList.add("tarea");
    if (tarea.estado === "completada") {
      li.classList.add("hecha");
    }
    lista.append(li);

    const span = document.createElement("span");
    span.textContent = tarea.prioridad;
    span.classList.add("badge-prioridad");
    li.append(span);
  
    li.dataset.indice = i;

    const completar = document.createElement("button");
    completar.textContent = "Completar";
    completar.classList.add("completar");

    const borrar = document.createElement("button");
    borrar.textContent = "Borrar";
    borrar.classList.add("borrar");

    li.append(completar, borrar);
    lista.append(li);
  }
  // for (const tarea of tareas) {
  //   const li = document.createElement("li");
  //   li.textContent = `${tarea.titulo} | (${tarea.estado})`;
  //   li.classList.add("tarea");
  //   if (tarea.estado === "completada") {
  //     li.classList.add("hecha");
  //   }
  //   lista.append(li);

  //   const span = document.createElement("span");
  //   span.textContent = tarea.prioridad;
  //   span.classList.add("badge-prioridad");
  //   li.append(span);
  // }
}

lista.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const indice = Number(li.dataset.indice);

  if (e.target.classList.contains("completar")) {
    tareas[indice].estado = "completada";
    renderTareas();
  }

  if (e.target.classList.contains("borrar")) {
    tareas.splice(indice, 1);   // quita una tarea del arreglo
    renderTareas();
  }
});

renderTareas();


const formulario = document.querySelector(".formulario");
const CampoTitulo = document.querySelector("#titulo");
const Campoprioridad = document.querySelector(".prioridad");
const CampoDescripcion = document.querySelector("#descripcion");
const aviso = document.querySelector(".aviso");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  aviso.textContent = "";

  const titulo = CampoTitulo.value.trim();
  if (!esTituloValido(titulo)) {
    aviso.textContent = "El título debe tener entre 3 y 80 caracteres.";
    return;
  }

  tareas.push({
    titulo: titulo,
    prioridad: Campoprioridad.value,
    estado: "pendiente",
  });
  renderTareas();
  CampoTitulo.value = "";
  // Campoprioridad.value = "";
  CampoDescripcion.value = "";
});

 // pueva===================================================
//  esto es un comentario de prueba, donde le estaba agragando datos a la lista de tareas y prioridad.

// const titulo = document.querySelector("h1");
// titulo.textContent = "Mis tareas de hoy";

// const primera = document.querySelector(".tareas li");
// primera.classList.toggle("hecha");

// const li = document.createElement("li");
// li.textContent = "Preparar informe";
// li.classList.add("tarea");

// const lista = document.querySelector(".lista-tareas");
// lista.append(li);

// const span = document.createElement("span");
// span.textContent = "alta";
// span.classList.add("badge-prioridad");
// li.append(span);

// const prioridad = document.querySelectorAll(".badge-prioridad");
// prioridad.append(span);

// =================================================

// Se escribe una función, llamémosla renderTareas, que convierte el arreglo en elementos de la página. 
// Recorre los datos con for...of, crea un li por cada tarea y lo añade a la lista:

// const lista = document.querySelector("#lista-tareas");

// function renderTareas() {
//   lista.innerHTML = "";               // 1. vaciar lo que haya
//   for (const tarea of tareas) {        // 2. recorrer los datos
//     const li = document.createElement("li");
//     li.textContent = tarea.titulo;     // 3. construir el elemento
//     lista.append(li);                  // 4. añadirlo a la página
//   }
// }

// ====================================================
//  si no hay tareas, la lista no debería quedar en blanco sin más. Se comprueba y se muestra un aviso:

// if (tareas.length === 0) {
//   lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
  // return;
  //