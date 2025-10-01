let Home = document.querySelector(".firstrightheaderlist")
let Search = document.querySelector(".search")
let Watchlist = document.querySelector(".watchlist")
let Favorites = document.querySelector(".fav")
let API = document.querySelector(".api")
let Contact = document.querySelector(".lastrightheaderlist")
let Searchbtn = document.querySelector(".searchbtn")

//
let homeABORT = document.querySelector(".homeABORT")
let searchDisplay = document.querySelector(".searchDISPLAY")


Searchbtn.addEventListener("click", displaysearch)
Home.addEventListener("click", displayhome)
Search.addEventListener("click", displaysearch)


function displaysearch() {
    homeABORT.classList.remove("homeDISPLAY")
    searchDisplay.classList.remove("searchABORT")
    Search.style.color = "red"
    Home.style.color = "white"

}
function displayhome() {
    homeABORT.classList.add("homeDISPLAY")
    searchDisplay.classList.add("searchABORT")
    Search.style.color = "white"
    Home.style.color = "red"



}





///////////////      for search and fetch requests  \\\\\\\\\\\\\\\\\\\\\\\\\\
let searchInput = document.getElementById("searchInput")
let results = document.getElementById("results")

searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchMovie(searchInput.value);
    }
});

async function searchMovie(query) {
    try {
        let res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=942222a8`)
        let data = await res.json()

        if (data.Response === "True") {
            displayResults(data.Search);
        } else {
            results.innerHTML = `<p>No results found for "${query}"</p>`;
        }
    } catch (err) {
        console.error("error in getting data:", err)
    }
}


async function displayResults(movies) {
    
    await Promise.all(
        movies.map(async (movie) => {
            let movieId = movie.imdbID;
            let fetchData = await fetch(`https://www.omdbapi.com/?i=${movieId}&apikey=942222a8`);
            let data = await fetchData.json();
            movie.hoverDescription = data;
        })
    );

    results.innerHTML = movies.map((movie) => {
        return `
        <div class="movie-card">
            <h3>${movie.Title} (${movie.Year})</h3>
            <img src="${movie.Poster}" alt="${movie.Title}" />
            <div class="movieID" data-id="${movie.imdbID}"></div>
            <div class="hover-description">
                <p><b>Rated:</b> ${movie.hoverDescription?.Rated || "N/A"}</p>
                <p><b>Released:</b> ${movie.hoverDescription?.Released || "N/A"}</p>
                <p><b>Runtime:</b> ${movie.hoverDescription?.Runtime || "N/A"}</p>
                <p><b>Genre:</b> ${movie.hoverDescription?.Genre || "N/A"}</p>
                <p><b>Director:</b> ${movie.hoverDescription?.Director || "N/A"}</p>
                <p><b>Writer:</b> ${movie.hoverDescription?.Writer || "N/A"}</p>
                <p><b>Actors:</b> ${movie.hoverDescription?.Actors || "N/A"}</p>
                <p><b>Plot:</b> ${movie.hoverDescription?.Plot || "N/A"}</p>
                <p><b>Language:</b> ${movie.hoverDescription?.Language || "N/A"}</p>
                <p><b>Country:</b> ${movie.hoverDescription?.Country || "N/A"}</p>
                <p><b>Awards:</b> ${movie.hoverDescription?.Awards || "N/A"}</p>
            </div>
        </div>
        `;
    }).join("");
}