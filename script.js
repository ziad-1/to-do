let newInput = document.querySelector('#newTask');
let taskList = document.querySelector('.task-list');

let toDo = [];
let addNewTask = ()=>{
   let new2 = newInput.value.trim(); 
    if (new2 !== "") { 
        toDo.push(new2); 
        newInput.value = '';
        taskList.innerHTML += `
            <div class="task">
                <label for="task">${new2}</label>
                <input type="checkbox" id="task">
            </div>
        `;
    }else{
        alert('the input field is empty ! please write somthing to add it to your ToDo list ')
    }
}