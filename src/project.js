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

// Makes sure localStorage is empty before creating inbox, for first time page load
if (localStorage.getItem("projectSave") === null){
    createInbox();
}

// Function uses constructor to create new projects
function addNewProject(newProjectName){
    const addedProject = new NewProject(newProjectName);
    myProjects.push(addedProject);
};

// Used to hold the default inbox project object and can be called on later to reset the main view - Stores the object itself since it returns it
// Would be same as just const resetInbox = myProjects.find(project => project.name === "Inbox");
function defaultInboxView (){
    const resetInbox = myProjects.find(project => project.name === "Inbox");
    return resetInbox;
};

// Matches the project id, finds the index, and removes it from myProjects, resets the project view
function handleProjectDeletion(event){
    const projectId = event.target.dataset.id;
    const projectIndex = myProjects.findIndex(task => task.id === projectId);
    myProjects.splice(projectIndex, 1);

    // Resets the active project state for the logic side
    setActiveProject(defaultInboxView());
}

// Used to manage state
let activeProject = null;

function setActiveProject(project){
    activeProject = project;
};

function getActiveProject() {
    return activeProject;
};

// myProjects to display.js to render projects in sidebar, addNewProject exported to display.js for button controls
export {myProjects, addNewProject, setActiveProject, activeProject, getActiveProject, handleProjectDeletion, defaultInboxView, NewProject }; 