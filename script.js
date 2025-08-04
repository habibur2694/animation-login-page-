const btn = document.querySelector(".animated-btn");

btn.addEventListener("click", () => {
  btn.innerText = "Clicked!";
  setTimeout(() => {
    btn.innerText = "Click Me";
  }, 1000);
});
