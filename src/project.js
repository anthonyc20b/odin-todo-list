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
}

// myProjects to display.js to render projects in sidebar, defaultProject exported to index.js for home view, newProject exported to display.js for button controls
export {NewProject, myProjects, defaultProject}; 