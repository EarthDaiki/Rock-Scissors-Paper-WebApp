const handData = {
    ROCK: { value: "rock", label: "ROCK" },
    SCISSORS: { value: "scissors", label: "SCISSORS" },
    PAPER: { value: "paper", label: "PAPER" }
};

const result = {
    WIN: "win",
    LOSE: "lose",
    DRAW: "draw"
};

const record = {
    WIN: 0,
    LOSE: 0,
    DRAW: 0,
    GAMECOUNT: 0,
    WINRATE: 0
}

displayRecord();

function start() {
    document.getElementById("startBtn").hidden = true;

    displayMessage("Rock Scissors Paper 1! 2! 3!");
    displayHand();
}

function displayMessage(message = "") {
    const messageContainer = document.getElementById("messageContainer");
    messageContainer.innerHTML = `${message}<br>`;
}

function displayRecord() {
    const gameCount = document.getElementById("gameCount");
    gameCount.textContent = `${record.GAMECOUNT}`;
    const winRate = document.getElementById("winRate");
    winRate.textContent = `${record.WINRATE.toFixed(2)}%`;
    const win = document.getElementById("win");
    win.textContent = `${record.WIN}`;
    const lose = document.getElementById("lose");
    lose.textContent = `${record.LOSE}`;
    const draw = document.getElementById("draw");
    draw.textContent = `${record.DRAW}`;
}

function displayHand() {
    const handButtonContainer = document.getElementById("handButtonContainer");

    for (const handKey in handData) {
        makeHandButton(handKey, handButtonContainer);
    }

}

function makeHandButton(userHandKey, handButtonContainer) {
    const handButton = document.createElement("button");

    handButton.textContent = handData[userHandKey].label;

    handButton.className = "btn btn-outline-light btn-lg shadow";

    handButton.style.width = "180px";
    handButton.style.height = "70px";

    handButton.onclick = function () {
        const userHandValue = handData[userHandKey].value;
        const cpuHandValue = cpuHand();

        const gameResult = evaluate(userHandValue, cpuHandValue);

        if (gameResult === "draw") {
            displayMessage("It's draw! 1!, 2!, 3!");
            record.DRAW++;
            // update draw count.
            displayRecord();
        } else {
            gameEnd(userHandValue, cpuHandValue, gameResult);
        }
    };

    handButtonContainer.appendChild(handButton);
}

function cpuHand() {
    const hands = Object.values(handData);
    const randomIndex = Math.floor(Math.random() * hands.length);

    return hands[randomIndex].value;
}

function evaluate(userHandValue, cpuHandValue) {
    if (userHandValue === cpuHandValue) {
        return result.DRAW;
    }

    if (
        userHandValue === handData.ROCK.value &&
        cpuHandValue === handData.SCISSORS.value ||

        userHandValue === handData.SCISSORS.value &&
        cpuHandValue === handData.PAPER.value ||

        userHandValue === handData.PAPER.value &&
        cpuHandValue === handData.ROCK.value
    ) {
        return result.WIN;
    }

    return result.LOSE;
}

function winRate() {
    record.WINRATE = (record.WIN / record.GAMECOUNT) * 100;
}

function gameEnd(userHandValue, cpuHandValue, gameResult) {
    record.GAMECOUNT++;

    if (gameResult === result.WIN) {
        record.WIN++;
    }
    else if (gameResult === result.LOSE) {
        record.LOSE++;
    }
    else {
        record.DRAW++;
    }

    winRate();

    displayRecord();

    displayResult(userHandValue, cpuHandValue, gameResult);

    document.getElementById("handButtonContainer").innerHTML = "";
    document.getElementById("tryAgainBtn").hidden = false;
}

function displayResult(userHandValue, cpuHandValue, gameResult) {
    displayMessage(
        `You: ${getLabel(userHandValue)}<br>
         CPU: ${getLabel(cpuHandValue)}<br>
         Result: ${gameResult}`
    );
}

function getLabel(value) {
    for (const handKey in handData) {
        if (handData[handKey].value === value) {
            return handData[handKey].label;
        }
    }

    return "";
}

function tryAgain() {
    document.getElementById("startBtn").hidden = false;
    document.getElementById("tryAgainBtn").hidden = true;
    document.getElementById("messageContainer").innerHTML = "";
    document.getElementById("handButtonContainer").innerHTML = "";
}
