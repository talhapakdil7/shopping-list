const shoppinglist = document.querySelector(".shopping-list");
const shoppingForm = document.querySelector(".shopping-form");
const filterButtons = document.querySelectorAll(".filter-buttons button");

document.addEventListener("DOMContentLoaded", function () {
  loaditems();
  shoppingForm.addEventListener("submit", handleFormSubmit);

  for (let button of filterButtons) {
    button.addEventListener("click", handleFilterSelection);
  }
});

function handleFormSubmit(e) {
  e.preventDefault();
  const input2 = document.getElementById("item");

  if (input2.value.trim().length === 0) {
    alert("yeni deger gir");
    return;
  }
  additem(input2);

  console.log(input2.value);
}

function additem(input) {
  const newItem = createitemlist({
    id: getId(),
    name: input.value,
    completed: false,
  });

  shoppinglist.prepend(newItem);
  console.log(getId());
}

function getId() {
  return Date.now().toString();
}

function loaditems() {
  const items = [
    { id: 1, name: "yumurta", completed: false },
    { id: 2, name: "zeytin", completed: true },
    { id: 3, name: "yumurta", completed: false },
  ];

  shoppinglist.innerHTML = "";

  for (let item of items) {
    const li = createitemlist(item);
    shoppinglist.appendChild(li);
  }
}

function sign(e) {
  const li = e.target.parentElement;
  li.toggleAttribute("item-completed", item.completed);
  console.log(e.target.parentElement);
}

function createitemlist(item) {
  // checkbox

  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = item.completed;
  input.classList.add("form-check-input");
  input.addEventListener("change", sign);

  //div

  const div = document.createElement("div");
  div.classList.add("item-name");
  div.textContent = item.name;
  div.addEventListener("click", openEditmode);
  div.addEventListener("blur", closeEditMode);

  //i
  const deleteicon = document.createElement("i");
  deleteicon.className = "fs-3 bi bi-x text-danger delete-icon";
  deleteicon.addEventListener("click", removeItem);
  //li

  const li = document.createElement("li");
  li.toggleAttribute("item-completed", item.completed);

  li.classList.add("border", "rounded", "p-2", "mb-1");

  li.appendChild(input);
  li.appendChild(div);
  li.appendChild(deleteicon);

  return li;
}

function removeItem(e) {
  const li = e.target.parentElement;
  console.log(e.target.parentElement);
  shoppinglist.removeChild(li);
}

function openEditmode(e) {
  const li = e.target.parentElement;

  console.log(li);

  if (li.hasAttribute("item-completed") == false) {
    e.target.contentEditable = true;
  }
}

function closeEditMode(e) {
  e.target.contentEditable = false;
}

function handleFilterSelection() {}
