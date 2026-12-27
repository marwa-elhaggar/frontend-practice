# Accordion FAQ
🔗 **[Live Demo](https://marwa-elhaggar.github.io/frontend-practice/04-accordion-FAQ/)**

A frequently-asked-questions section where clicking a question
opens its answer. Only one answer can be open at a time.

## Features
- Click a question to open its answer, click again to close it
- Only one question is open at a time
- Answers are shown and hidden with a single CSS class (`active`)

## What I practiced
- Event delegation: one listener on the container instead of one per question
- Using `event.target` to find which element was clicked
- Using `closest()` to get the parent item of a clicked element
- Filtering events with `classList.contains` and an early `return`
- Looping over elements with `querySelectorAll` and `forEach`
- Toggling classes with `classList.toggle` and `classList.remove`
- Controlling visibility from CSS and keeping JavaScript simple

## Possible improvements
- Support keyboard navigation (Tab and Enter)