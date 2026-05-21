const btn = document.getElementById("done")
const dot = document.getElementById("iqq")

btn.addEventListener("click", function () {
    let game = document.getElementById("letter").value;
    dot.innerHTML = game.length;
})