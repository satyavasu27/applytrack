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

function renderCounts() {
  const total = applications.length;
  const interviews = applications.filter(function (app) {
    return app.status === "Interview";
  }).length;
  const offers = applications.filter(function (app) {
    return app.status === "Offer";
  }).length;

  document.querySelector("#counts").textContent =
    "Total: " + total + " | Interviews: " + interviews + " | Offers: " + offers;
}

function renderApplications() {
  renderCounts();
  list.innerHTML = "";
  const searchText = document.querySelector("#search").value.toLowerCase();
const filtered = applications.filter(function (app) {
  return app.company.toLowerCase().includes(searchText) ||
         app.role.toLowerCase().includes(searchText);
});
  filtered.forEach(function (app) {
    const card = document.createElement("div");
    card.className="card";
    card.textContent = app.company + " — " + app.role + " ";

    const statusSelect = document.createElement("select");
    ["Applied", "Assessment", "Interview", "Offer", "Rejected"].forEach(function (status) {
      const option = document.createElement("option");
      option.value = status;
      option.textContent = status;
      statusSelect.appendChild(option);
    });
    statusSelect.value = app.status;
    statusSelect.addEventListener("change", function () {
      app.status = statusSelect.value;
      saveApplications();
      renderApplications();
    });
    card.appendChild(statusSelect);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      applications.splice(applications.indexOf(app),1);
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
document.querySelector("#search").addEventListener("input", function () {
  renderApplications();
});