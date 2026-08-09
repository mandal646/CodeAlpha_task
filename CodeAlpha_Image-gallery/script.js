let images = document.querySelectorAll(".gallery-item img");

let lightbox = document.querySelector("#lightbox");
let lightboxImg = document.querySelector("#lightbox-img");

let closeBtn = document.querySelector("#close");
let prevBtn = document.querySelector("#prev");
let nextBtn = document.querySelector("#next");

let currentIndex = 0;


// Open image
images.forEach((img, index) => {

    img.addEventListener("click", () => {

        currentIndex = index;

        lightboxImg.src = images[currentIndex].src;

        lightbox.classList.add("active");

    });

});


// Next image
nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    lightboxImg.src = images[currentIndex].src;

});


// Previous image
prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    lightboxImg.src = images[currentIndex].src;

});


// Close lightbox
closeBtn.addEventListener("click", () => {

    lightbox.classList.remove("active");

});


// Click outside image to close
lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {
        lightbox.classList.remove("active");
    }

});