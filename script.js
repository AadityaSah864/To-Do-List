// ================== Select elements from HTML ==================
const task = document.querySelector("#Btn"); // Add button
const input = document.querySelector("#input"); // Input field
const tasklist = document.querySelector("#tasklist"); // Task list container

// ================== Load saved tasks from localStorage ==================
tasklist.innerHTML = localStorage.getItem("data") || "";

// ================== Save current tasks to localStorage ==================
function savedata() {
  localStorage.setItem("data", tasklist.innerHTML);
}

// ================== Add new task when button is clicked ==================
task.addEventListener("click", () => {
  let text = input.value.trim(); // Get and clean user input

  // Prevent adding empty tasks
  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  // Create a new list item
  let li = document.createElement("li");

  // Add checkbox, text, and delete button inside the list item
  // Change your li creation line to this:
  li.innerHTML = `
  <label class="container">
    <input type="checkbox" class="check">
    <div class="checkmark"></div>
    <span>${text}</span>
  </label>
  <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
`;

  // Add the new task to the task list
  tasklist.appendChild(li);

  // Save updated tasks
  savedata();

  // Clear input field after adding
  input.value = "";
});

// ================== Handle delete and complete actions ==================
tasklist.addEventListener("click", (e) => {
  // Delete task when delete button is clicked
  if (e.target.classList.contains("delete-btn")) {
    e.target.parentElement.remove();
    savedata();
  }

  // Mark task as completed when checkbox is clicked
  if (e.target.classList.contains("check")) {
    e.target.parentElement.classList.toggle("completed");
    savedata();
  }
});
