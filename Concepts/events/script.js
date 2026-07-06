const div = document.querySelector("div");
const form = document.querySelector("form");
const button = document.querySelector("button");

button.addEventListener(
  "click",
  function () {
    alert("Button");
  }
  // { capture: true }
);
form.addEventListener(
  "click",
  function () {
    alert("Form");
  },
  { capture: true }
);
div.addEventListener("click", function () {
  alert("Div");
});

function fun(event) {
  alert(
    "Current Target  " +
      event.currentTarget.tagName +
      "   " +
      "Target " +
      event.target.tagName
  );
}
