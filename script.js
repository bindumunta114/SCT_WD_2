const display =
document.getElementById("display");

const startBtn =
document.getElementById("startBtn");

const pauseBtn =
document.getElementById("pauseBtn");

const resetBtn =
document.getElementById("resetBtn");

const lapBtn =
document.getElementById("lapBtn");

const laps =
document.getElementById("laps");

let seconds = 0;

let minutes = 0;

let hours = 0;

let timer = null;

let lapCount = 1;

function updateDisplay(){

    let h =
    String(hours).padStart(2,'0');

    let m =
    String(minutes).padStart(2,'0');

    let s =
    String(seconds).padStart(2,'0');

    display.textContent =
    `${h}:${m}:${s}`;
}

function startWatch(){

    if(timer !== null)
        return;

    timer = setInterval(() => {

        seconds++;

        if(seconds === 60){

            seconds = 0;
            minutes++;
        }

        if(minutes === 60){

            minutes = 0;
            hours++;
        }

        updateDisplay();

    },1000);
}

function pauseWatch(){

    clearInterval(timer);

    timer = null;
}

function resetWatch(){

    clearInterval(timer);

    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    lapCount = 1;

    updateDisplay();

    laps.innerHTML = "";
}

function addLap(){

    if(
        hours === 0 &&
        minutes === 0 &&
        seconds === 0
    ){
        return;
    }

    const li =
    document.createElement("li");

    li.textContent =
    `Lap ${lapCount} - ${display.textContent}`;

    laps.appendChild(li);

    lapCount++;
}

startBtn.addEventListener(
    "click",
    startWatch
);

pauseBtn.addEventListener(
    "click",
    pauseWatch
);

resetBtn.addEventListener(
    "click",
    resetWatch
);

lapBtn.addEventListener(
    "click",
    addLap
);