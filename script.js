const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Selecionar todos os heroes
const heroList = document.querySelectorAll(".hero");

const total = heroList.length;

let controller = 0;

const mostrar = () => {

   
    heroList[controller].classList.remove("ative");

       controller++;

   
    if (controller >= total) {
        controller = 0;
    }

   
    heroList[controller].classList.add("ative");

};


if (total > 1) {
    setInterval(mostrar, 8000);
}