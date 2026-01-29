 function scrollDown() {
  document.getElementById("about").scrollIntoView({
    behavior: "smooth"
  });
}
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    toggleBtn.textContent = "☀️";
  } else {
    toggleBtn.textContent = "🌙";
  }
});
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}
