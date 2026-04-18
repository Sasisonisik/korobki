const setblock = document.querySelectorAll(".third");

// function onscroll() {
//   console.log(block.getBoundingClientRect().top);
// }

function chek(block) {
  if (block.getBoundingClientRect().top < 200) {
    block.classList.add("marron");
  }
}
function onScroll() {
  setblock.forEach(function (item) {
    chek(item);
  });
}
document.addEventListener("scroll", onScroll);
