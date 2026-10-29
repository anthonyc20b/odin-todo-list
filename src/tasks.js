class NewTask {
    constructor(title, description = "", dueDate = new Date(), priority = "none", project = "inbox"){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.project = project;
        this.completed = false;
        this.id = crypto.randomUUID();
    }
}

export {NewTask};