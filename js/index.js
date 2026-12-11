// Add Footer Element
const body = document.body;

const footerElement = document.createElement("footer");
body.appendChild(footerElement);

// Select footer from DOM
const footer = document.querySelector("footer");

// Insert Copyright Text
const today = new Date();
const thisYear = today.getFullYear();

const copyright = document.createElement("p");
copyright.innerHTML = `&copy; S. Aruj ${thisYear}`;

footer.appendChild(copyright);

// Create List of Skills
const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "Git & GitHub",
  "AWS Cloud Computing",
  "Cybersecurity",
];

const skillsSection = document.getElementById("Skills");
const skillsList = skillsSection.querySelector("ul");
skillsList.innerHTML = "";

for (let i = 0; i < skills.length; i++) {
  const skill = document.createElement("li");
  skill.innerText = skills[i];
  skillsList.appendChild(skill);
}

// Message Form
const messageForm = document.forms["leave_message"];

messageForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const usersName = event.target.usersName.value;
  const usersEmail = event.target.usersEmail.value;
  const usersMessage = event.target.usersMessage.value;

  console.log(usersName, usersEmail, usersMessage);

  const messageSection = document.getElementById("messages");
  const messageList = messageSection.querySelector("ul");

  const newMessage = document.createElement("li");

  newMessage.innerHTML = `
    <a href="mailto:${usersEmail}">${usersName}</a>
    <span> ${usersMessage}</span>
  `;

  const removeButton = document.createElement("button");
  removeButton.innerText = "Remove";
  removeButton.type = "button";

  removeButton.addEventListener("click", function () {
    const entry = removeButton.parentNode;
    entry.remove();
  });

  newMessage.appendChild(removeButton);
  messageList.appendChild(newMessage);

  messageForm.reset();
});

// Projects Section
const projectSection = document.getElementById("Projects");
const projectList = projectSection.querySelector("ul");

// Fetch GitHub repositories
fetch("https://api.github.com/users/saruj111/repos")
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    const repositories = data;
    const excludedProjects = [
      "Music-api-project",
      "saruj111",
      "SAruj_JSIntro-26.4",
      "TensorFlow",
      "Test",
    ];

    for (let i = 0; i < repositories.length; i++) {
      if (excludedProjects.includes(repositories[i].name)) {
        continue;
      }
      const project = document.createElement("li");
      project.innerText = repositories[i].name;
      projectList.appendChild(project);
    }
  })
  .catch((error) => {
    console.error("Error fetching repositories:", error);

    const errorMessage = document.createElement("li");
    errorMessage.innerText =
      "Unable to load GitHub repositories at this time.";
    projectList.appendChild(errorMessage);
  });
