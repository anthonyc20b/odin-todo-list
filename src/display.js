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

export {renderProjectSection};