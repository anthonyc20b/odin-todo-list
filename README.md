# Odin Todo List

A todo list app with projects and tasks, built as a practice project for The Odin Project. It is a demo and learning exercise, not a polished final product.

- **Live demo:** [https://anthonyc20b.github.io/odin-todo-list/](https://anthonyc20b.github.io/odin-todo-list/)
- **Screenshots:**
(e.g. ![Todo list](./images/main-view.png))
(e.g. ![Task modal](./images/task-add.png))

## Features

- A default "Inbox" project that is there when you first open the app
- Create new projects and switch between them in the sidebar
- Delete projects (the Inbox cannot be deleted)
- Add tasks with a title, description, due date and priority (P1 to P4)
- Choose which project a task goes into from a dropdown in the task form
- Click a task card to open it in a modal, edit its details, and move it to another project
- Mark tasks as complete (completed cards are greyed out)
- Delete tasks
- All projects and tasks are saved in localStorage, so they survive a page refresh
- Press Escape or Cancel to close a modal and reset its form

## Built with

- JavaScript (ES modules, classes)
- HTML and CSS
- webpack, with html-webpack-plugin, html-loader, style-loader, css-loader and webpack-dev-server
- The localStorage API

## Getting started

```bash
git clone https://github.com/anthonyc20b/odin-todo-list.git
cd odin-todo-list
npm install
npx webpack serve
```

The dev server runs on [http://localhost:8081](http://localhost:8081). To create a production-style bundle in `dist/`, run:

```bash
npx webpack
```

## What I learned

The biggest thing that clicked was the importance of planning and visualizing your code base, including your data model, before you even build. This project took almost double the time I originally intended. When I got to implementing the localStorage API, I realized my code was an absolute mess: lots of repeated code, single responsibility being violated, and modules that both updated the UI and wrote data. That meant a full refactor.

I also learned how the localStorage API works. It takes a "screenshot" of the information and stores it, and then you have to read that screenshot back. Using `setItem` with `JSON.stringify`, and later `JSON.parse`, was new to me.

Next time I will spend much more time on a whiteboard and paper and reviewing my plan before I start writing. I believe that upfront investment will make the coding faster. I also like following a workflow: make it work, then make it right.

## Challenges

What tripped me up was not having properly organized code. Because I jumped in without planning, there was no clear place that said "Hey, this needs to save here," and that added a lot of confusion once localStorage came in. Task saving was especially hard because it relied on both strings and objects.

I got past it by pulling each piece out and asking questions like: can this be its own thing? Is it used in multiple places? That let me rebuild it.

One decision I made along the way was to use a single `saveProjects()` function in `storage.js` that saves the whole `myProjects` array, instead of saving bits and pieces from each module. Since localStorage only takes a "screenshot" of the data, taking one screenshot of the entire array was the easiest way to avoid circular dependencies. It would also have made parsing more difficult if I had saved it in pieces.

## What I'd do next

There are some nice-to-have features that would be fun to add, such as priority colors on task cards, nicer date formatting with date-fns, and a notes or checklist field inside a task. But this project was never meant to be a perfect finished thing. I think it works best as a learning block for these skills, and then I'll move on to something more important and effective.

## Acknowledgements

This project is an assignment from [The Odin Project](https://www.theodinproject.com/).
