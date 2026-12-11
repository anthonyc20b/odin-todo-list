// Imported from projects.js to be able to add tasks to each project and to store the activeProject to add new tasks to
import { getActiveProject, myProjects } from "./project.js";

// Class constructor to create starting point for each new task
class NewTask {
    constructor(title, description = "", dueDate = "", priority = "none", project = "Inbox"){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.project = project;
        this.completed = false;
        this.id = crypto.randomUUID();
    }
}

// Used to execute the class constructor and create each task then append it to the inbox by default. Knows if a task is being edited based on ID presence
function saveTask(taskDetails, editingId){
    if (editingId === null){
        const taskProjectSelection = myProjects.find(project => project.name === taskDetails.project);
        const addedTask = new NewTask(taskDetails.title, taskDetails.description, taskDetails.dueDate, taskDetails.priority, taskProjectSelection);
        taskProjectSelection.projectTasks.push(addedTask);
        return;
    }
    const selectedTask = getActiveProject().projectTasks.find(t => t.id === editingId);

    selectedTask.title = taskDetails.title;
    selectedTask.description = taskDetails.description;
    selectedTask.dueDate = taskDetails.dueDate;
    selectedTask.priority = taskDetails.priority;

    // If there has been a new project selected during editing, updates the project and moves the task.
    if (selectedTask.project.name !== taskDetails.project){
        const oldProject = getActiveProject().projectTasks.find(t => t.id === editingId).project;

        const newProjectSelection = myProjects.find(project => project.name === taskDetails.project);

        if (oldProject !== newProjectSelection){
            const oldTasks = oldProject.projectTasks;
            const indexToRemove = oldTasks.findIndex(t => t.id === editingId);
            
            if (indexToRemove !== -1){
                oldTasks.splice(indexToRemove, 1);
            }
        };

        selectedTask.project = newProjectSelection;
        newProjectSelection.projectTasks.push(selectedTask);
    };
};

// Exported to display.js to handle new task add from new task button.
export {saveTask};