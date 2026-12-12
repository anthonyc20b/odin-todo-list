// Imported styling, defaultProject view for inbox, and display control modules
import "./styles.css"
import { loadProjects } from "./storage.js"
import { defaultInboxView, setActiveProject } from "./project.js"
import { renderProjectNav, renderMainContent } from "./display.js"

// Loads save data from localStorage
loadProjects();

// Sets the current active project to the inbox
setActiveProject(defaultInboxView());

// Called on page load, will create the project section in the side bar
renderProjectNav();

// Called on page load, creates the main task section in the middle and sets the default view to Inbox
// Use once saved is confirmed working appropriately loadProjects();
renderMainContent(defaultInboxView());