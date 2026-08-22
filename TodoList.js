const form = document.querySelector(".head");
const input = document.querySelector("input");
const addBtn = document.querySelector(".add-btn");
let items = document.querySelector(".items");
let textCount = document.querySelector(".textCount");
const clearBtn = document.querySelector(".clear-btn");

// function for add task
function activities(event) {
  event.preventDefault();
  if (input.value.trim() == "") {
    return;
  }
  const newItem = document.createElement("div");
  newItem.classList.add("item");
  newItem.innerHTML += `
        <div class="row">
            <p class="text">${input.value}</p>
            <button class="remove-btn"><i class="fa-solid fa-x"></i></button>
        </div>
        <hr>
    `;
  items.insertBefore(newItem, items.firstElementChild);
  input.value = "";
  showTaskCount();
}

// function for count tasks
function showTaskCount(){
    const count = items.childElementCount;
    textCount.textContent = `There ${count > 1 ? "are" : "is"} ${count} ${count > 1 ? "tasks" : "task"}` ;
}

//function for task completed
function completed(event){
    let text = document.querySelector(".text");
    text = event.target.closest(".text");
    text.style.textDecoration = "line-through";
}

//add task
form.addEventListener("submit", activities);

//remove each task
items.addEventListener("click", function (e) {
    
    const removeBtn = e.target.closest(".remove-btn");
    if(removeBtn) {
        removeBtn.parentElement.parentElement.remove();
    }
    showTaskCount();
    completed(e);
});

// clear all task
clearBtn.addEventListener("click", function () {
     items.innerHTML = ""; // Clears the content without deleting the container
     showTaskCount();
});

