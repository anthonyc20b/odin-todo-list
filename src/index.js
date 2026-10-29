import "./styles.css"
import { NewTask } from "./tasks.js"
import { NewProject, defaultProject } from "./project.js"
import { renderProjectSection } from "./display.js"

// Called on page load, will serve as the default view for the application where users will add into their inbox first.
defaultProject();

// Called on page load, will create the project section in the side bar.
renderProjectSection();