// Find the controls and the project articles once when the page loads.
const filters = document.querySelector(".filters");
const buttons = filters.querySelectorAll("button");
const projects = document.querySelectorAll(".project");
const count = document.querySelector("#project-count");

function showProjects(selectedButton) {
  const category = selectedButton.dataset.filter;
  let visibleCount = 0;

  // A project stays visible if its category matches or All is selected.
  for (const project of projects) {
    const matches = category === "all" || project.dataset.category === category;
    project.hidden = !matches;

    if (matches) {
      visibleCount++;
    }
  }

  // The same attribute tells screen readers and CSS which button is active.
  for (const button of buttons) {
    button.setAttribute("aria-pressed", button === selectedButton);
  }

  count.textContent = visibleCount + " shown";
}

for (const button of buttons) {
  button.addEventListener("click", function () {
    showProjects(button);
  });
}

// Start on All. With JavaScript disabled, the full gallery remains readable.
showProjects(buttons[0]);
filters.hidden = false;
