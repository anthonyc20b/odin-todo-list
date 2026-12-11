// Imports myProjects so that it can take a snapshot of the current projects when called
import { myProjects, NewProject } from "./project.js";

// Listens for the page to load and takes the first snapshot to save localStorage and default state

function inboxPageLoadSave(){
    if (localStorage.getItem("projectSave") === null){
        console.log("Saving inbox!")
        saveProjects();
    } else {
        console.log("Project already saved")
    }
}
document.addEventListener('DOMContentLoaded', inboxPageLoadSave);

function saveProjects(){
    localStorage.setItem("projectSave", JSON.stringify(myProjects));
};

function loadProjects(){
    const saved = localStorage.getItem("projectSave");
    if (saved === null) return;

    const parsed = JSON.parse(saved);
    parsed.forEach((t) => {
        myProjects.push(new NewProject(t.name, t.projectTasks, t.id))
    });
};

export {saveProjects, loadProjects};