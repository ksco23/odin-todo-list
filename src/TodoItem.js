export class TodoItem {
    constructor(title, description, dueDate, priority, notes, checklist) {
        //At a minimum they should have a title, description, dueDate and priority. You might also want to include notes or even a checklist
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
        this.checklist = checklist;
        this.id = crypto.randomUUID();
    }
}