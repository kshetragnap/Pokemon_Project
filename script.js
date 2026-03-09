// ── PROVIDED STARTER CODE — do not modify ──────────────────
async function fetchData() {
  try {
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const response   = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

    if (!response.ok) {
      throw new Error("Could not fetch resource");
    }

    const data          = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const imgElement    = document.getElementById("pokemonSprite");

    imgElement.src           = pokemonSprite;
    imgElement.style.display = "block";
  } catch (error) {
    document.getElementById("errorMessage").textContent = "Pokemon not found.";
  }
}

function handleSearch() {
    const input = document.getElementById("pokemonName");
    const value = input.value.trim();
    const error = document.getElementById("errorMessage");
    const sprite = document.getElementById("pokemonSprite");

    sprite.style.display = "none";
    error.textContent = "";

    if (value === "") {
        error.textContent = "Please enter a Pokemon name:";
        return;
    }
    if (value.length > 30) {
        error.textContent = "Pokemon name cannot exceed 30 characters!";
        return;
    }
    const valid = /^[a-zA-Z-]+$/;
    if (!valid.test(value)) {
        error.textContent = "Only letters and hyphens are allowed!"
        return;
    }

    fetchData();
}

document.getElementById("searchBtn").addEventListener("click", handleSearch);