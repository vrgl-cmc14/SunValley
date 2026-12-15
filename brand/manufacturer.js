const manufacturers = [
  {
    manufacturer_id: "1",
    manufacturer_name: "Unilab"
  },
  {
    manufacturer_id: "2",
    manufacturer_name: "PhilMed Laboratories Inc."
  },
  
];

function renderManufacturers() {
  const table = document.querySelector("table");

  while (table.rows.length > 1) {
    table.deleteRow(1);
  }

  for (let i = 0; i < manufacturers.length; i++) {
    const m = manufacturers[i];

    table.innerHTML += `
      <tr>
        <td>${m.manufacturer_id}</td>
        <td>${m.manufacturer_name}</td>
        <td><a href="manufacturer-details.html?id=${m.manufacturer_id}">DETAILS</a></td>
        <td><a href="#" onclick="deleteManufacturer(${i})">DELETE</a></td>
      </tr>
    `;
  }
}

function showDetails() {
  const id = new URLSearchParams(window.location.search).get("id");

  const m = manufacturers.find(function (item) {
    return item.manufacturer_id === id;
  });

  if (!m) {
    document.querySelector("h1").textContent = "MANUFACTURER NOT FOUND";
    return;
  }

  for (const key in m) {
    const element = document.getElementById(key);
    if (element) {
      if (element.tagName === "INPUT" || element.tagName === "SELECT") {
        element.value = m[key];
      } else {
        element.textContent = m[key];
      }
    }
  }
}

function goBack() {
  window.location.href = "manufacturers.html";
}

function init() {
  if (document.querySelector("table")) {
    renderManufacturers();
  }
  if (document.getElementById("manufacturer_id")) {
    showDetails();
  }
}

window.onload = init;

function createManufacturer(){
    window.open("manufacturer-create.html", "_self");
}

function toEdit() {
  const id = new URLSearchParams(window.location.search).get("id");
  window.location.href = "manufacturer-edit.html?id=" + id;
}

function backToDetails() {
  const id = new URLSearchParams(window.location.search).get("id");
  window.location.href = "manufacturer-details.html?id=" + id;
}

function brands(){
  window.open("brands.html", "_self")
}

function openSuppliers(){
  window.open("../supplier/suppliers.html", "_self");
}

function openSearch(){
  window.open("search-brand-manufacturer.html", "_self")
}

