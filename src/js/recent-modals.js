document.addEventListener("DOMContentLoaded",()=>{
const btnOpenRef = document.querySelectorAll(".recent__btn");
const bodyRef = document.body;

btnOpenRef.forEach(btn => {
  btn.addEventListener("click", () => {
    const modalId = btn.dataset.modal; 
    const backdrop = document.querySelector(`.backdrop[data-modal="${modalId}"]`);
    if (!backdrop) return;

    backdrop.classList.remove("is-hidden");
  });
});

document.addEventListener("click", (e) => {
  if (e.target.closest(".modal__btn") || e.target.classList.contains("backdrop")) {
    const backdrop = e.target.closest(".backdrop");
    if (!backdrop) return;

    backdrop.classList.add("is-hidden");
  }
});
});

window.addEventListener("keydown", (event) => {
  if (event.code === "Escape") {
    const openBackdrop = document.querySelector(".backdrop:not(.is-hidden)");
    if (!openBackdrop) return;

    openBackdrop.classList.add("is-hidden");
  }
});

