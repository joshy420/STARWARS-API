const output = document.getElementById("output");
const BASE_URL = "https://swapi.py4e.com/api/";

function fetchData(endpoint) {
  output.innerHTML = "Loading...";
  fetch(BASE_URL + endpoint)
    .then(res => res.json())
    .then(data => displayData(data.results))
    .catch(err => output.innerHTML = "Error loading data");
}

function displayData(items) {
  output.innerHTML = "";
  items.forEach(item => {
    output.innerHTML += `
      <div class="card">
        <h3>${item.name || item.title}</h3>
      </div>
    `;
  });
}

function loadPeople() {
  fetchData("people/");
}
function loadPlanets() {
  fetchData("planets/");
}
function loadFilms() {
  fetchData("films/");
}
function loadStarships() {
  fetchData("starships/");
}
function loadSpecies() {
  fetchData("species/");
}
