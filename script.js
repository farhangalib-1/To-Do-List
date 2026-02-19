document.getElementById('AddBtn').addEventListener('click', function(){
    const task = document.getElementById('giventask')
    const newTask = document.createElement('div')
    const taskCount = document.getElementById('task-count')
    if(task.value === ''){
        alert('Please enter a task')
        return
    }
    const list = document.getElementById('task-lists')
    newTask.innerHTML = `
    <div class="task flex justify-between items-center">
                <li>${task.value}</li>
                <button id="rmvbtn" class="bg-[#ff5b45] cursor-pointer rounded-full px-3 py-3 font-semibold text-[12px] text-white">Remove</button>
    </div>
    `
    taskCount.textContent = Number(taskCount.textContent) + 1

    console.log(typeof taskCount.textContent);
    
    console.log(newTask);
    list.appendChild(newTask)
    task.value = ''  

    const taskBtn = newTask.querySelector('#rmvbtn')
    taskBtn.addEventListener('click', function(){
        list.removeChild(newTask)
        taskCount.textContent = Number(taskCount.textContent) - 1
    })

}
)  

