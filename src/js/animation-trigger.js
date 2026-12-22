const skillsSection = document.querySelector("#skills");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillsSection.classList.add("active");
      observer.unobserve(entry.target); 
    }
  });
}, {
  threshold: 0.3
});

observer.observe(skillsSection);