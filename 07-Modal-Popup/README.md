# Modal / Popup

🔗 **[Live Demo](https://marwa-elhaggar.github.io/frontend-practice/07-Modal-Popup/)**
A modal window that opens with a button and closes with the ✕ button,
by clicking outside the box, or by pressing Escape.

## Features

- Open and close with a CSS class (`open`)
- Three ways to close the modal
- Clicking inside the box does not close it

## What I practiced

- Event delegation on the overlay
- Using `e.target` vs `e.currentTarget` to tell the background from its children
- Listening to the keyboard with `keydown` and `e.key`
- Controlling visibility from CSS with a single class

## Possible improvements

- Prevent page scrolling while the modal is open
- Close animation
- Trap keyboard focus inside the modal
