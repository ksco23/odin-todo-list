import { TodoItem } from "./TodoItem.js";
import { Project } from "./Project.js";

const projectList = {};

populateTestTodos(4, 10);

printProjectList();

function populateTestTodos(numProjects, numTodoItems) {
    for (let i = 1; i < (numProjects + 1); i++) {
        const tempProject = new Project(`Project ${i} Title`);
        for (let j = 1; j < (numTodoItems + 1); j++) {
            const tempItem = new TodoItem(`task ${j} title`, `task ${j} description`, `task ${j} dueDate`, `task ${j} priority`, `task ${j} notes`, `task ${j} checklist`);
            //todoList[tempItem.id] = tempItem;

            tempProject.addTodo(tempItem);
        }
        projectList[tempProject.id] = tempProject;
    }
}

function printProjectList() {
    console.log(projectList);
}