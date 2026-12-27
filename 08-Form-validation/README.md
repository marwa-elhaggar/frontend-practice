# Form Validation
🔗 **[Live Demo](https://marwa-elhaggar.github.io/frontend-practice/08-Form-validation/)**

A sign-up form that checks each field and shows an error message
under it. Fields are validated when you leave them and when you submit.

## Features
- Validates name, email, password, and confirm password
- Error message under each invalid field, red border for errors and green for valid fields
- Confirm password is re-checked when the password changes
- Success message and form reset after a valid submit
- No page reload on submit

## What I practiced
- The `submit` event and `e.preventDefault()`
- Regular expressions with `.test()` (email, name, password rules)
- Separating validation (returns true/false) from showing messages
- Reusing the same `check` functions for `blur`, `input`, and `submit`
- Calling all validators before checking the result, so all errors show together
- Showing field state with one class on `.field` (`valid` / `invalid`)
- Using `closest()` to find the field and its error message
- Avoiding reserved names like `name`

## Possible improvements
- Specific error message for each password rule
- Show/hide password button
- Remove the error while typing (`input` event on every field)