let applications = [
  { company: "PayPal", role: "AI/ML Engineer", status: "Applied" },
  { company: "ClearTax", role: "Integration Intern", status: "Applied" },
  { company: "TrueFoundry", role: "Backend Intern", status: "Applied" },
  { company: "Google", role: "Software Engineer", status: "Applied" }
];

const list = document.querySelector("#app-list");

const saved = localStorage.getItem("applications");
if (saved) {
  applications = JSON.parse(saved);
}

function saveApplications() {
  localStorage.setItem("applications", JSON.stringify(applications));
}

function renderApplications() {
  list.innerHTML = "";
  applications.forEach(function (app, index) {
    const card = document.createElement("div");
    card.textContent = app.company + " — " + app.role + " (" + app.status + ") ";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      applications.splice(index, 1);
      saveApplications();
      renderApplications();
    });

    card.appendChild(deleteBtn);
    list.appendChild(card);
  });
}

renderApplications();

const form = document.querySelector("#add-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const company = document.querySelector("#company").value;
  const role = document.querySelector("#role").value;

  applications.push({ company: company, role: role, status: "Applied" });
  saveApplications();
  renderApplications();
  form.reset();
});