// Imported styling, defaultProject view for inbox, and display control modules
import "./styles.css"
import { resetInbox } from "./project.js"
import { renderProjectNav, renderMainContent } from "./display.js"

// Called on page load, will create the project section in the side bar
renderProjectNav();

// Called on page load, creates the main task section in the middle and sets the default view to Inbox
renderMainContent(resetInbox);