# Tabs
🔗 **[Live Demo](https://marwa-elhaggar.github.io/frontend-practice/06-Tabs-Component/)**

A tabs component: clicking a tab button shows its content
and hides the others.

## Features
- Four tabs (Home, About, Skills, Contact)
- Only one tab and one content are active at a time
- Buttons are linked to their content with `data-tab` and `id`

## What I practiced
- Event delegation on the buttons container
- Linking elements with `data-*` attributes and `dataset`
- Removing `active` from all elements, then adding it to the clicked one
- Filtering events with `classList.contains` and an early `return`
- Using `closest()` and `getElementById`

## Possible improvements
- Remember the last opened tab with `localStorage`
- Keyboard navigation with arrow keys