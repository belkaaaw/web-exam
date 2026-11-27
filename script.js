let counter = 0;

const count = document.getElementById("counter");
const incbtn = document.getElementById("increase");
const resetbtn = document.getElementById("reset");

incbtn.addEventListener("click", () => {
    counter++;
    count.textContent = counter;
});

resetbtn.addEventListener("click", () => {
    counter = 0;
    count.textContent = counter;
});