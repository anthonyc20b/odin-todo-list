// Import dependencies from projects.js and tasks.js to properly render each section and card. From storage.js to hold and call data saves.
import {myProjects, addNewProject, setActiveProject, activeProject, handleProjectDeletion, defaultInboxView } from "./project.js"
import { saveTask } from "./tasks.js"
import { saveProjects } from "./storage.js";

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
function updateProjectList(activeProject){
    if (myProjects.length >= 1){
        projectDropDown.replaceChildren();
        
        for(let i = 0; i < myProjects.length; i++){
            const newOption = document.createElement("option");
            newOption.value = myProjects[i].name;
            newOption.textContent = myProjects[i].name;
            projectDropDown.appendChild(newOption);
        }

        // Updates the project list element with the current selected project.
        document.getElementById("project").value = activeProject.name;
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

    // Saves the myProjects array to update with newest added project in localStorage
    saveProjects();

    // Close the window, re-render the sidebar navigation, and reset the form controls.
    btnModalClose();
    renderProjectNav();
});


// Section handles all rendering for the tasks information on the page
// Creates the dynamic project header with project name and delete button
function renderProjectHeader(project){
    const headerSection = document.getElementById("header-section-container")
    // Clear existing content
    headerSection.replaceChildren();

    // Create the dynamic label to show the current selected project
    const projectNameHeader = document.createElement("p");
    projectNameHeader.textContent = project.name;
    headerSection.appendChild(projectNameHeader);

    // If project is not inbox add a delete button
    if (project.name != "Inbox"){
        const projectDeleteBtn = document.createElement("button")
        headerSection.appendChild(projectDeleteBtn);
        
        projectDeleteBtn.textContent = "Delete Project";
        projectDeleteBtn.classList.add("project-delete-btn");
        projectDeleteBtn.dataset.id = project.id;
        
        // Calls the function to delete the project
        projectDeleteBtn.addEventListener('click', handleProjectDeletion);

        // Second event listener handles after project deletion reseting the project navigation tabs, main content back to inbox, 
        // and saving to localStorage
        projectDeleteBtn.addEventListener('click', (event) => {
            saveProjects();
            renderProjectNav();
            renderMainContent(defaultInboxView());
        });
    }
};

let editingId = null;

// Renders the task card section
function renderTaskCard(task, project){
    const newTaskCard = document.createElement("div");
    newTaskCard.classList.add("new-task-card");
    newTaskCard.dataset.id = task.id;

    // Clear existing content
    newTaskCard.replaceChildren();

    // Updates classList if task status is completed
    if (task.completed === true){
        newTaskCard.classList.add("status-completed");
    };

    // Finds the task that was selected
    const selectedTask = project.projectTasks.find(t => t.id === task.id);

    // Allows user to select and edit a task already created
    newTaskCard.addEventListener('click', (event) => {
        // Prevents triggering if the delete button was clicked inside of the card
        if (event.target.closest(".new-task-card-delete-btn")) return;

        // Sets the task ID being edited for the actual edit logic
        editingId = selectedTask.id;

        // Update the projects list so all projects are correct in dynamic drop down.
        updateProjectList(activeProject);

        // Opens the task creation modal
        addTaskModal.showModal();

        // Pre-populate form fields with tasks information
        document.getElementById("task-name").value = selectedTask.title;
        document.getElementById("task-description").value = selectedTask.description;
        document.getElementById("due-date").value = selectedTask.dueDate;
        document.getElementById("priority").value = selectedTask.priority;
        document.getElementById("project").value = activeProject.name;
    });

    // Complete button
    const taskCardCompleteBtn = document.createElement("button");
    taskCardCompleteBtn.textContent = "Complete";
    taskCardCompleteBtn.classList.add("new-task-card-complete-btn");
    newTaskCard.appendChild(taskCardCompleteBtn);
    taskCardCompleteBtn.dataset.id = task.id

    // Added logic for the complete button, updates the status to be true when selected
    taskCardCompleteBtn.addEventListener('click', (event) => {

        event.stopPropagation(); // Stops from bubbling up

        // Uses the found selected task and updates its complete status / Saves to localStorage
        selectedTask.completed = true;
        saveProjects();

        // Re-render after the state change
        renderMainContent(activeProject);
    });
    
    // Render display info in the collapsed view of the task in your selected project 
        const collapseDisplay = [
            {data: task.title, class: "new-task-card-name"},
            {data: task.dueDate, class: "new-task-card-due-date"},
            {data: task.priority, class: "new-task-card-priority"}
        ];

        for (let i = 0; i < collapseDisplay.length; i++){
            const newTaskElement = document.createElement("p");
            newTaskElement.textContent = collapseDisplay[i].data;
            newTaskElement.classList.add(collapseDisplay[i].class);
            newTaskCard.appendChild(newTaskElement);
        }

    // Creates the delete button and adds the logic
    const taskCardDelBtn = document.createElement("button");
    newTaskCard.appendChild(taskCardDelBtn);

    taskCardDelBtn.textContent = "Delete";
    taskCardDelBtn.classList.add("new-task-card-delete-btn");
    taskCardDelBtn.dataset.id = task.id; // Links created task and button

    // Delete button
    taskCardDelBtn.addEventListener('click', (event) => {
        // Stops the event listener from bubbling up to the task card itself and firing its event listener.
        event.stopPropagation(); 
        
        const taskIndex = project.projectTasks.findIndex(t => t.id === task.id);
        project.projectTasks.splice(taskIndex, 1);

        // Updates the localStorage save and re-renders the main task view
        saveProjects();
        renderMainContent(activeProject);
    });

    return newTaskCard;
};

// Controls the buttons, dialog, and modal window for adding a task.
const addTaskBtn = document.getElementById("add-task-btn");
const addTaskModal = document.getElementById("add-task-modal");
const taskForm = document.getElementById("task-form");
const addTaskSubmit = document.getElementById("task-form-submit");
const cancelTaskForm = document.getElementById("task-form-cancel");
const projectDropDown = document.getElementById("project");

function taskModalOpen(event){
    updateProjectList(activeProject);
    addTaskModal.showModal();
};

function taskModalClose(event){
    addTaskModal.close();
    taskForm.reset();
    editingId = null
};

addTaskBtn.addEventListener('click', taskModalOpen);
cancelTaskForm.addEventListener('click', taskModalClose);

// Listens for the escape key, prevent's the default behavior. Resets both modals
document.addEventListener('keydown', (event) => {
    if (event.key === "Escape"){
        event.preventDefault();

        // Run close and reset logic for the project add modal
        btnModalClose();
        // Run close and reset logic for the task add modal
        taskModalClose();
        // Reset the task id 
    }
});

addTaskSubmit.addEventListener('click', (event) => {
    event.preventDefault();

    const taskDetails = {
        title: document.getElementById("task-name").value,
        description: document.getElementById("task-description").value,
        dueDate: document.getElementById("due-date").value,
        priority: document.getElementById("priority").value,
        project: document.getElementById("project").value,
    }

    // Calls task.js function to create the task itself or edit an existing task
    saveTask(taskDetails, editingId);

    // Updates the localStorage save with most recent added task or edits made on existing task
    saveProjects();
    
    // Close the window, reset the form controls, and re-render the sidebar navigation.
    taskModalClose();
    renderMainContent(activeProject);
    editingId = null;
});

// Renders the main content section to show dynamic header, task cards, etc.
function renderMainContent(project){
    const mainContentContainer = document.getElementById("main-content-container");

    // Clear existing content
    mainContentContainer.replaceChildren();

    // Renders the dynamic project name header
    renderProjectHeader(project);

    // Renders the task cards for each project as selected
    const tasks = project.projectTasks;

    tasks.forEach(task => {
        const cardElement = renderTaskCard(task, project);
        mainContentContainer.appendChild(cardElement);
    });
};

export {renderProjectNav, renderMainContent};