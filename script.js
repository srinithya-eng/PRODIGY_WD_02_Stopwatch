
let startTime;
let elapsedTime = 0;
let timer = null;

function startStopwatch() {

    if (timer !== null) {
        return;
    }

    startTime = Date.now() - elapsedTime;

    timer = setInterval(function () {

        elapsedTime = Date.now() - startTime;

        let totalSeconds = Math.floor(elapsedTime / 1000);

        let hours = Math.floor(totalSeconds / 3600);
        let minutes = Math.floor((totalSeconds % 3600) / 60);
        let seconds = totalSeconds % 60;

        document.getElementById("display").innerHTML =
            String(hours).padStart(2, "0") + ":" +
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

    }, 100);

}

function pauseStopwatch() {
    clearInterval(timer);
    timer = null;
}

function resetStopwatch() {

    clearInterval(timer);
    timer = null;
    elapsedTime = 0;

    document.getElementById("display").innerHTML = "00:00:00";
    document.getElementById("laps").innerHTML = "";
}

function recordLap() {

    let lapTime = document.getElementById("display").innerText;

    let li = document.createElement("li");
    li.innerText = lapTime;

    document.getElementById("laps").appendChild(li);
}