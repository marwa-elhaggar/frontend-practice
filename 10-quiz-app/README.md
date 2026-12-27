# Quiz App
🔗 **[Live Demo](https://marwa-elhaggar.github.io/frontend-practice/10-quiz-app/)**
A multiple-choice quiz about JavaScript and the DOM. One question at a time,
with a score, a progress bar, and a result screen.

## Features
- 10 questions stored in an array of objects
- Correct answer is highlighted, even when the user picks a wrong one
- Options are locked after answering
- Next button changes to Finish on the last question
- Result message based on the score, and a Try Again button

## What I practiced
- Keeping the data (questions) separate from the HTML
- State variables (`counter`, `score`) and rendering from them
- Building the options with `createElement`
- Event delegation on the options container
- Using `disabled` to prevent double answers and skipping questions
- Resetting all the state on Try Again
- Showing and hiding screens with a `hidden` class

## Possible improvements
- Shuffle the questions
- Timer for each question
- Save the best score in `localStorage`