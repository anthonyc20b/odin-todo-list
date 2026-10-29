import "./styles.css"
import { createHomePage } from "./home.js"
import { NewTask } from "./tasks.js"
import { NewProject, defaultProject } from "./project.js"

// Called on page load, will serve as the default home page for the application where users will add into their inbox
defaultProject();

createHomePage(); // Using to test import/export from home.js module.