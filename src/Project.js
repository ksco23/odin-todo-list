export class Project {
    constructor(title, todoList = {}, id = crypto.randomUUID()) {
        this.title = title;
        this.todoList = todoList;
        this.id = id;
        this.save();
    }

    addTodo(item) {
        this.todoList[item.id] = item;
        this.save();
    }

    save() {
        localStorage.setItem(this.id, JSON.stringify(this));
    }

    delete() {
        localStorage.removeItem(this.id);
    }
}