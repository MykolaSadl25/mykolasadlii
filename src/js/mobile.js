const openBtnRef = document.querySelector(".header__burger");
const closeBtnRef = document.querySelector(".mobile__close");
const mobileRef = document.querySelector(".mobile")

openBtnRef.addEventListener("click",openMobile)

closeBtnRef.addEventListener("click", closeMobile)

function openMobile(){
    mobileRef.classList.remove("is-hidden") 
}

function closeMobile(){
    mobileRef.classList.add("is-hidden") 
}