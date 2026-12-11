const myProjects = [];

class NewProject {
    constructor(name){
        this.name = name;
        this.projectTasks = [];
        this.id = crypto.randomUUID();
    };
};

// Function uses constructor to create the default inbox project, called right away
function createInbox(){
    const defaultInbox = new NewProject("Inbox");
    myProjects.push(defaultInbox);
};
createInbox();

// Function uses constructor to create new projects
function addNewProject(newProjectName){
    const addedProject = new NewProject(newProjectName);
    myProjects.push(addedProject);
};

// Used to hold the default inbox project and can be called on later to reset the main view
const resetInbox = myProjects.find(project => project.name === "Inbox");

function handleProjectDeletion(event){
    const projectId = event.target.dataset.id;
    const projectIndex = myProjects.findIndex(task => task.id === projectId);
    myProjects.splice(projectIndex, 1);

    // Resets the active project state for the logic side
    setActiveProject(resetInbox);
}

// Active project starts as Inbox but is updated through set or get activeProject functions
let activeProject = myProjects.find(project => project.name === "Inbox");

function setActiveProject(project){
    activeProject = project;
};

function getActiveProject() {
    return activeProject;
};

// myProjects to display.js to render projects in sidebar, addNewProject exported to display.js for button controls
export {myProjects, addNewProject, setActiveProject, activeProject, getActiveProject, handleProjectDeletion, resetInbox, NewProject }; 