const slider = document.querySelector(".movie-slider");

const nextBtn = document.querySelector(".right");

const prevBtn = document.querySelector(".left");

nextBtn.addEventListener("click", () => {
    slider.scrollBy({
        left: 450,
        behavior: "smooth"
    });
});

prevBtn.addEventListener("click", () => {
    slider.scrollBy({
        left: -450,
        behavior: "smooth"
    });
});
// FAQ Accordion

const questions = document.querySelectorAll(".question");

questions.forEach((question) => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        answer.classList.toggle("show");

        const icon = question.querySelector("span");

        if(answer.classList.contains("show")){
            icon.innerHTML = "×";
        }else{
            icon.innerHTML = "+";
        }

    });

});

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    // 2 second baad loader hide
    setTimeout(() => {

        loader.classList.add("hide");

        // 800ms baad loader remove
        setTimeout(() => {
            loader.style.display = "none";
        }, 800);

    }, 2000);

}); 
const heroBtn = document.getElementById("heroStartBtn");
const heroEmail = document.getElementById("heroEmail");

heroBtn.addEventListener("click", function () {

    if (!heroEmail.checkValidity()) {
        heroEmail.reportValidity();
        return;
    }

    alert("🎉 Welcome to Netflix!\n\nThanks for signing up.\n\nThis is a Netflix Clone created by Sarika.\n\nEnjoy exploring the website! ❤️");

});