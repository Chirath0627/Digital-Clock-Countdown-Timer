const timeDisplay = document.getElementById("time");
const dateDisplay = document.getElementById("date");

function updateClock() {
  const today = new Date();
  /*const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const paddedNum = today.toString().padStart(2, "0"); mehema wradi*/

  const hoursNum = String(today.getHours()).padStart(2, "0");
  const minutesNum = String(today.getMinutes()).padStart(2, "0");
  const secondsNum = String(today.getSeconds()).padStart(2, "0");

  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayName = days[today.getDay()];
  const monthName = months[today.getMonth()];
  const year = today.getFullYear();

  const formattedTime = `${hoursNum}:${minutesNum}:${secondsNum}`;
  timeDisplay.textContent = formattedTime;

  const formattedDate = `${dayName}, ${monthName} ${today.getDate()}, ${year}`;
  dateDisplay.textContent = formattedDate;
}
updateClock(); // show clock immediately
setInterval(updateClock, 1000); // update every second

// Countdown Timer
const hoursInput = document.getElementById("hours");
const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let totalSeconds = 0;
let countdownInterval;

function startTimer() {
  // Read inputs ONCE when user clicks start
  let hours = parseInt(hoursInput.value) || 0; // default 0 if empty
  let minutes = parseInt(minutesInput.value) || 0;
  let seconds = parseInt(secondsInput.value) || 0;

  //Convert all to total seconds
  totalSeconds = hours * 3600 + minutes * 60 + seconds;

  //Stop any previous interval (if running)
  clearInterval(countdownInterval);

  // Start countdown
  countdownInterval = setInterval(() => {
    if (totalSeconds <= 0) {
      clearInterval(countdownInterval);
      return; // Stop when timer reaches 0
    }

    totalSeconds--;

    //Calculate hours, minutes, seconds from totalSeconds
    let displayHours = Math.floor(totalSeconds / 3600);
    let displayMinutes = Math.floor((totalSeconds % 3600) / 60);
    let displaySeconds = totalSeconds % 60;

    //Update display with two digits
    document.getElementById("output").textContent = `${String(
      displayHours
    ).padStart(2, "0")}:${String(displayMinutes).padStart(2, "0")}:${String(
      displaySeconds
    ).padStart(2, "0")}`;
  }, 1000); // Repeat every second
}

startBtn.addEventListener("click", startTimer);

pauseBtn.addEventListener("click", () => {
  clearInterval(countdownInterval);
});

resetBtn.addEventListener("click", () => {
  clearInterval(countdownInterval);
  totalSeconds = 0;
  document.getElementById("output").textContent = "00:00:00"; // Reset display
});
