console.log("Projects: TODO")

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    const task = taskInput.value;

    if (task.trim() === "") return;

    const li = document.createElement("li");

    li.innerText = task;

    const completeBtn = document.createElement("button");
    completeBtn.innerText = "✅";
    completeBtn.style.marginLeft = "5px";
    completeBtn.onclick = function() {
        li.classList.toggle("completed")
    }
    li.appendChild(completeBtn);

    const editBtn = document.createElement("button");
    editBtn.innerText = "📝"
    editBtn.style.marginLeft = "5px";
    editBtn.onclick = function () {
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.placeholder = "Edit...";
        editInput.value = li.firstChild.textContent;

        li.replaceWith(editInput);


        const changeBtn = document.createElement("button");
        changeBtn.innerText = "✅";
        changeBtn.style.marginLeft = "5px";
        editInput.after(changeBtn);
        changeBtn.onclick = function () {
            li.innerText = editInput.value;

            li.appendChild(completeBtn);
            li.appendChild(editBtn);
            li.appendChild(deleteBtn);

            editInput.replaceWith(li);
            changeBtn.remove()
        };

    };
    li.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "❌";
    deleteBtn.style.marginLeft = "5px";
    deleteBtn.onclick = function () {
        li.remove();
    }
    li.appendChild(deleteBtn);
    
    


    taskList.appendChild(li);

    taskInput.value = ""
}

function filterTasks() {
    const inputElem = document.getElementById("searchInput");
    const listElems = document.querySelectorAll("ul#taskList li");
    const input = inputElem.value;

    listElems.forEach(item => {
        item.style.display = item.innerText.toLowerCase().includes(input.toLowerCase()) ? "block" : "none";
    });
}