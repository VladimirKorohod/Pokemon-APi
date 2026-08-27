const pokemonContainer = document.getElementById("pokemon-container");
const modal = document.getElementById("pokemon-modal");
const modalDetails = document.getElementById("modal-details");
const closeModalBtn = document.querySelector(".close-btn");

async function fetchPokemonList() {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
  let data = await response.json();
  for (const pokemon of data.results) {
    fetchPokemonDetails(pokemon.url);
    console.log(pokemon);
  }
}
fetchPokemonList();
async function fetchPokemonDetails(url) {
  const response = await fetch(url);
  const pokemonData = await response.json();
  displayPokemon(pokemonData);
}
function displayPokemon(pokemon) {
  const pokemonCard = document.createElement("div");
  pokemonCard.classList.add("pokemon-card");
  pokemonCard.style.backgroundColor = "#dadfef";
  pokemonCard.style.borderRadius = "10px";
  pokemonCard.classList.add("cardIsClickable");

  const pokemonName = document.createElement("h3");
  pokemonName.innerText =
    pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

  const pokemonImage = document.createElement("img");
  pokemonImage.src = pokemon.sprites.front_default;

  const pokemonTypes = document.createElement("p");
  pokemonTypes.innerText =
    "Type: " + pokemon.types.map((typeInfo) => typeInfo.type.name).join(", ");

  pokemonCard.appendChild(pokemonName);
  pokemonCard.appendChild(pokemonImage);
  pokemonCard.appendChild(pokemonTypes);

  pokemonCard.addEventListener("click", () => showPokemonDetails(pokemon));

  pokemonContainer.appendChild(pokemonCard);
}

function showPokemonDetails(pokemon) {
  modalDetails.innerHTML = "";

  const pokemonName = document.createElement("h2");
  pokemonName.innerText =
    pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

  const pokemonImage = document.createElement("img");
  pokemonImage.src = pokemon.sprites.front_default;

  const pokemonHeight = document.createElement("p");
  pokemonHeight.innerText = `Height: ${pokemon.height}`;

  const pokemonWeight = document.createElement("p");
  pokemonWeight.innerText = `Weight: ${pokemon.weight}`;

  const pokemonAbilities = document.createElement("p");
  pokemonAbilities.innerText =
    "Abilities: " +
    pokemon.abilities.map((abilityInfo) => abilityInfo.ability.name).join(", ");

  modalDetails.appendChild(pokemonName);
  modalDetails.appendChild(pokemonImage);
  modalDetails.appendChild(pokemonHeight);
  modalDetails.appendChild(pokemonWeight);
  modalDetails.appendChild(pokemonAbilities);

  modal.style.display = "block";
}

closeModalBtn.addEventListener("click", () => {
  modal.style.display = "none";
});
window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const pokemonCards = document.querySelectorAll(".pokemon-card");

  pokemonCards.forEach((card) => {
    const pokemonName = card.querySelector("h3").textContent.toLowerCase();

    if (pokemonName.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
