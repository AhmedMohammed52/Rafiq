// -----------------=> Switching Tabs Script ------------------------

let subLis = document.querySelectorAll(".sub-head ul li a");
let timerBox = document.querySelectorAll(".timer-box");

subLis.forEach((li, index) => {
  li.addEventListener("click", () => {
    subLis.forEach((li) => {
      li.classList.remove("active");
    });
    li.classList.add("active");

    timerBox.forEach((box) => {
      box.classList.remove("active");
    });
    timerBox[index].classList.add("active");
  });
});

// ------------------------- => Timer Box Script --------------------------------

const timerElement = document.getElementById("quarter");
const secondeTimer = document.getElementById("five-minutes");
const startButton = document.getElementById("startBtn");
const startButtonTwo = document.getElementById("startBtnTwo");

let countdown;

startButton.addEventListener("click", () => {
  let totalSeconds = 25 * 60; // 25 minutes in seconds

  clearInterval(countdown);

  countdown = setInterval(() => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    timerElement.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;

    // Check if time has reached 0
    if (totalSeconds <= 0) {
      clearInterval(countdown);
    } else {
      totalSeconds--;
    }
  }, 1000);
});

startButtonTwo.addEventListener("click", () => {
  let shortBreak = 5 * 60;

  clearInterval(countdown);

  countdown = setInterval(() => {
    const shortBreakMinutes = Math.floor(shortBreak / 60);
    const shortBreakSeconds = shortBreak % 60;

    secondeTimer.textContent = `${shortBreakMinutes
      .toString()
      .padStart(2, "0")}:${shortBreakSeconds.toString().padStart(2, "0")}`;

    // Check if time has reached 0

    if (shortBreak <= 0) {
      clearInterval(countdown);
    } else {
      shortBreak--;
    }
  }, 1000);
});

let lastTimerElement = document.getElementById("timer");
let LastStartButton = document.getElementById("startButton");
let stopButton = document.getElementById("stopButton");

let timerInterval;
let timeLeft = 15 * 60; 
let isRunning = false; 

function formatTime(seconds) {
  let minutes = Math.floor(seconds / 60);
  let secs = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// Function to update the timer display
function updateTimerDisplay() {
  lastTimerElement.textContent = formatTime(timeLeft);
}

// Function to start the timer
function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        isRunning = false;
      }
    }, 1000);
  }
}

function stopTimer() {
  clearInterval(timerInterval);
  isRunning = false;
}

LastStartButton.addEventListener("click", startTimer);
stopButton.addEventListener("click", stopTimer);

updateTimerDisplay();

// ---------------=> To Do List Script -----------------------------

let container = document.querySelector(".content");
let form = document.querySelector(".form");
let btn = document.querySelector(".add");
let task = document.querySelector(".tasks");

btn.onclick = function () {
  let input = document.querySelector("input");

  if (input.value !== "") {
    let box = document.createElement("div");
    box.className = "box";
    box.onclick = function () {
      box.style.backgroundColor = "#ccdcdc";
    };

    let para = document.createElement("p");
    para.className = "para";
    para.innerHTML = input.value;
    input.value = "";

    let deletBtn = document.createElement("i");
    deletBtn.className = "fa-solid fa-trash-arrow-up";
    deletBtn.id = "deletBtn";

    let spanOfDate = document.createElement("span");
    spanOfDate.className = "span";
    const currentDate = new Date();
    const day = currentDate.getDate();
    const month = currentDate.getMonth() + 1;
    const year = currentDate.getFullYear();
    const formattedDate = `${day}/${month}/${year}`;
    spanOfDate.innerHTML = formattedDate;

    deletBtn.onclick = function () {
      box.style.backgroundColor = "#ff0000ac";
      alert("Are You Sure ...?");
      box.remove();
    };

    task.appendChild(box);
    box.appendChild(para);
    box.appendChild(deletBtn);
    para.appendChild(spanOfDate);
  }
  console.log(task.innerHTML);
  saveData(task.innerHTML);
};

function saveData(data) {
  localStorage.setItem("data", data);
}
function showData() {
  task.innerHTML = localStorage.getItem("data");
}
showData();



// -----------------------=> User Name Script ----------------------

const name = localStorage.getItem('userName'); // Retrieve the name
if (EngName) {
    document.getElementById('userName').textContent = `Hello, ${EngName}!`;
} else {
    document.getElementById('userName').textContent = "Hello, Guest!";
}