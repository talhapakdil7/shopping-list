const shoppinglist = document.querySelector(".shopping-list");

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

loaditems();

function createitemlist(item) {
  // checkbox

  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = item.completed;
  input.classList.add("form-check-input");

  //div

  const div = document.createElement("div");
  div.classList.add("item-name");
  div.textContent = item.name;

  //i
  const deleteicon = document.createElement("i");
  deleteicon.className = "fs-3 bi bi-x text-danger delete-icon";
  //li

  const li = document.createElement("li");

  li.classList.add("border", "rounded", "p-3", "mb-1");

  li.appendChild(input);
  li.appendChild(div);
  li.appendChild(deleteicon);

  return li;
}

//  <li class="border rounded p-3 mb-1">
//           <input type="checkbox" class="form-check-input" />
//           <div class="item-name">item</div>
//           <i class="fs-3 bi bi-x text-danger delete-icon"></i>
//         </li>
