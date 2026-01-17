const initialdata = [
  {
    "name": "Taylor Swift",
    "Hint": "She recently got engaged",
    "image": "pictures/Taylor-Swift.jpeg"
  },
  {
    "name": "Logan Paul",
    "Hint": "Boxer+Prime",
    "image": "pictures/Logan-Paul.webp"
  },
  {
    "name": "Nidal Wonder",
    "Hint": "Salish Matter's Friend",
    "image": "pictures/nidail.jpeg"
  },
  {
    "name": "Rihanna",
    "Hint": "Fenti+ Diamond",
    "image": "pictures/rihanna.webp",
  },
  {
    "name": "Jenna Ortega",
    "Hint": "Wednesday",
    "image": "pictures/jenna.jpeg"
  },
  {
    "name": "Margo Robbie",
    "Hint": "Barbie",
    "image": "pictures/margo .jpeg"
  },
  {
    "name": "Meg Donnelly",
    "Hint": "Zombies",
    "image": "pictures/meg.jpeg"
  },
  {
    "name": "Simon Cowell",
    "Hint": "AGT Judge",
    "image": "pictures/simon.jpeg"
  },
  {
    "name": "Miley Cyrus",
    "Hint": "Hannah Montana and Flowers(song)",
    "image": "pictures/miley.jpeg",
  },
  {
    "name": "Julia Roberts",
    "Hint": "Auggies Mum in Wonder",
    "image": "pictures/julia.jpeg",
  },
  {
    "name": "Kim Kardashian",
    "Hint": "A Kardashian (KK(initials))",
    "image": "pictures/kim.jpeg"
  },
  {
    "name": "Simone Biles",
    "Hint": "Olympian Gymnastics GOAT",
    "image": "pictures/simone.webp"
  },
  {
    "name": "Rose",
    "Hint": "APT and Blackpink",
    "image": "pictures/rose.jpeg"
  },
  {
    "name": "Rowan Atkinson",
    "Hint": "Mr Bean and Johnny English",
    "image": "pictures/rowan.jpeg"
  },
  {
    "name": "Dwayne Johnson",
    "Hint": "The Rock",
    "image": "pictures/throck.webp"
  },
];
let currentQuestion = 0;

const inputAnswer = document.getElementById("guess-input")
const image = document.getElementById("person-image");
let score = 0;
let correctAnswer;
let data = initialdata;

window.addEventListener("load", (event) => {
  chooseRandom()
})

function submitGuess() {
  if (inputAnswer.value === "") {
    alert("You must input something!!")
  } else if ((inputAnswer.value).toLowerCase() === (correctAnswer.name).toLowerCase()) {
    document.getElementById("hint").innerText = ""
    score += 1
    document.getElementById("score").innerText = score

    if (data.length === 1) {
      endGame()
    } else {
      data = data.filter(person => person.name !== correctAnswer.name)
      chooseRandom();
      inputAnswer.value = ""
    }

  }
}

function chooseRandom() {
  const randomNumber = Math.floor(Math.random() * data.length);
  correctAnswer = data[randomNumber]

  image.src = correctAnswer.image;
}

function showHint() {
  document.getElementById("hint").innerText = correctAnswer.Hint;
}

function endGame() {
  const mainPage = document.getElementById("main")
  mainPage.style.display = "none"

  const container = document.getElementById("container")
  const scoreText = document.createElement("h1")
  scoreText.innerHTML = `You Got ${score}/${initialdata.length}`;
  container.appendChild(scoreText);
}