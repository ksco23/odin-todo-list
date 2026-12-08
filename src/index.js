import { TodoItem } from "./TodoItem.js";
import { Project } from "./Project.js";

const projects = {};

init();

function init() {
    //Check localStoarge for any already saved projects
    if (Object.keys(localStorage).length) {
        console.log('Found existing project');
        Object.entries(localStorage).forEach(([key, value]) => {
            //projects[key] = JSON.parse(value);
            const parsedValue = JSON.parse(value);
            const tempProject = new Project(parsedValue.title, parsedValue.todoList, parsedValue.id);
            projects[parsedValue.id] = tempProject;
        });
    } else {
        //No existing project, create a default project
        console.log('Creating Default Project');
        const defaultProject = new Project('My Default Project');
    }
    console.log(projects);
}

// export function createProject(title) {
//     const tempProject = new Project(title);
//     projects[tempProject.id] = tempProject;
// }


// const storageKey = "odin-todo-list";

// const projectList = localStorage.getItem(storageKey) ? JSON.parse(localStorage.getItem(storageKey)) : {};

// if (Object.keys(projectList).length === 0) {
//     populateTestTodos(4, 10);
// }

//printProjectList();

// function saveProjectList() {
//     localStorage.setItem(storageKey, JSON.stringify(projectList));
// }

// function populateTestTodos(numProjects, numTodoItems) {
//     for (let i = 1; i < (numProjects + 1); i++) {
//         const tempProject = new Project(`Project ${i} Title`);
//         projectList[tempProject.id] = tempProject;
//         //saveProjectList();
//         for (let j = 1; j < (numTodoItems + 1); j++) {
//             const tempItem = new TodoItem(`task ${j} title`, `task ${j} description`, `task ${j} dueDate`, `task ${j} priority`, `task ${j} notes`, `task ${j} checklist`);
//             //todoList[tempItem.id] = tempItem;

//             tempProject.addTodo(tempItem);
//             //saveProjectList();
//             //tempProject.save();
//         }
//     }
// }

// function printProjectList() {
//     console.log(projectList);
// }