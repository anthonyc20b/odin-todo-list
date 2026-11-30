// Import dependencies from projects.js and tasks.js to properly render each section and card. From storage.js to hold and call data saves.
import {myProjects, addNewProject, setActiveProject, activeProject, defaultProject, getActiveProject } from "./project.js"
import { createNewTask } from "./tasks.js"
// import { newProjectSave } from "./storage.js"

// Section handles all rendering for the projects information on the page.
// Renders the navigation buttons for the project section along the side of the page.
function renderProjectNav(){
    const projectSectionContainer = document.getElementById("project-section-container");
    projectSectionContainer.replaceChildren(); // Clear existing content

    //  Creates a button tab, updates the text name, id, then adds an event listener to each button
    for (let i = 0; i < myProjects.length; i++){
        const projectTab = document.createElement("button")
        projectTab.textContent = myProjects[i].name;
        projectTab.dataset.id = myProjects[i].id;

        // Adds an event listener to each button tab being created. Event listener checks to see once selected then renders that projects contents
        projectTab.addEventListener('click', (event) => {
            const projectID = event.target.dataset.id;
            const projectSelect = myProjects.find(project => project.id === projectID);
            renderMainContent(projectSelect);
            setActiveProject(projectSelect);
        });

        projectSectionContainer.appendChild(projectTab);
    }
};

// Renders the dynamic project selection list for tasks selection
// Checks if the only project is default inbox, then resets then updates the myProject's array with the most recent options. Iterates over each, and creates the option for the selection menu.
function updateProjectList(){
    if (myProjects.length >= 1){
        projectDropDown.replaceChildren();

        for(let i = 0; i < myProjects.length; i++){
            const newOption = document.createElement("option");
            newOption.value = myProjects[i].name;
            newOption.textContent = myProjects[i].name;
            projectDropDown.appendChild(newOption);
        }
    }
};


// Controls the buttons, dialog, and modal window for adding a project. All variables declared up top.
const addProjectBtn = document.getElementById("add-project-btn");
const addProjectModal = document.getElementById("add-project-modal");
const projectForm = document.getElementById("project-form");
const addProjectSubmit = document.getElementById("form-submit");
const cancelProjectForm = document.getElementById("form-cancel");

function btnModalOpen(event){
    addProjectModal.showModal();
}

function btnModalClose(event){
    addProjectModal.close();
    projectForm.reset();
}

// Event listeners for form controls; Open the form, cancel, and submit the new project.
addProjectBtn.addEventListener('click', btnModalOpen);
cancelProjectForm.addEventListener('click', btnModalClose);

addProjectSubmit.addEventListener('click', (event) => {
    event.preventDefault();
    const newProjectName = document.getElementById("project-name").value;

    // Calls function from import dependency using projects.js export.
    addNewProject(newProjectName); 

    // Saves the myProjects array to update with newest added project in localStorage. Will come back to this after refactor.
    // newProjectSave();

    // Close the window, re-render the sidebar navigation, and reset the form controls.
    btnModalClose();
    renderProjectNav();
});







// Section handles all rendering for the tasks information on the page
// Declared in global scope so both the newTaskCard event listener and addTaskSubmit listener have access.
let taskBeingEdited = false;
let currentTaskId = null;

// Renders the main content section to show all task cards.
function renderMainContent(project){
    const mainContentContainer = document.getElementById("main-content-container");
    mainContentContainer.replaceChildren();
    
    // Create the dynamic header section
    const headerSection = document.createElement("div")
    headerSection.id = "header-section-container";
    mainContentContainer.appendChild(headerSection);

    // Create the dynamic label to show the current selected project
    const projectNameHeader = document.createElement("p");
    projectNameHeader.textContent = project.name;
    headerSection.appendChild(projectNameHeader);

    // Add the delete button for each project, except the default inbox
    if (project.name != "Inbox"){
        const projectDeleteBtn = document.createElement("button")
        projectDeleteBtn.textContent = "Delete Project";
        projectDeleteBtn.classList.add("project-delete-btn");
        projectDeleteBtn.dataset.id = project.id;
        headerSection.appendChild(projectDeleteBtn);

        // Give the project delete button its functionality, reset other display modules, and the projects tasks
        projectDeleteBtn.addEventListener('click', (event) => {
            const projectId = event.target.dataset.id;
            const projectIndex = myProjects.findIndex(task => task.id === projectId);
            myProjects.splice(projectIndex, 1);

            // Reset the sidebar
            renderProjectNav();

            // Resets the active project state for the logic side
            const resetInbox = myProjects.find(project => project.name === "Inbox");
            setActiveProject(resetInbox);

            // Defaults display to inbox after a project is deleted
            const inboxDisplay = myProjects.find(project => project.name === "Inbox");
            renderMainContent(inboxDisplay);
        });
    }

    for (let i = 0; i < project.projectTasks.length; i++){
        const newTaskCard = document.createElement("div");
        newTaskCard.classList.add("new-task-card");
        mainContentContainer.appendChild(newTaskCard);
        
        if (project.projectTasks[i].completed === true){
            newTaskCard.classList.add("status-completed");
        };

        // Section for allowing the user to select a task card and pre-fill their task information to be edited.
        newTaskCard.dataset.id = project.projectTasks[i].id;
        newTaskCard.addEventListener('click', (event) => {

            // Update the projects list so all projects are correct in dynamic drop down.
            updateProjectList();
            
            // Updates the task edit status, sets the current task id, and finds that task to match in the task array.
            taskBeingEdited = true;
            currentTaskId = event.currentTarget.dataset.id;
            const foundTask = project.projectTasks.find(task => task.id === currentTaskId);

            // Open the modal form when a task card is clicked.
            addTaskForm.showModal();

            const preFillName = document.getElementById("task-name");
            preFillName.value = foundTask.title;

            const preFillDescription = document.getElementById("task-description");
            preFillDescription.value = foundTask.description;

            const preFillDueDate = document.getElementById("due-date");
            preFillDueDate.value = foundTask.dueDate;

            const preFillPriority = document.getElementById("priority");
            preFillPriority.value = foundTask.priority;

            const preFillProject = document.getElementById("project");
            preFillProject.value = foundTask.project;
            console.log(foundTask.project)
        });

        const newTaskCardCompleteBtn = document.createElement("button");
        newTaskCardCompleteBtn.textContent = "Complete";
        newTaskCardCompleteBtn.classList.add("new-task-card-complete-btn");
        newTaskCardCompleteBtn.dataset.id = project.projectTasks[i].id;
        newTaskCard.appendChild(newTaskCardCompleteBtn);

        newTaskCardCompleteBtn.addEventListener('click', (event) => {
            // Stops the event listener from bubbling up to the task card itself and firing its event listener.
            event.stopPropagation(); 

            const taskId = event.target.dataset.id;
            const selectedTask = project.projectTasks.find(task => task.id === taskId);

            selectedTask.completed = true;

            renderMainContent(activeProject);
        });

        const newTaskCardName = document.createElement("p");
        newTaskCardName.textContent = project.projectTasks[i].title;
        newTaskCardName.classList.add("new-task-card-name");
        newTaskCard.appendChild(newTaskCardName);

        const newTaskCardDueDate = document.createElement("p");
        newTaskCardDueDate.textContent = project.projectTasks[i].dueDate;
        newTaskCardDueDate.classList.add("new-task-card-due-date");
        newTaskCard.appendChild(newTaskCardDueDate);

        const newTaskCardPriority = document.createElement("p");
        newTaskCardPriority.textContent = project.projectTasks[i].priority;
        newTaskCardPriority.classList.add("new-task-card-priority");
        newTaskCard.appendChild(newTaskCardPriority);

        // Creates the delete button and adds the logic
        const newTaskCardDelete = document.createElement("button");
        newTaskCardDelete.textContent = "Delete";
        newTaskCardDelete.classList.add("new-task-card-delete-btn");

        // Stores the ID of the created task to its button and adds the button to the task card
        newTaskCardDelete.dataset.id = project.projectTasks[i].id
        newTaskCard.appendChild(newTaskCardDelete);

        // Give the remove button functionality
        newTaskCardDelete.addEventListener('click', (event) => {
            // Stops the event listener from bubbling up to the task card itself and firing its event listener.
            event.stopPropagation(); 
            
            const taskId = event.target.dataset.id;
            const taskIndex = project.projectTasks.findIndex(task => task.id === taskId);
            project.projectTasks.splice(taskIndex, 1);
            renderMainContent(activeProject);
        });
    };
};

// Controls the buttons, dialog, and modal window for adding a task.
const addTaskBtn = document.getElementById("add-task-btn");
const addTaskForm = document.getElementById("add-task-form");
const taskCancel = document.getElementById("task-form-cancel");
const taskModalForm = document.getElementById("new-task-form");
const addTaskSubmit = document.getElementById("task-form-submit");
const projectDropDown = document.getElementById("project");

function taskModalOpen(event){
    updateProjectList();
    addTaskForm.showModal();
};
addTaskBtn.addEventListener('click', taskModalOpen);

function taskModalClose(event){
    addTaskForm.close();
    taskModalForm.reset();
};
taskCancel.addEventListener('click', taskModalClose);

addTaskSubmit.addEventListener('click', (event) => {
    event.preventDefault();
    
    if (taskBeingEdited === true){
        const foundTask = getActiveProject().projectTasks.find(task => task.id === currentTaskId);

        foundTask.title = document.getElementById("task-name").value;
        foundTask.description = document.getElementById("task-description").value;
        foundTask.dueDate = document.getElementById("due-date").value;
        foundTask.priority = document.getElementById("priority").value;
        foundTask.project = document.getElementById("project").value;

        // Find the index of the current task, splice it to remove it, push it into the selected new project.
        const foundTaskIndex = getActiveProject().projectTasks.findIndex(task => task.id === currentTaskId);
        getActiveProject().projectTasks.splice(foundTaskIndex, 1);

        const newProjectSelection = myProjects.find(project => project.name === foundTask.project);
        newProjectSelection.projectTasks.push(foundTask);

    } else if (taskBeingEdited === false){

        const newTaskName = document.getElementById("task-name").value;
        const newTaskDescript = document.getElementById("task-description").value;
        const newTaskDueDate = document.getElementById("due-date").value;
        const newTaskPriority = document.getElementById("priority").value;

        const projectDropDownSelect = document.getElementById("project").value;

        const newTaskProject = myProjects.find(project => project.name === projectDropDownSelect);

        createNewTask(newTaskName, newTaskDescript, newTaskDueDate, newTaskPriority, newTaskProject);
    }
    
    // Close the window, re-render the sidebar navigation, and reset the form controls.
    addTaskForm.close();
    renderMainContent(activeProject);
    taskModalForm.reset();
    taskBeingEdited = false;
    currentTaskId = "";
});

export {renderProjectNav, renderMainContent};