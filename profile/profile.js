const user = [
  {
    user_id: "1",
    employee_number: "1616",
    role_id: "1",
    first_name: "Bae",
    middle_name: "",
    last_name: "Suzy",
    suffix: "",
    birthdate: "10-10-1994",
    email_address: "baesuzy@email.com",
    phone_number: "09123456789",
    hashed_password: "********"
  },
];

function getRoleName(roleId) {
  if (roleId == "1") {
    return "Super Admin";
  } else if (roleId == "2") {
    return "Inventory Personnel";
  }
  return "Disabled Accounts";
}

function showDetails() {
  const u = user[0];

  document.getElementById("user_id").textContent = u.user_id;
  document.getElementById("employee_number").textContent = u.employee_number;
  document.getElementById("role").textContent = getRoleName(u.role_id);
  document.getElementById("first_name").textContent = u.first_name;
  document.getElementById("middle_name").textContent = u.middle_name;
  document.getElementById("last_name").textContent = u.last_name;
  document.getElementById("suffix").textContent = u.suffix;
  document.getElementById("birthdate").textContent = u.birthdate;
  document.getElementById("email_address").textContent = u.email_address;
  document.getElementById("phone_number").textContent = u.phone_number;
}

function toInputDate(text) {
  if (text === "") {
    return "";
  }
  const parts = text.split("-");
  return parts[2] + "-" + parts[0] + "-" + parts[1];
}

function fromInputDate(text) {
  if (text === "") {
    return "";
  }
  const parts = text.split("-");
  return parts[1] + "-" + parts[2] + "-" + parts[0];
}

function showEdit() {
  const u = user[0];

  document.getElementById("user_id").textContent = u.user_id;
  document.getElementById("employee_number").value = u.employee_number;
  document.getElementById("role").value = getRoleName(u.role_id);
  document.getElementById("first_name").value = u.first_name;
  document.getElementById("middle_name").value = u.middle_name;
  document.getElementById("last_name").value = u.last_name;
  document.getElementById("suffix").value = u.suffix;
  document.getElementById("birthdate").value = toInputDate(u.birthdate);
  document.getElementById("email_address").value = u.email_address;
  document.getElementById("phone_number").value = u.phone_number;
}

function saveProfile() {
  const error = document.querySelector(".edit-profile-error");

  const first = document.getElementById("first_name").value.trim();
  const last = document.getElementById("last_name").value.trim();
  const email = document.getElementById("email_address").value.trim();
  const phone = document.getElementById("phone_number").value.trim();

  if (first === "" || last === "") {
    error.textContent = "First name and last name are required.";
    return;
  }
  if (email.indexOf("@") === -1) {
    error.textContent = "Enter a valid email address.";
    return;
  }
  if (phone === "") {
    error.textContent = "Phone number is required.";
    return;
  }

  error.textContent = "";

  const u = user[0];
  u.first_name = first;
  u.middle_name = document.getElementById("middle_name").value.trim();
  u.last_name = last;
  u.suffix = document.getElementById("suffix").value.trim();
  u.birthdate = fromInputDate(document.getElementById("birthdate").value);
  u.email_address = email;
  u.phone_number = phone;

  alert("Profile updated successfully.");
  openProfile();
}

function goBack() {
  window.history.back();
}

function openProfile() {
  window.open("profile.html", "_self");
}

function openEditProfile() {
  window.open("profile-edit.html", "_self");
}

function openSuppliers() {
  window.open("../supplier/suppliers.html", "_self");
}

function openBrand() {
  window.open("../brand/brands.html", "_self");
}

function openUserManagement() {
  window.open("../user/user.html", "_self");
}

function openNonMedicalConsumables(){
    window.open("../nonmedc/nonmedical-consumables.html", "_self")
}

function openMedicalConsumables(){
    window.open("../medc/medical-consumables.html", "_self")
}

function init() {
  if (document.querySelector(".edit-profile")) {
    showEdit();
  } else {
    showDetails();
  }
}

function editProfile(){
    window.open("profile-edit.html", "_self")
}

window.onload = init;

function openChangePassword() {
  const u = user[0];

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