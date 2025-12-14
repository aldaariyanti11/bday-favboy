function nextStep(current) {
    document.getElementById("step" + current).classList.remove("active");
    document.getElementById("step" + (current + 1)).classList.add("active");
}

/* HEART EFFECT */
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (6 + Math.random() * 4) + "s";
    document.getElementById("hearts").appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 700);
