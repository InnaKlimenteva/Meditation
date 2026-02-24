

const myVideo = document.querySelector('#myVideo');
const myAudio = document.querySelector('#player');
const button = document.querySelector('#myButton');
const countdown = document.querySelector('#countdown');

const timer = 5; // минут
let amountTime = timer * 60;
let timerID = null;
let isRunning = false;


// Видео запускается сразу
myVideo.play();


function calculateTime() {
    let minutes = Math.floor(amountTime / 60);
    let seconds = amountTime % 60;

    if (seconds < 10) {
        seconds = '0' + seconds;
    }

    countdown.textContent = `${minutes}:${seconds}`;
    amountTime--;

    if (amountTime < 0) {
        stopAll();
    }
}


function startTimer() {
    timerID = setInterval(calculateTime, 1000);
}


function stopTimer() {
    clearInterval(timerID);
    timerID = null;
}


function stopAll() {
    stopTimer();
    myAudio.pause();
    isRunning = false;
}


// КНОПКА
button.addEventListener('click', function () {

    if (!isRunning) {
        // ▶ старт
        myAudio.play();
        startTimer();
        isRunning = true;

    } else {
        // ⏸ стоп
        stopAll();
    }

});

    
    
   
   
    

