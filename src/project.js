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

function addNewProject(newProjectName){
    const addedProject = new NewProject(newProjectName);
    myProjects.push(addedProject);
};

let activeProject = null;

function setActiveProject(project){
    activeProject = project;
};

// myProjects to display.js to render projects in sidebar, defaultProject exported to index.js for home view, addNewProject exported to display.js for button controls
export {myProjects, defaultProject, addNewProject, setActiveProject, activeProject}; 