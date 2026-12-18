const CLAVE = "panel-de-tareas";
let tareas = JSON.parse(localStorage.getItem(CLAVE)) || [];

const form = document.getElementById("form-tarea");
const inputTexto = document.getElementById("texto");
const selectPrioridad = document.getElementById("prioridad");

function guardar() {
  localStorage.setItem(CLAVE, JSON.stringify(tareas));
}

function pintar() {
  ["alta", "media", "baja"].forEach((nivel) => {
    const lista = document.getElementById("lista-" + nivel);
    lista.innerHTML = "";

    tareas
      .filter((t) => t.prioridad === nivel)
      .forEach((t) => {
        const li = document.createElement("li");
        if (t.hecha) li.classList.add("hecha");

        const check = document.createElement("input");
        check.type = "checkbox";
        check.checked = t.hecha;
        check.addEventListener("change", () => {
          t.hecha = check.checked;
          guardar();
          pintar();
        });

        const texto = document.createElement("span");
        texto.textContent = t.texto;

        const borrar = document.createElement("button");
        borrar.className = "borrar";
        borrar.textContent = "✕";
        borrar.title = "Eliminar";
        borrar.addEventListener("click", () => {
          tareas = tareas.filter((x) => x.id !== t.id);
          guardar();
          pintar();
        });

        li.append(check, texto, borrar);
        lista.appendChild(li);
      });
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = inputTexto.value.trim();
  if (!texto) return;

  tareas.push({
    id: Date.now(),
    texto: texto,
    prioridad: selectPrioridad.value,
    hecha: false,
  });

  guardar();
  pintar();
  form.reset();
  selectPrioridad.value = "media";
});

pintar();
