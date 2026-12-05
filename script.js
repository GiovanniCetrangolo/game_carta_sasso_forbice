
const resultPlayer = document.querySelector("#result_player strong");
const resultComputer = document.querySelector("#result_computer strong");

const playerChoice = document.getElementById("player_choice");
const computerChoice = document.getElementById("computer_choice");
const resultText = document.querySelector(".result");

const buttons = document.querySelectorAll(".buttons button");

const options = ["forbice", "sasso", "carta"];

const choiceMap = {
    scissor: "forbice",
    rock: "sasso",
    paper: "carta"
};

function sceltaComputer() {
    return options[Math.floor(Math.random() * options.length)];
}

function vincitore(player, computer) {
    if (player === computer) return "draw";

    if (
        (player === "sasso" && computer === "forbice") ||
        (player === "carta" && computer === "sasso") ||
        (player === "forbice" && computer === "carta")
    ) {
        return "win";
    }

    return "lose";
}

function aggiornaSchermo(player, computer, result) {

    if (result === "win") {
        resultPlayer.textContent = Number(resultPlayer.textContent) + 1;
    } else if (result === "lose") {
        resultComputer.textContent = Number(resultComputer.textContent) + 1;
    }

    const messages = {
        win: "Hai vinto!",
        lose: "Hai perso!",
        draw: "Pareggio!"
    };

    resultText.textContent = messages[result];

    resultText.className = "result";
    resultText.classList.add(result);

    playerChoice.textContent = player;
    computerChoice.textContent = computer;
}

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        const userChoice = choiceMap[button.id];
        const computerChoice = sceltaComputer();

        const result = vincitore(userChoice, computerChoice);

        aggiornaSchermo(userChoice, computerChoice, result);
    });
});
