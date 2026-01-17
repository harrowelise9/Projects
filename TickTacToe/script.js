const boxes = [...document.querySelectorAll(".box")]
var turn1 = true
const heading = document.getElementById("heading")
const turn = document.getElementById("turn")
const winningpatterns = [[0, 1, 2], [0, 3, 6], [2, 4, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [3, 4, 5], [6, 7, 8]]
const winnerText= document.getElementById("winner")
boxes.forEach((item) => {
  item.addEventListener('click', function() {
    console.log("button clicked")
    if (turn1) {
      item.innerText = "O"
      turn.innerText = "Turn: X"
      item.disabled = true
      turn1 = false
      checkWinners()
    } else if (turn1 === false) {
      item.innerText = "X"
      turn1 = true
      turn.innerText = "Turn: O"
      item.disabled = true
       checkWinners()
    }
  })
})
function checkWinners() {
  let hasWon = false
  for (let pattern of winningpatterns) {
    let box1value = boxes[pattern[0]].innerText
    let box2value = boxes[pattern[1]].innerText
    let box3value = boxes[pattern[2]].innerText
    if (box1value != "" && box2value != "" && box3value != "" && box1value === box2value && box2value === box3value) {
      winnerText.innerText="You Won!"
      boxes.style.opacity="0.3"
    }
  }
}