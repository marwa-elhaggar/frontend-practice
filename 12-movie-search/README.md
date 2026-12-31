# Movie Search

🔗 **[Live Demo](https://marwa-elhaggar.github.io/frontend-practice/12-movie-search/)**

A movie browser that shows popular movies when the page opens,
lets you search by title, and shows the details of any movie in a modal.

## Features
- Popular movies on page load
- Search for movies by title (an empty search goes back to popular)
- Movie cards with poster, title, year, and rating
- A placeholder when a movie has no poster
- Details modal with poster, tagline, runtime, genres, overview, and a backdrop image
- Close the modal with the ✕ button, by clicking outside, or with Escape
- Loading message and error message for the search

## What I practiced
- Fetching data from the TMDB API with `fetch` and `async` / `await`
- Reusing one render approach for two sources (popular and search)
- Building cards from an array with `createElement` and `textContent`
- Event delegation on the cards container with `closest()` and `dataset`
- A second request by id to get the movie details
- Handling missing data (`poster_path`, `backdrop_path`, `release_date`)
- Changing a CSS variable from JavaScript with `style.setProperty`
- `try / catch / finally` and `response.ok`
- Encoding the search text with `encodeURIComponent`

## Possible improvements
- Pagination or "Load more"
- Favorites saved in `localStorage`
- Live search with debounce

## API
This product uses the TMDB API but is not endorsed or certified by TMDB.