# Counter App

🔗 **[Live Demo](https://marwa-elhaggar.github.io/frontend-practice/01-counter-app/)**

A simple counter that increases, decreases, and resets a number,
and changes the number's color depending on its value.

## Features
- Increase (+1), decrease (-1), and reset buttons
- Number is green when positive, red when negative, gray when zero
- Limited between -100 and 100

## What I practiced
- Selecting elements with `querySelector`
- Handling events with `addEventListener`
- Updating text with `textContent`
- Adding and removing classes with `classList`
- Keeping the state in a variable and updating the screen from it
- Putting all UI updates in one function (`updateUi`)

## Possible improvements
- Disable the buttons when the limit is reached
- Move the limits into constants (`MAX` and `MIN`)