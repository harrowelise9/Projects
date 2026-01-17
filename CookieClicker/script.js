var Counter = 0
var uppby = 1
const Clicker = document.getElementById("cookie1")
const NumberText = document.getElementById("number")

Clicker.addEventListener('click', function() {
  console.log("Clicked")
  click()
})
function click() {
  Counter += uppby
  updateText()
}
function updateText() {
  NumberText.innerText = Counter
}