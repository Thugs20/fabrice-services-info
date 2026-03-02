let currentIndex = 0;
let images = [];
let startX = 0;

document.querySelectorAll(".details-images img").forEach((img) => {
    img.addEventListener("click", function () {
        images = Array.from(this.parentElement.querySelectorAll("img"));
        currentIndex = images.indexOf(this);
        openLightbox();
    });
});

function openLightbox() {
    document.getElementById("lightbox").style.display = "block";
    updateImage();
}

function updateImage() {
    document.getElementById("lightbox-img").src = images[currentIndex].src;
    document.getElementById("image-counter").textContent =
        (currentIndex + 1) + " / " + images.length;
}

document.querySelector(".close-lightbox").onclick = function () {
    document.getElementById("lightbox").style.display = "none";
};

document.querySelector(".next").onclick = function () {
    currentIndex = (currentIndex + 1) % images.length;
    updateImage();
};

document.querySelector(".prev").onclick = function () {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage();
};

/* Swipe mobile */
const lightbox = document.getElementById("lightbox");

lightbox.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});

lightbox.addEventListener("touchend", e => {
    let endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) {
        document.querySelector(".next").click();
    }
    if (endX - startX > 50) {
        document.querySelector(".prev").click();
    }
});



