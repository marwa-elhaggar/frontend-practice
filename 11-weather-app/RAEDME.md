# Weather App

🔗 **[Live Demo](https://marwa-elhaggar.github.io/frontend-practice/11-weather-app/)**

A weather dashboard that shows the current weather and the next 24 hours
for any city, or for your current location when the page opens.

## Features
- Search for any city and see its current weather
- Weather for your current location on page load (Geolocation API)
- Hourly forecast cards in a horizontally scrollable row
- Details: feels like, humidity, wind, sunrise, sunset, high / low
- Loading message and clear error messages (empty search, city not found, no internet, location blocked)
- Search button is disabled while loading

## What I practiced
- Fetching data from an API with `fetch`
- `async` / `await` and understanding Promises
- Handling errors with `try / catch / finally`
- Checking `response.ok`, because `fetch` does not throw on 404 or 400
- Encoding user input with `encodeURIComponent`
- Reading the user's location with `navigator.geolocation` and its options
- Building cards from an array with `createElement` and a loop
- Formatting time (24h to AM/PM)
- Handling the `submit` event with `e.preventDefault()`

## Possible improvements
- Start the hourly cards from the current hour
- Live search with debounce
- Background that changes with the weather
- Switch between °C and °F
- Hide the API key behind a small backend

## API
Weather data from [WeatherAPI](https://www.weatherapi.com/).