class Movie {
    constructor(poster, title, year, rating) {
        this.Poster = poster;
        this.Title = title;
        this.Year = year;
        this.imdbRating = rating;
    }
}

async function requestData(url, apiKey, title) {
    const response = await fetch(`${url}?apikey=${apiKey}&t=${title}`);

    if (!response.ok) {
        throw new Error(`Error loading ${url}: ${response.status}`);
    }

    const temp = await response.json();

    if (temp.Response === "False") {
        throw new Error(temp.Error);
    }

    return new Movie(
        temp.Poster,
        temp.Title,
        temp.Year,
        temp.imdbRating
    );
}

const API_KEY = "ccdefeff";
const URL = "https://www.omdbapi.com/";

const input = document.getElementById("titleInput");
const button = document.getElementById("button");

const title = document.getElementById("title");
const year = document.getElementById("year");
const rating = document.getElementById("rating");

const poster = document.getElementById("poster");
poster.style.display = "none";

button.addEventListener("click", async () => {
    if (input.value !== "") {
        let movie = await requestData(URL, API_KEY, input.value);

        try {
            poster.style.display = "block";
            title.innerText = movie.Title;
            year.innerText = `(${movie.Year})`;
            rating.innerText = movie.imdbRating;
            poster.src = movie.Poster;
        }
        catch (error) {
            console.log(error.message);
        }
    }
})
