document.addEventListener('DOMContentLoaded', () => {
    const botonAgregar = document.getElementById('addBtn');
    const texto = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    async function fetchData(){
        const res = await fetch('https://66df3340de4426916ee3dd7e.mockapi.io/tareas');
        data = await res.json();
        return data;
    }
    function displayCapsula(capsula){
        taskList.innerHTML='';
        capsula.forEach(cap => {
            if (cap["status"]== "active"){
                taskList.innerHTML+=`<li class="task-item">
                <span class="task-text">${cap["text"]}</span>
                <div class="task-actions">
                    <button class="btn btn-done" task-id=${cap["id"]}>Done</button>
                    <button class="btn btn-delete" task-id=${cap["id"]}>Borrar</button>
                </div>
            </li>`
            }
        if(cap["status"]== "done"){
            taskList.innerHTML+=`<li class="task-item done">
                <span class="task-text">${cap["text"]}</span>
                <div class="task-actions">
                    <button class="btn btn-hold" task-id=${cap["id"]}>On Hold</button>
                    <button class="btn btn-delete" task-id=${cap["id"]}>Borrar</button>
                </div>
            </li>`
        }
        document.querySelectorAll(".btn-hold").forEach(button =>{
            button.addEventListener('click',cambiarDone);
        });
        document.querySelectorAll(".btn-done").forEach(button =>{
            button.addEventListener('click',cambiarOnHold);
        });
        document.querySelectorAll(".btn-delete").forEach(button =>{
            button.addEventListener('click',cambiarDelete);
        });
        })
        ;
        
    }
    async function cambiarOnHold(evento){
        alert("On Hold");
    }
    async function cambiarDone(evento){
        alert("Done");
    }
    async function cambiarDelete(evento){
        const id = evento.target.getAttribute('task-id');
        await fetch(`https://66df3340de4426916ee3dd7e.mockapi.io/tareas/${id}`,{
            method: 'DELETE'
        });
        const data = await fetchData();
        displayCapsula(data);
    }
    fetchData().then(data=>{
        displayCapsula(data);
    })
    
});

