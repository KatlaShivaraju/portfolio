const roles = [
  "WEB DEVELOPER",
  "DSA ENTHUSIAST",
  "STUDENT AT SITS"
];

let index = 0;

function changeText() {
  const textElement =
    document.getElementById("changing-text");

  if (textElement) {
    textElement.textContent = roles[index];
    index = (index + 1) % roles.length;
  }
}

setInterval(changeText, 2000);