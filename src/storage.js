// Imports myProjects so that it can take a snapshot of the current projects when called
import { myProjects, NewProject } from "./project.js";

// Function takes myProjects array and saves it including all of the tasks that were inside, called on each save update point
function saveProjects(){
    localStorage.setItem("projectSave", JSON.stringify(myProjects));
};

// Runs once on page load to get user data
function loadProjects(){
    // Takes saved data and stores it, confirms it is not empty before running
    const saved = localStorage.getItem("projectSave");
    if (saved === null) return;

    // Parses saved data, returns it back to original data types
    const parsed = JSON.parse(saved);

    // Iterates over each saved item and creates the new project rewriting the name, re-assigning the tasks and ID values, and pushing back into the array
    parsed.forEach((t) => {
        const project = new NewProject(t.name);
        project.projectTasks = t.projectTasks;
        project.id = t.id;
        myProjects.push(project)
    });
};

export {saveProjects, loadProjects};