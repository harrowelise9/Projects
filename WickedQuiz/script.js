const Quizpage = document.getElementById("Quizpage");
const questionElement = document.getElementById("question")
function loadScreen() {
  Quizpage.style.display = "none";
  const resultpage = document.getElementById("resultpage")
  resultpage.style.display = "none";
}

var questions = [
  [
    ["What is Your Role in School?"],
    ["The Beloved Star", "The Misunderstood Rebel", "The Strict Authority Figure"]
  ],
  [
    ["Which Color Suits You?"],
    ["Pink", "Green", "Silver"]
  ],
  [
    ["How Do You Handle Stress?"],
    ["Charm Your Way Out", "Fight Back", "Manipulate the Situation"]
  ],
  [
    ["What’s Your Ideal Weekend?"],
    ["Attending a Grand Party", "Reading or Protesting Injustice", "Scheming for Power"]
  ],
  [
    ["What’s Your Biggest Strength?"],
    ["Popularity and Wit", "Strong Convictions", "Strategic Mind"]
  ],
  [
    ["How Do You Make Decisions?"],
    ["What Makes Me Look Best?", "What’s Right, Not What’s Easy", "What Strengthens My Position"]
  ],
  [
    ["What’s Your Social Media Personality?"],
    ["#Blessed Influencer", "Anonymous Activist", "Power-Player Networking"]
  ]
];

var questionNumber = 0;
var glindascore = 0;
var elphabascore = 0;
var madamemorriblescore = 0;

function start() {
  console.log("Hi")
  document.getElementById("StartButton").style.display = "none";
  Quizpage.style.display = "flex";

  questionElement.innerText = questions[0][0]
  changeAnswer()
}

function changeAnswer() {
  document.getElementById("Button1").innerText = questions[questionNumber][1][0];
  document.getElementById("Button2").innerText = questions[questionNumber][1][1];
  document.getElementById("Button3").innerText = questions[questionNumber][1][2];
}
function changeQuestion() {
  questionElement.innerText = questions[questionNumber][0]
}

function firstButton() {
  glindascore+=1;
  questionNumber+=1;

  if (questionNumber===7) {
    showResult()
  } else {
    changeAnswer();
    changeQuestion()
  }

}
function secondButton() {
 elphabascore+=1;
  questionNumber+=1;

  if (questionNumber===7) {
    showResult()
  } else {
    changeAnswer();
    changeQuestion()
  }
}
function thirdButton() {
  madamemorriblescore+=1;
  questionNumber+=1;

  if (questionNumber===7) {
    showResult()
  } else {
    changeAnswer();
    changeQuestion()
  }
}

function showResult() {
  document.getElementById("Quizpage").style.display="none";
  questionElement.style.display="none";

  document.getElementById("resultpage").style.display="block";

  const highestScore= Math.max(glindascore, elphabascore, madamemorriblescore)
const resultImage= document.getElementById("resultImage")
  const resultText= document.getElementById("resultText")
  
  if (glindascore===highestScore) {
    resultText.innerText= "You resemble Glinda"
    resultImage.src="./glinda.jpeg"
  } else if (elphabascore===highestScore) {
    resultText.innerText= "You resemble Elphaba"
    resultImage.src="./elpie.png"
  }  else if (madamemorriblescore===highestScore) {
    resultText.innerText= "You resemble Madame Morrible"
    resultImage.src="./morrible.webp"}
}