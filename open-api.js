const breedContainer = document.getElementById("breedContainer");
const searchInput = document.getElementById("searchInput");
const groupFilter = document.getElementById("groupFilter");

const showBreedsBtn = document.getElementById("showBreedsBtn");
const randomDogBtn = document.getElementById("randomDogBtn");
const showFavoritesBtn = document.getElementById("showFavoritesBtn");

let allBreeds = [];

/* ---------------------------
   LOCAL STORAGE FUNCTIONS
---------------------------- */

function getFavorites() {
  return JSON.parse(
    localStorage.getItem("favoriteBreeds")
  ) || [];
}

function toggleFavorite(breedName) {
  let favorites = getFavorites();

  if (favorites.includes(breedName)) {
    favorites = favorites.filter(
      (name) => name !== breedName
    );
  } else {
    favorites.push(breedName);
  }

  localStorage.setItem(
    "favoriteBreeds",
    JSON.stringify(favorites)
  );
}

/* ---------------------------
   FETCH BREEDS
---------------------------- */

async function fetchBreeds() {
  try {
    breedContainer.innerHTML = "<p>Loading breeds...</p>";

    const response = await fetch(
  "https://api.thedogapi.com/v1/breeds?limit=200"
)

    const data = await response.json();

console.log(data);

allBreeds = data;
     
    populateBreedGroups();
    displayBreeds(allBreeds);

  } catch (error) {
    console.error(error);

    breedContainer.innerHTML =
      "<p>Failed to load breeds.</p>";
  }
}

/* ---------------------------
   DROPDOWN FILTER
---------------------------- */

function populateBreedGroups() {
  const existingOptions =
    groupFilter.querySelectorAll("option");

  if (existingOptions.length > 1) return;

  const groups = [
    ...new Set(
      allBreeds
        .map((breed) => breed.breed_group)
        .filter(Boolean)
    ),
  ];

  groups.sort();

  groups.forEach((group) => {
    const option =
      document.createElement("option");

    option.value = group;
    option.textContent = group;

    groupFilter.appendChild(option);
  });
}

/* ---------------------------
   DISPLAY BREEDS
---------------------------- */

function displayBreeds(breeds) {

  breedContainer.innerHTML = "";

  if (breeds.length === 0) {
    breedContainer.innerHTML =
      "<h2>No breeds found.</h2>";
    return;
  }

  breeds.forEach((breed) => {

    const favorites =
      getFavorites();

    const isFavorite =
      favorites.includes(breed.name);

    const card =
      document.createElement("div");

    card.classList.add("breed-card");

    let imageUrl = "";

    if (breed.reference_image_id) {
      imageUrl =
        `https://cdn2.thedogapi.com/images/${breed.reference_image_id}.jpg`;
    }

    card.innerHTML = `
      <img
        src="${imageUrl}"
        alt="${breed.name}"
        onerror="this.src='https://placehold.co/400x300?text=No+Image'"
      >

      <h2>${breed.name}</h2>

      <p>
        <strong>Breed Group:</strong>
        ${breed.breed_group || "Unknown"}
      </p>

      <p>
        <strong>Origin:</strong>
        ${breed.origin || "Unknown"}
      </p>

      <p>
        <strong>Life Span:</strong>
        ${breed.life_span || "Unknown"}
      </p>

      <p>
        <strong>Temperament:</strong>
        ${breed.temperament || "Unknown"}
      </p>

      <button
        class="favorite-btn"
      >
        ${isFavorite ? "❤️ Saved" : "🤍 Favorite"}
      </button>
    `;

    const favoriteBtn =
      card.querySelector(
        ".favorite-btn"
      );

    favoriteBtn.addEventListener(
      "click",
      () => {

        toggleFavorite(
          breed.name
        );

        const favorites =
          getFavorites();

        favoriteBtn.textContent =
          favorites.includes(
            breed.name
          )
            ? "❤️ Saved"
            : "🤍 Favorite";
      }
    );

    breedContainer.appendChild(
      card
    );
  });
}

/* ---------------------------
   SEARCH + FILTER
---------------------------- */

function filterBreeds() {

  const searchText =
    searchInput.value.toLowerCase();

  const selectedGroup =
    groupFilter.value;

  const filtered =
    allBreeds.filter(
      (breed) => {

        const matchesName =
          breed.name
            .toLowerCase()
            .includes(
              searchText
            );

        const matchesGroup =
          selectedGroup === "" ||
          breed.breed_group ===
            selectedGroup;

        return (
          matchesName &&
          matchesGroup
        );
      }
    );

  displayBreeds(filtered);
}

/* ---------------------------
   FAVORITES VIEW
---------------------------- */

function displayFavorites() {

  const favorites =
    getFavorites();

  const favoriteBreeds =
    allBreeds.filter(
      (breed) =>
        favorites.includes(
          breed.name
        )
    );

  displayBreeds(
    favoriteBreeds
  );
}

/* ---------------------------
   RANDOM DOG
---------------------------- */

async function fetchRandomDog() {

  try {

    const response =
      await fetch(
        "https://api.thedogapi.com/v1/images/search"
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

        <p>
          Click again
          for another dog!
        </p>
      </div>
    `;

  } catch (error) {

    console.error(error);

    breedContainer.innerHTML =
      "<p>Could not load random dog.</p>";
  }
}

/* ---------------------------
   EVENT LISTENERS
---------------------------- */

showBreedsBtn.addEventListener(
  "click",
  () =>
    displayBreeds(
      allBreeds
    )
);

randomDogBtn.addEventListener(
  "click",
  fetchRandomDog
);

showFavoritesBtn.addEventListener(
  "click",
  displayFavorites
);

searchInput.addEventListener(
  "input",
  filterBreeds
);

groupFilter.addEventListener(
  "change",
  filterBreeds
);

/* ---------------------------
   START APP
---------------------------- */

fetchBreeds();
