(function () {
  const start = document.querySelector(".start");
  const stop = document.querySelector(".stop");
  const reset = document.querySelector(".reset");

  const hour = document.querySelector(".hour");
  const min = document.querySelector(".minute");
  const sec = document.querySelector(".second");
  let countdouwn;
  start.addEventListener("click", () => {
    // edge case
    if (hour.value == 0 && min.value == 0 && sec.value == 0) return;
    startTimer();
  });
  stop.addEventListener("click", () => {
    stopTimer();
  });
  reset.addEventListener("click", () => {
    hour.value = "";
    min.value = "";
    sec.value = "";
    window.clearInterval(countdouwn);
  });
  function startTimer() {
    console.log("start timer");
    countdouwn = setInterval(() => {
      timer();
    }, 1000);
  }
  function stopTimer() {
    console.log("stop timer");
    window.clearInterval(countdouwn);
  }
  function timer() {
    // edge case
    if (sec.value > 60) {
      min.value++;
      sec.value = parseInt(sec.value) - 59;
    }
    if (min.value > 60) {
      hour.value++;
      min.value = parseInt(min.value) - 59;
    }
    if (hour.value == 0 && min.value == 0 && sec.value == 0) {
      hour.value = "";
      min.value = "";
      sec.value = "";
      stopTimer();
    } else if (sec.value != 0) {
      sec.value = `${sec.value <= 10 ? "0" : ""}${sec.value - 1}`;
    } else if (min.value != 0 && sec.value == 0) {
      sec.value = 59;
      min.value = `${min.value <= 10 ? "0" : ""}${min.value - 1}`;
    } else if (hour.value != 0 && min.value == 0) {
      min.value = 60;
      hour.value = `${hour.value <= 10 ? "0" : ""}${hour.value - 1}`;
    }
  }
  // clean up
  window.clearInterval(countdouwn);
})();
