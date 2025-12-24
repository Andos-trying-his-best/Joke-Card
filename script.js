let eggplant = "eggplant!";
const Cardclick = document.getElementById("CardClick");
const Cardarea = document.getElementById("area");
const CardImage = document.getElementById("CardImage");

Cardclick.addEventListener("click", () =>{
        Cardarea.textContent = eggplant;
        CardImage.src = "eggplant.avif";
});
