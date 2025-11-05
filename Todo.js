
document.addEventListener("DOMContentLoaded",() => {
    const taskInput = document.getElementById('taskinput');
    const addTaskBtn = document.getElementById('addtaskbtn');
    const taskList = document.getElementById('tasklist');
    const emptyImage = document.querySelector('.emptyimg');
    const todoContainer = document.querySelector('.todo-container');
    const toggleEmptyState = () => {
        emptyImage.style.display = taskList.children.length === 0? 'block' : 'none';
        todoContainer.style.width= taskList.children.length > 0 ? '100%': '50%' ; 
  };

    const addTask = (event) => {
        event.preventDefault();
        const taskText = taskInput.value.trim(); 
        if (!taskText){
            return;
        }

        const li = document.createElement('li');
        li.innerHTML = `
         <input type="checkbox" class="checkbox">
        <span>${taskText}</span>
        <div class="taskbuttons">
        <button class="editbtn"><i class="fa-solid fa-pen"></i></button>
        <button class="dltbtn"><i class="fa-solid fa-trash"></i></button>
        </div>
        `;
        const checkbox = li.querySelector('.checkbox');
        const editBtn = li.querySelector('.editbtn');
        editBtn.addEventListener('click', () => {
            if(!checkbox.checked){
                taskInput.value = li.querySelector('span').textContent;
                li.remove();
                toggleEmptyState();
            }
        });


        li.querySelector('.dltbtn').addEventListener('click', () => {
            li.remove();
            toggleEmptyState();
        });
      
      
      
        // li.textContent = taskText;
        taskList.appendChild(li);
        taskInput.value = '';
        toggleEmptyState();
    };
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress',(e) => { 

    })
})