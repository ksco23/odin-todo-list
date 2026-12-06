export class Project {
    constructor(title) {
        this.title = title;
        this.todoList = {};
        this.id = crypto.randomUUID();
    }

    addTodo(item) {
        this.todoList[item.id] = item;
    }
}