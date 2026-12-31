const API_KEY = "67f697e44f061323a15e07200c80dc32";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w342";
const BACKDROP = "https://image.tmdb.org/t/p/w1280";
const moviesSection = document.querySelector("#movies");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const searchBtn = document.querySelector("#search-btn");
const overlay = document.querySelector("#overlay");
const status = document.querySelector("#status");

async function fetchMovies(url) {
  let response = await fetch(url);

  if (!response.ok) {
    throw new Error("Request failed!");
  }
  let data = await response.json();
  console.log(data);
  return data;
}

async function displayAllMovies() {
  let movies = await fetchMovies(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`,
  );
  moviesSection.innerHTML = "";
  for (let i = 0; i < movies.results.length; i++) {
    moviesSection.append(createMovieCard(movies.results[i]));
  }
  status.classList.remove("error");
  status.textContent = "";
}

async function displaySearchedMovies(query) {
  try {
    status.classList.remove("error");
    status.textContent = "Loading...";
    searchBtn.disabled = true;

    let movies = await fetchMovies(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
    );

    moviesSection.innerHTML = "";
    if (movies.results.length == 0) {
      status.textContent = "no movies found !";
      return;
    }
    for (let i = 0; i < movies.results.length; i++) {
      moviesSection.append(createMovieCard(movies.results[i]));
    }
    status.textContent = "";
  } catch (error) {
    status.classList.add("error");
    status.textContent = "Something went wrong. Check your connection.";
  } finally {
    searchBtn.disabled = false;
  }
}

async function getMovieDetails(id) {
  let response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);

  if (!response.ok) {
    throw new Error("Request failed!");
  }

  let data = await response.json();

  return data;
}

function createMovieCard(movie) {
  const movieCard = document.createElement("div");
  movieCard.classList.add("movie-card");
  const moviePoster = document.createElement("img");

  let poster;
  if (movie.poster_path) {
    poster = document.createElement("img");
    poster.classList.add("poster");
    poster.src = IMG + movie.poster_path;
    poster.alt = movie.title;
  } else {
    poster = document.createElement("div");
    poster.classList.add("no-poster");
    poster.textContent = "No poster";
  }

  movieCard.dataset.id = movie.id;
  movieCard.append(poster);

  const movieInfo = document.createElement("div");
  movieInfo.classList.add("info");
  const movieTitle = document.createElement("p");
  movieTitle.classList.add("title");
  movieTitle.textContent = movie.title;

  const movieMeta = document.createElement("p");
  movieMeta.classList.add("meta");
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
  movieMeta.textContent = year + " · ⭐" + movie.vote_average.toFixed(1);

  movieInfo.append(movieTitle);
  movieInfo.append(movieMeta);
  movieCard.append(movieInfo);
  return movieCard;
}

searchForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  let query = searchInput.value.trim();
  if (query === "") {
    return displayAllMovies();
  }

  await displaySearchedMovies(query);
});

searchInput.addEventListener("change", async function () {
  if (!searchInput.value) {
    await displayAllMovies();
  }
});

moviesSection.addEventListener("click", async function (e) {
  if (!e.target.closest(".movie-card")) return;
  let movieId = Number(e.target.closest(".movie-card").dataset.id);
  let movieData = await getMovieDetails(movieId);
  showOverlay(movieData);
});

function showOverlay(movie) {
  const details = overlay.querySelector(".details");
  const poster = overlay.querySelector(".details-poster");
  const info = overlay.querySelector(".details-info");

  if (movie.poster_path) {
    poster.src = IMG + movie.poster_path;
    poster.alt = movie.title;
    poster.hidden = false;
  } else {
    poster.hidden = true;
  }

  const year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
  info.querySelector("h2").textContent = movie.title;
  info.querySelector(".tagline").textContent = movie.tagline;
  info.querySelector(".facts").textContent =
    `${year} · ${movie.runtime} min · ⭐ ${movie.vote_average.toFixed(1)}`;
  info.querySelector(".overview").textContent = movie.overview;

  const genres = info.querySelector(".genres");
  genres.innerHTML = "";
  for (let i = 0; i < movie.genres.length; i++) {
    const span = document.createElement("span");
    span.classList.add("genre");
    span.textContent = movie.genres[i].name;
    genres.append(span);
  }

  if (movie.backdrop_path) {
    details.style.setProperty(
      "--backdrop",
      `url(${BACKDROP}${movie.backdrop_path})`,
    );
  } else {
    details.style.removeProperty("--backdrop");
  }

  overlay.classList.add("open");
}

function closeOverlay() {
  overlay.classList.remove("open");
}

overlay.addEventListener("click", function (e) {
  if (e.target === overlay || e.target.classList.contains("close-btn")) {
    closeOverlay();
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeOverlay();
});

displayAllMovies();
