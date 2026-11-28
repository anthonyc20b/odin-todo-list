// Imports myProjects so that it can take a snapshot of the current projects when called
import { myProjects } from "./project.js";

function newProjectSave(){
    localStorage.setItem("projectsSave", JSON.stringify(myProjects));
};

export {newProjectSave};