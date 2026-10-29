import {myProjects} from "./project.js"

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
const projectSubmit = document.getElementById("form-submit");
const modalForm = document.getElementById("new-form");

function btnModalOpen(event){
    addProjectForm.showModal();
}
addProjectBtn.addEventListener('click', btnModalOpen);

function btnModalClose(event){
    addProjectForm.close();
    modalForm.reset();
}
projectCancel.addEventListener('click', btnModalClose);

export {renderProjectSection};