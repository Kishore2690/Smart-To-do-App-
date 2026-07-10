const taskInput = document.getElementById("taskInput")
const importantBtn = document.getElementById("importantBtn")
const addBtn = document.getElementById("addBtn")
const themeBtn = document.getElementById("themeBtn")
const clearAllBtn = document.getElementById("clearAllBtn")
const tasklist = document.getElementById("taskList")
const taskCount = document.getElementById("taskCount")
const completedCount = document.getElementById("completedCount")
const theme=document.getElementById("light-theme")
const body=document.body


taskInput.setAttribute("maxLength", "20")

function updateCount() {

    const totalTask = tasklist.children.length
    taskCount.textContent = `Total Tasks:${totalTask}`

    const completedTasks=document.querySelectorAll(".completed").length
    completedCount.textContent=`Completed Tasks:${completedTasks}`

}

function createTask(taskText, isImportant = false) {

    const li = document.createElement("li")
    li.innerHTML =
        `<span class="taskTextSpan">${taskText}</span>
     <div class="action-buttons">
     <button class="completeBtn">Completed</button>
     <button class="editBtn">Edit</button>
     <button class="dltBtn">Delete</button>
     </div>
    `
    const completeBtn = li.querySelector(".completeBtn")
    const editBtn = li.querySelector(".editBtn")
    const dltBtn = li.querySelector(".dltBtn")
    const taskTextSpan = li.querySelector(".taskTextSpan")

if(isImportant){
    li.style.borderLeft="10px solid red"
}

    completeBtn.addEventListener("click",
        function () {
            li.classList.toggle("completed")
            updateCount()
        })

    editBtn.addEventListener("click",
        function () {
            const newText = prompt("Edit Your Task", taskTextSpan.textContent)
            if (newText !== null && newText.trim() !=="") {
                taskTextSpan.textContent = newText.trim()
            }
        })

    dltBtn.addEventListener("click",
        function () {
            const confirmDlt=confirm("Are You Sure? You Want to Delete This Task")
            if(confirmDlt){
                li.remove()
                updateCount()

            }
        })

    return (li)
}

addBtn.addEventListener("click",
    function () {
        const taskText = taskInput.value.trim()
        if (taskText === "") {
            alert("Please Enter a Task")
            return;
        }
        const newTask = createTask(taskText)
        tasklist.append(newTask)
        taskInput.value = ""
        updateCount()

    })
importantBtn.addEventListener("click",
    function () {
        const taskText = taskInput.value.trim()

        if (taskText === "") {
            alert("Please Enter a Task")
            return;
        }
        const newTask = createTask(taskText, isImportant = true)
        tasklist.prepend(newTask)
        taskInput.value = ""
        updateCount()
    })

clearAllBtn.addEventListener("click",function(){
    var totalTask=tasklist.children.length

    if(totalTask===0){
        alert("Nothing to Clear in the List")
        return
    }
    const confirmClr= confirm("Are you Sure to Delete All items In The List")
    if(confirmClr){
        tasklist.innerHTML=""
        updateCount()
        alert("all Tasks Are Cleared") 
    }
})
     themeBtn.addEventListener("click",function(){
            body.classList.toggle("dark-theme")
        })
