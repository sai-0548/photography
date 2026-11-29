console.log("Deepak Photography Website Loaded!");

const images = document.querySelectorAll(".gallery-container img");

images.forEach(image => {
    image.addEventListener("click", () => {
        window.open(image.src, "_blank");
    });
});