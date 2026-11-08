// Imported styling, defaultProject view for inbox, and display control modules
import "./styles.css"
import { defaultProject } from "./project.js"
import { renderProjectSection, renderMainContent } from "./display.js"

// Called on page load, will serve as the default view for the application where users will add into their inbox first.
defaultProject();

// Called on page load, will create the project section in the side bar.
renderProjectSection();

// Called on page load, creates the main task section in the middle.
renderMainContent();