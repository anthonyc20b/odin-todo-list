// Imported styling, defaultProject view for inbox, and display control modules
import "./styles.css"
import { defaultProject, myProjects } from "./project.js"
import { renderProjectSection, renderMainContent } from "./display.js"

// Called on page load, creates the inbox project and adds it to the myProjects array
defaultProject();

// Called on page load, will create the project section in the side bar
renderProjectSection();

// Called on page load, creates the main task section in the middle and sets the default view to Inbox
const inboxDisplay = myProjects.find(project => project.name === "Inbox");
renderMainContent(inboxDisplay);