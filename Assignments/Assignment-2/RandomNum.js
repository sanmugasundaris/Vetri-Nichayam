function computermove() {
    const num = Math.random();
    let result = "";
    if (num < 1 / 3) {
        result = "rock";
    } else if (num < 2 / 3) {
        result = "paper";
    } else {
        result = "scissors";
    }
    return result;
}

function playGame(userMove) {
    const comp = computermove();
    let result = "";

    if (userMove === comp) {
        result = "It's a Tie";
    } else if (
        (userMove === "rock" && comp === "scissors") ||
        (userMove === "paper" && comp === "rock") ||
        (userMove === "scissors" && comp === "paper")
    ) {
        result = "You Win!";
    } else {
        result = "You Lose!";
    }

    document.getElementById("result").textContent = result;
    document.getElementById("computerMove").textContent = `Computer chose ${comp}`;
}

document.getElementById("rockbtn").addEventListener("click", function () {
    playGame("rock");
});
document.getElementById("paperbtn").addEventListener("click", function () {
    playGame("paper");
});
document.getElementById("scissorsbtn").addEventListener("click", function () {
    playGame("scissors");
});
