import {myProjects, addNewProject} from "./project.js"

function renderProjectSection(){
    const projectSectionContainer = document.getElementById("project-section-container");
    projectSectionContainer.replaceChildren();

    for (let i = 0; i < myProjects.length; i++){
        const projectTab = document.createElement("button")
        projectTab.textContent = myProjects[i].name;
        projectSectionContainer.appendChild(projectTab);
    }
}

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

    addNewProject(newProjectName);

    addProjectForm.close();
    renderProjectSection();
    modalForm.reset();
});

export {renderProjectSection};