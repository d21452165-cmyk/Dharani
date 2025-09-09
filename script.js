// Greet the visitor when they click the button

function greetUser() {

  alert("Welcome to Dharani's Portfolio!");

}

// Expand/collapse sections

function toggleSection(id) {

  var section = document.getElementById(id);

  if (section.style.display === "none") {

    section.style.display = "block";

  } else {

    section.style.display = "none";

  }

}