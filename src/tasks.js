import { myProjects } from "./project.js";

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

function createNewTask(newTaskName, newTaskDescript, newTaskDueDate, newTaskPriority){
    const addedTask = new NewTask(newTaskName, newTaskDescript, newTaskDueDate, newTaskPriority);
    const defaultProject = myProjects.find(project => project.name === "Inbox");
    defaultProject.projectTasks.push(addedTask);
};

// Exported to display.js to handle new task add from new task button.
export {createNewTask};