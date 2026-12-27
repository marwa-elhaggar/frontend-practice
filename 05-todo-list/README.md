# To-Do List
🔗 **[Live Demo](https://marwa-elhaggar.github.io/frontend-practice/05-todo-list/)**

A simple to-do list where you can add tasks, mark them as done,
and delete them. Tasks are saved in the browser, so they stay
after refreshing the page.

## Features
- Add a new task (empty tasks are ignored)
- Mark a task as done (it gets crossed out) and undo it
- Delete a task
- Tasks and their done state are saved in `localStorage`
- Dark theme with smooth hover effects and animations

## What I practiced
- Keeping the data in an array of objects (`{ text, done }`) and building the screen from it
- Rendering the list with one function (`displayTasks`) instead of repeating code
- Event delegation: one listener on the list for both delete and done buttons
- Using `closest()` and `data-index` to know which task was clicked
- Updating the array with `push`, `splice`, and toggling a boolean
- Saving and reading data with `localStorage`, `JSON.stringify`, and `JSON.parse`
- Validating input with `trim()` and an early `return`
- Fixing bugs where the screen and the data were out of sync

## Possible improvements
- Filter tasks (All / Done / Not done)
- Show a counter of remaining tasks