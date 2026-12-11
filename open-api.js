const API_KEY = "live_Ta3KpPm6kVMSzZgRk1C57pKlM7hA8uBIBFsBF1XfoK0NGKU2BMHHWrbR4RoiXcJV";

const breedContainer = document.getElementById("breedContainer");
const searchInput = document.getElementById("searchInput");
const groupFilter = document.getElementById("groupFilter");
const showBreedsBtn = document.getElementById("showBreedsBtn");
const randomDogBtn = document.getElementById("randomDogBtn");
const showFavoritesBtn = document.getElementById("showFavoritesBtn");

let allBreeds = [];

// --------------------
// Favorites Functions
// --------------------

function getFavorites() {
  return JSON.parse(localStorage.getItem("favoriteBreeds")) || [];
}

function toggleFavorite(breedName) {
  let favorites = getFavorites();

  if (favorites.includes(breedName)) {
    favorites = favorites.filter(name => name !== breedName);
  } else {
    favorites.push(breedName);
  }

  localStorage.setItem(
    "favoriteBreeds",
    JSON.stringify(favorites)
  );
}

// --------------------
// Fetch Breeds
// --------------------

async function fetchBreeds() {
  try {
    breedContainer.innerHTML = "<h2>Loading breeds...</h2>";

    const response = await fetch(
      "https://api.thedogapi.com/v1/breeds",
      {
        headers: {
          "x-api-key": API_KEY
        }
      }
    );

    console.log("Status:", response.status);

    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}`);
    }

    const data = await response.json();

    console.log("Breeds loaded:", data.length);

    allBreeds = data;

    populateBreedGroups();
    displayBreeds(allBreeds);

  } catch (error) {
    console.error(error);

    breedContainer.innerHTML = `
      <h2>Unable to load breeds</h2>
      <p>${error.message}</p>
    `;
  }
}

// --------------------
// Populate Breed Groups
// --------------------

function populateBreedGroups() {

  groupFilter.innerHTML =
    '<option value="">All Breed Groups</option>';

  const groups = [
    ...new Set(
      allBreeds
        .map(breed => breed.breed_group)
        .filter(group => group)
    )
  ];

  groups.sort();

  groups.forEach(group => {
    const option = document.createElement("option");

    option.value = group;
    option.textContent = group;

    groupFilter.appendChild(option);
  });
}

// --------------------
// Display Breeds
// --------------------

function displayBreeds(breeds) {

  breedContainer.innerHTML = "";

  if (breeds.length === 0) {
    breedContainer.innerHTML =
      "<h2>No breeds found.</h2>";
    return;
  }

  breeds.forEach(breed => {

    const favorites = getFavorites();

    const isFavorite =
      favorites.includes(breed.name);

    const card =
      document.createElement("div");

    card.classList.add("breed-card");

    const imageUrl = breed.reference_image_id
      ? `https://cdn2.thedogapi.com/images/${breed.reference_image_id}.jpg`
      : "https://placehold.co/400x300?text=No+Image";

    card.innerHTML = `
      <img
        src="${imageUrl}"
        alt="${breed.name}"
        onerror="this.src='https://placehold.co/400x300?text=No+Image'"
      >

      <h2>${breed.name}</h2>

      <p><strong>Breed Group:</strong>
        ${breed.breed_group || "Unknown"}
      </p>

      <p><strong>Origin:</strong>
        ${breed.origin || "Unknown"}
      </p>

      <p><strong>Life Span:</strong>
        ${breed.life_span || "Unknown"}
      </p>

      <p><strong>Temperament:</strong>
        ${breed.temperament || "Unknown"}
      </p>

      <button class="favorite-btn">
        ${isFavorite ? "❤️ Saved" : "🤍 Favorite"}
      </button>
    `;

    const favoriteBtn =
      card.querySelector(".favorite-btn");

    favoriteBtn.addEventListener("click", () => {

      toggleFavorite(breed.name);

      favoriteBtn.textContent =
        getFavorites().includes(breed.name)
          ? "❤️ Saved"
          : "🤍 Favorite";
    });

    breedContainer.appendChild(card);
  });
}

// --------------------
// Search and Filter
// --------------------

function filterBreeds() {

  const searchText =
    searchInput.value.toLowerCase();

  const selectedGroup =
    groupFilter.value;

  const filteredBreeds =
    allBreeds.filter(breed => {

      const matchesName =
        breed.name
          .toLowerCase()
          .includes(searchText);

      const matchesGroup =
        selectedGroup === "" ||
        breed.breed_group === selectedGroup;

      return matchesName && matchesGroup;
    });

  displayBreeds(filteredBreeds);
}

// --------------------
// Show Favorites
// --------------------

function displayFavorites() {

  const favorites = getFavorites();

  const favoriteBreeds =
    allBreeds.filter(breed =>
      favorites.includes(breed.name)
    );

  displayBreeds(favoriteBreeds);
}

// --------------------
// Random Dog
// --------------------

async function fetchRandomDog() {

  try {

    const response = await fetch(
      "https://api.thedogapi.com/v1/images/search",
      {
        headers: {
          "x-api-key": API_KEY
        }
      }
    );

    const data =
      await response.json();

    breedContainer.innerHTML = `
      <div class="breed-card">
        <img
          src="${data[0].url}"
          alt="Random Dog"
        >

        <h2>Random Dog</h2>
      </div>
    `;

  } catch (error) {

    console.error(error);
  }
}

// --------------------
// Event Listeners
// --------------------

searchInput.addEventListener(
  "input",
  filterBreeds
);

groupFilter.addEventListener(
  "change",
  filterBreeds
);

showBreedsBtn.addEventListener(
  "click",
  () => {
    searchInput.value = "";
    groupFilter.value = "";
    displayBreeds(allBreeds);
  }
);

showFavoritesBtn.addEventListener(
  "click",
  displayFavorites
);

randomDogBtn.addEventListener(
  "click",
  fetchRandomDog
);

// --------------------
// Start App
// --------------------

fetchBreeds();
