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

export {NewProject};
export {defaultProject};

// Exported to display.js to render projects in sidebar
export {myProjects}; 