import { TodoItem } from "./TodoItem.js";
import { Project } from "./Project.js";

const storageKey = "odin-todo-list"

const projectList = localStorage.getItem(storageKey) ? JSON.parse(localStorage.getItem(storageKey)) : {};

if (Object.keys(projectList).length === 0) {
    populateTestTodos(4, 10);
}

printProjectList();

function saveProjectList() {
    localStorage.setItem(storageKey, JSON.stringify(projectList));
}

function populateTestTodos(numProjects, numTodoItems) {
    for (let i = 1; i < (numProjects + 1); i++) {
        const tempProject = new Project(`Project ${i} Title`);
        projectList[tempProject.id] = tempProject;
        saveProjectList();
        for (let j = 1; j < (numTodoItems + 1); j++) {
            const tempItem = new TodoItem(`task ${j} title`, `task ${j} description`, `task ${j} dueDate`, `task ${j} priority`, `task ${j} notes`, `task ${j} checklist`);
            //todoList[tempItem.id] = tempItem;

            tempProject.addTodo(tempItem);
            saveProjectList();
        }
    }
}

function printProjectList() {
    console.log(projectList);
}