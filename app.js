/// Llamar a los elementos del HTML y conectarlo con JS
const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");
/// Funciones a crear
function createTask(taskText){
    const li = document.createElement("li");
    li.textContent = taskText;

    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete");

    deleteBtn.addEventListener("click", ()=>{
        li.remove();
        saveTask();
    });
    li.appendChild(deleteBtn);
    list.appendChild(li);
}
/// Evento para agregar tarea
button.addEventListener("click",()=>{
    const taskText = input.value;

    if (taskText === "")return;

    createTask(taskText);
    saveTask();
    input.value = "";
});

/// Guardar tareas

function saveTask(){
    const tasks = [];

    document.querySelectorAll("li").forEach(li =>{
        tasks.push(li.textContent.replace("X", "").trim());
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


///Cargar las tareas al iniciar

function loadTask(){
    const task = JSON.parse(localStorage.getItem("tasks")) || [];
    task.forEach(task=> createTask(task));
}
loadTask();