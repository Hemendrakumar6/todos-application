let todoItemsContainer = document.getElementById("todoItemsContainer");
let addButton = document.getElementById("addButton");
let saveButton = document.getElementById("saveButton");

function onSaveItemInLocalStorage() {
    let todoList = localStorage.getItem("todoList");
    let parsedValue = JSON.parse(todoList);
    if (parsedValue === null) {
        return [];
    } else {
        return parsedValue;
    }
}

let todoList = onSaveItemInLocalStorage();

saveButton.onclick = function() {
    localStorage.setItem("todoList", JSON.stringify(todoList));
}

let todoCount = todoList.length;

function onStatusChangeTodo(checkboxId, labelId, todoId) {
    let checkboxIds = document.getElementById(checkboxId);
    let labelIds = document.getElementById(labelId);
    if (checkboxIds.checked === true) {
        labelIds.classList.add("checked");
    } else {
        labelIds.classList.remove("checked");
    }

    let findIndexs = todoList.findIndex(function(eachItem) {
        let eachTodoId = "todo" + eachItem.uniqueNo;
        if (eachTodoId === todoId) {
            return true;
        } else {
            return false;
        }
    });

    let todoIndex = todoList[findIndexs];
    if (todoIndex.isChecked === true) {
        todoIndex.isChecked = false;
    } else {
        todoIndex.isChecked = true;
    }
}

function onDeleteIconIn(todoId) {
    let todoIds = document.getElementById(todoId);
    todoItemsContainer.removeChild(todoIds);

    let deletedItem = todoList.findIndex(function(eachItem) {
        let eachTodoId = "todo" + eachItem.uniqueNo;
        if (todoId === eachTodoId) {
            return true;
        } else {
            return false;
        }
    });
    todoList.splice(deletedItem, 1);
}

function createAndAppendTodo(todo) {
    let todoId = "todo" + todo.uniqueNo;
    let checkboxId = "checkbox" + todo.uniqueNo;
    let labelId = "label" + todo.uniqueNo;

    let todoElement = document.createElement("li");
    todoElement.classList.add("todo-item-container", "d-flex", "flex-row");
    todoElement.id = todoId;
    todoItemsContainer.appendChild(todoElement);

    let inputElement = document.createElement("input");
    inputElement.type = "checkbox";
    inputElement.id = checkboxId;
    inputElement.checked = todo.isChecked;
    inputElement.classList.add("checkbox-input");

    inputElement.onclick = function() {
        onStatusChangeTodo(checkboxId, labelId, todoId);
    };

    todoElement.appendChild(inputElement);


    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", "d-flex", "flex-row");
    todoElement.appendChild(labelContainer);

    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkboxId);
    labelElement.textContent = todo.text;
    labelElement.id = labelId;
    if (todo.isChecked === true) {
        labelElement.classList.add("checked");
    }
    labelElement.classList.add("checkbox-label");
    labelContainer.appendChild(labelElement);

    let iconContainer = document.createElement("div");
    iconContainer.classList.add("delete-icon-container");
    labelContainer.appendChild(iconContainer);

    let iconElement = document.createElement("i");
    iconElement.classList.add("far", "fa-trash-alt", "delete-icon");

    iconElement.onclick = function() {
        onDeleteIconIn(todoId);
    };

    iconContainer.appendChild(iconElement);
}

for (let todo of todoList) {
    createAndAppendTodo(todo);
}

function onAddItemInList() {
    todoCount = todoCount + 1;
    let todoUserInput = document.getElementById("todoUserInput");
    let todoUserInputValue = todoUserInput.value;
    if (todoUserInputValue === "") {
        alert("Please Enter a valid Input");
        return;
    }

    let newTodo = {
        text: todoUserInputValue,
        uniqueNo: todoCount,
        isChecked: false
    };
    todoList.push(newTodo);
    createAndAppendTodo(newTodo);
    todoUserInput.value = "";
}

addButton.onclick = function() {
    onAddItemInList();
}