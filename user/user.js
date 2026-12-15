const user = [
  {
    user_id: "1",
    employee_number: "1616",
    role_id: "1",
    role: "Super Admin",
    first_name: "Bae",
    middle_name: "",
    last_name: "Suzy",
    suffix: "",
    birthdate: "10-10-1994",
    email_address: "baesuzy@email.com",
    phone_number: "09123456789",
    hashed_password: "********"
  },
  {
    user_id: "2",
    employee_number: "6767",
    role_id: "2",
    role: "Inventory Personnel",
    first_name: "John",
    middle_name: "Doon",
    last_name: "Doe",
    suffix: "III",
    birthdate: "",
    email_address: "juandelacruz@email.com",
    phone_number: "09123456789",
    hashed_password: "********"
  },
];

function renderUser() {
  const table = document.querySelector("table");

  while (table.rows.length > 1) {
    table.deleteRow(1);
  }

  for (let i = 0; i < user.length; i++) {
    const u = user[i];

    let name = u.first_name + " " + u.last_name;
    if (u.suffix !== "" && u.suffix !== "none") {
      name += " " + u.suffix;
    }

    table.innerHTML += `
      <tr>
        <td>${u.user_id}</td>
        <td>${u.employee_number}</td>
        <td>${name}</td>
        <td>${u.email_address}</td>
        <td>${u.role}</td>
        <td><a href="#" onclick="openRole(${i})">EDIT ROLE</a></td>
        <td><a href="user-details.html?id=${u.user_id}">DETAILS</a></td>
      </tr>
    `;
  }
}

function openRole(index) {
  const u = user[index];

  document.querySelector(".role-gui-name").textContent =
    u.first_name + " " + u.last_name + " (Employee No. " + u.employee_number + ")";
  document.querySelector(".role-gui-current").textContent =
    "Current role: " + u.role;

  document.querySelector(".role-gui-select").value = u.role_id;

  document.querySelector(".role-gui-save").onclick = function () {
    saveRole(index);
  };

  document.querySelector(".role-gui-bg").style.display = "flex";
}

function closeRole() {
  document.querySelector(".role-gui-bg").style.display = "none";
}

function saveRole(index) {
  const select = document.querySelector(".role-gui-select");

  user[index].role_id = select.value;
  user[index].role = select.options[select.selectedIndex].text;

  closeRole();
  renderUser();
}

function showDetails() {
  const id = new URLSearchParams(window.location.search).get("id");

  const u = user.find(function (item) {
    return item.user_id === id;
  });

  if (!u) {
    document.querySelector("h1").textContent = "USER NOT FOUND";
    return;
  }

  for (const key in u) {
    const element = document.getElementById(key);
    if (element) {
      if (
        element.tagName === "INPUT" ||
        element.tagName === "SELECT" ||
        element.tagName === "TEXTAREA"
      ) {
        element.value = u[key];
      } else {
        element.textContent = u[key];
      }
    }
  }
}

function goBack() {
  window.location.href = "user.html";
}

function init() {
  if (document.querySelector("table")) {
    renderUser();
  }
  if (document.getElementById("user_id")) {
    showDetails();
  }
}

window.onload = init;

function createUser() {
  window.open("user-create.html", "_self");
}

function toEdit() {
  const id = new URLSearchParams(window.location.search).get("id");
  window.location.href = "user-edit.html?id=" + id;
}

function backToDetails() {
  const id = new URLSearchParams(window.location.search).get("id");
  window.location.href = "user-details.html?id=" + id;
}

function openSuppliers() {
  window.open("../supplier/suppliers.html", "_self");
}

function openBrand() {
  window.open("../brand/brands.html", "_self");
}

function openResetPassword() {
  const id = new URLSearchParams(window.location.search).get("id");
  const u = user.find(function (item) {
    return item.user_id === id;
  });

  document.querySelector(".role-gui-name").textContent =
    u.first_name + " " + u.last_name + " (Employee No. " + u.employee_number + ")";

  document.querySelector(".role-gui-new").value = "";
  document.querySelector(".role-gui-retype").value = "";
  document.querySelector(".role-gui-error").textContent = "";

  document.querySelector(".role-gui-bg").style.display = "flex";
}

function closePassword() {
  document.querySelector(".role-gui-bg").style.display = "none";
}

function savePassword() {
  const newPassword = document.querySelector(".role-gui-new").value;
  const retype = document.querySelector(".role-gui-retype").value;
  const error = document.querySelector(".role-gui-error");

  if (newPassword === "") {
    error.textContent = "Enter a new password.";
    return;
  }
  if (newPassword !== retype) {
    error.textContent = "The passwords do not match.";
    return;
  }

  alert("Password changed successfully.");
  closePassword();
}

function openUserManagement(){
    window.open("user.html", "_self")
}

function openSearch(){
    window.open("user-search.html", "_self")
}

function openMedicalConsumables(){
    window.open("../medc/medical-consumables.html", "_self")
}

function openNonMedicalConsumables(){
    window.open("../nonmedc/nonmedical-consumables.html", "_self")
}

function openDashboard(){
    window.open("../dashboard/dashboard.html", "_self")
}