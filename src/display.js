import {myProjects, addNewProject} from "./project.js"

// Renders the project navigation section in the sidebar UI.
function renderProjectSection(){
    const projectSectionContainer = document.getElementById("project-section-container");
    projectSectionContainer.replaceChildren();

    for (let i = 0; i < myProjects.length; i++){
        const projectTab = document.createElement("button")
        projectTab.textContent = myProjects[i].name;

        projectTab.dataset.id = myProjects[i].id;

        // Adds an event listener to each button tab being created. This will link to the tab switching logic.
        projectTab.addEventListener('click', (event) => {
            const projectID = event.target.dataset.id;
            const projectSelect = myProjects.find(project => project.id === projectID);
            // Paused at the moment to build out task module creation so that there is data to review and test section with.
        });

        projectSectionContainer.appendChild(projectTab);
    }
}

// Controls the buttons, dialog, and modal window for adding a project.
const addProjectBtn = document.getElementById("add-project-btn");
const addProjectForm = document.getElementById("add-project-form");
const projectCancel = document.getElementById("form-cancel");
const modalForm = document.getElementById("new-form");
const addProjectSubmit = document.getElementById("form-submit")

function btnModalOpen(event){
    addProjectForm.showModal();
}
addProjectBtn.addEventListener('click', btnModalOpen);

function btnModalClose(event){
    addProjectForm.close();
    modalForm.reset();
}
projectCancel.addEventListener('click', btnModalClose);

addProjectSubmit.addEventListener('click', (event) => {
    event.preventDefault();
    const newProjectName = document.getElementById("project-name").value;

    // Calls function from import dependency using projects.js export.
    addNewProject(newProjectName); 

    // Close the window, re-render the sidebar navigation, and reset the form controls.
    addProjectForm.close();
    renderProjectSection();
    modalForm.reset();
});

export {renderProjectSection};