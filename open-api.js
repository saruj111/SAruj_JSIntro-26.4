const output = document.getElementById("output")

const breedsBtn = document.getElementById("breedsBtn")
const randomDogBtn = document.getElementById("randomDogBtn")

// Endpoint 1
async function getBreeds() {
  try {
    const response = await fetch("https://dog.ceo/api/breeds/list/all")

    if (!response.ok) {
      throw new Error("Failed to fetch breeds")
    }

    const data = await response.json()

    output.innerHTML = ""

    const list = document.createElement("ul")

    Object.keys(data.message)
      .slice(0, 20)
      .forEach((breed) => {
        const item = document.createElement("li")

        item.textContent = breed

        list.appendChild(item)
      })

    output.appendChild(list)
  } catch (error) {
    console.error(error)
    output.textContent = "Sorry, something went wrong loading breeds."
  }
}

// Endpoint 2
async function getRandomDog() {
  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random")

    if (!response.ok) {
      throw new Error("Failed to fetch dog image")
    }

    const data = await response.json()

    output.innerHTML = `

      <img
        src="${data.message}"
        alt="Random dog"
      >

    `
  } catch (error) {
    console.error(error)

    output.textContent = "Sorry, something went wrong loading the dog image."
  }
}

breedsBtn.addEventListener("click", getBreeds)
randomDogBtn.addEventListener("click", getRandomDog)

// Load one endpoint by default
getRandomDog()
