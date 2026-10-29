class NewTask {
    constructor(title, description = "", dueDate = new Date(), priority = "none"){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.completed = false;
        this.id = crypto.randomUUID();
    }
}

export {NewTask};