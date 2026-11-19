// Imported from projects.js to be able to add tasks to each project and to store the activeProject to add new tasks to
import { activeProject, myProjects } from "./project.js";

// Class constructor to create starting point for each new task
class NewTask {
    constructor(title, description = "", dueDate = new Date(), priority = "none", project = "Inbox"){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.project = project;
        this.completed = false;
        this.id = crypto.randomUUID();
    }
}

// Used to execute the class constructor and create each task then append it to the inbox by default
function createNewTask(newTaskName, newTaskDescript, newTaskDueDate, newTaskPriority, newTaskProject){
    const addedTask = new NewTask(newTaskName, newTaskDescript, newTaskDueDate, newTaskPriority, newTaskProject);
    newTaskProject.projectTasks.push(addedTask);
};

// Exported to display.js to handle new task add from new task button.
export {createNewTask};