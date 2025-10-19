const coin = document.querySelector(".coin");
const resultText = document.querySelector(".result");
const button = document.getElementById("flip-Btn");
let isFlipping = false;
let currentSide = "heads";

function flipCoin() {
    if (isFlipping) return;
    isFlipping = true;
    
    currentSide = currentSide === "heads" ? "tails" : "heads";
    
    coin.style.transform = currentSide === "tails" ? "rotateY(180deg)" : "rotateY(0deg)";
    
    resultText.textContent = currentSide === "heads" ? "Heads" : "Tails";
    
    setTimeout(() => {
        isFlipping = false;
    }, 1000); 
}

coin.addEventListener("click", flipCoin);
button.addEventListener("click", flipCoin);

resultText.textContent = "Cara";