let minutes = 25;
let seconds = 0;
let interval = null;

const minutesDisplay = document.getElementById("minutes");
const secondsDisplay = document.getElementById("seconds");
const statusText = document.getElementById("status");

function updateDisplay(){
    minutesDisplay.textContent = String(minutes).padStart(2,'0');
    secondsDisplay.textContent = String(seconds).padStart(2,'0');
}

function startTimer(){
    if(interval) return;
    statusText.textContent = "Timer running ⏳";
    interval = setInterval(() => {
        if(seconds === 0){
            if(minutes === 0){
                clearInterval(interval);
                interval = null;
                statusText.textContent = "Time's up! 🎉";
                alert("Session completed!");
                return;
            }
            minutes--;
            seconds = 59;
        } else {
            seconds--;
        }
        updateDisplay();
    },1000);
}

function pauseTimer(){
    clearInterval(interval);
    interval = null;
    statusText.textContent = "Paused ⏸";
}

function resetTimer(){
    clearInterval(interval);
    interval = null;
    minutes = 25;
    seconds = 0;
    statusText.textContent = "Reset complete 🔄";
    updateDisplay();
}

function setMode(min){
    clearInterval(interval);
    interval = null;
    minutes = min;
    seconds = 0;
    statusText.textContent = min === 25 ? "Work mode 💼" : "Break time ☕";
    updateDisplay();
}

updateDisplay();
