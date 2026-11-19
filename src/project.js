const myProjects = [];

class NewProject {
    constructor(name){
        this.name = name;
        this.projectTasks = [];
        this.id = crypto.randomUUID();
    };
};

function defaultProject(){
    const defaultInbox = new NewProject("Inbox");
    myProjects.push(defaultInbox);
};
defaultProject();

function addNewProject(newProjectName){
    const addedProject = new NewProject(newProjectName);
    myProjects.push(addedProject);
};

let activeProject = myProjects.find(project => project.name === "Inbox");

function setActiveProject(project){
    activeProject = project;
};

function getActiveProject() {
    return activeProject;
};

// myProjects to display.js to render projects in sidebar, defaultProject exported to index.js for home view, addNewProject exported to display.js for button controls
export {myProjects, defaultProject, addNewProject, setActiveProject, activeProject, getActiveProject}; 