const myProjects = [];

class NewProject {
    constructor(name){
        this.name = name;
        this.projectTasks = [];
        this.id = crypto.randomUUID();
    };
};

function defaultProject(){ // Rename default project to inbox create, adjust project names
    const defaultInbox = new NewProject("Inbox");
    myProjects.push(defaultInbox);
};
defaultProject();

function addNewProject(newProjectName){
    const addedProject = new NewProject(newProjectName);
    myProjects.push(addedProject);
};

const resetInbox = myProjects.find(project => project.name === "Inbox");

function handleProjectDeletion(event){
    const projectId = event.target.dataset.id;
    const projectIndex = myProjects.findIndex(task => task.id === projectId);
    myProjects.splice(projectIndex, 1);

    // Resets the active project state for the logic side
    setActiveProject(resetInbox);
}

let activeProject = myProjects.find(project => project.name === "Inbox");

function setActiveProject(project){
    activeProject = project;
};

function getActiveProject() {
    return activeProject;
};

// myProjects to display.js to render projects in sidebar, addNewProject exported to display.js for button controls
export {myProjects, addNewProject, setActiveProject, activeProject, getActiveProject, handleProjectDeletion, resetInbox }; 