const breedContainer = document.getElementById("breedContainer");
const searchInput = document.getElementById("searchInput");
const groupFilter = document.getElementById("groupFilter");
const showBreedsBtn = document.getElementById("showBreedsBtn");
const randomDogBtn = document.getElementById("randomDogBtn");

let allBreeds = [];

// Fetch all breeds
async function fetchBreeds() {
  try {
    const response = await fetch(
      "https://api.thedogapi.com/v1/breeds"
    );

    const breeds = await response.json();

    allBreeds = breeds;

    populateBreedGroups();
    displayBreeds(allBreeds);

  } catch (error) {
    console.error(error);
    breedContainer.innerHTML =
      "<p>Unable to load dog breeds.</p>";
  }
}

// Create breed group dropdown options
function populateBreedGroups() {
  const groups = [
    ...new Set(
      allBreeds
        .map((breed) => breed.breed_group)
        .filter(Boolean)
    ),
  ];

  groups.sort();

  groups.forEach((group) => {
    const option = document.createElement("option");

    option.value = group;
    option.textContent = group;

    groupFilter.appendChild(option);
  });
}

// Display breeds
function displayBreeds(breeds) {
  breedContainer.innerHTML = "";

  if (breeds.length === 0) {
    breedContainer.innerHTML =
      "<p>No breeds found.</p>";
    return;
  }

  breeds.forEach((breed) => {
    const card = document.createElement("div");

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
        onerror="this.src='https://via.placeholder.com/300x250?text=No+Image'"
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
    `;

    breedContainer.appendChild(card);
  });
}

// Search + Filter
function filterBreeds() {
  const searchText =
    searchInput.value.toLowerCase();

  const selectedGroup =
    groupFilter.value;

  const filteredBreeds =
    allBreeds.filter((breed) => {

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

// Random Dog
async function fetchRandomDog() {
  try {
    const response = await fetch(
      "https://api.thedogapi.com/v1/images/search"
    );

    const data = await response.json();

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

// Event Listeners
showBreedsBtn.addEventListener(
  "click",
  fetchBreeds
);

randomDogBtn.addEventListener(
  "click",
  fetchRandomDog
);

searchInput.addEventListener(
  "input",
  filterBreeds
);

groupFilter.addEventListener(
  "change",
  filterBreeds
);

// Load breeds automatically
fetchBreeds();
