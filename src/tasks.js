// Imported from projects.js to be able to add tasks to each project and to store the activeProject to add new tasks to
import { activeProject, getActiveProject, myProjects } from "./project.js";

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
        const addedTask = new NewTask(taskDetails.title, taskDetails.description, taskDetails.dueDate, taskDetails.priority, taskDetails.project);
        const taskProjectSelection = myProjects.find(project => project.name === taskDetails.project);
        taskProjectSelection.projectTasks.push(addedTask);
        return;
    }
    // First find the task card that was selected to be edited
    const selectedTask = getActiveProject().projectTasks.find(t => t.id === editingId);

    // Update the values after editing. Un-edited values stay the same, edited get updated
    selectedTask.title = taskDetails.title;
    selectedTask.description = taskDetails.description;
    selectedTask.dueDate = taskDetails.dueDate;
    selectedTask.priority = taskDetails.priority;

    // If there has been a new project selected during editing, updates the project and moves the task. Confirms the projects are not the same
    if (activeProject.name !== taskDetails.project){

        // Find the tasks, find the index to remove, and remove it
        const currentTasks = activeProject.projectTasks;
        const indexToRemove = currentTasks.findIndex(t => t.id === editingId);
        
        if (indexToRemove !== -1){
            currentTasks.splice(indexToRemove, 1);
        }

        // Finds the new project object, update the selected task with the new project name, and move the selected task into the new project 
        const newProjectSelection = myProjects.find(project => project.name === taskDetails.project);
        selectedTask.project = taskDetails.project
        newProjectSelection.projectTasks.push(selectedTask);
    };
};

// Exported to display.js to handle new task add from new task button.
export {saveTask};