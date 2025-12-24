
// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------

function addItem() {
  // 1- Create a new task object
  let task = {
    description: "",
    priority: 0
  };

  // 2- Get description from input
  const descriptionInput = document.getElementById("description");
  task.description = descriptionInput.value;

  // 3- Set priority from select (convert string to integer)
  const prioritySelect = document.getElementById("priority");
  task.priority = parseInt(prioritySelect.value); // Convert "1" to 1, "0" to 0 

  // 4- Add the new object to the array
  tasks.push(task);

  // 5- Refresh the DOM
  displayTask(tasks); 
}

// កែសម្រួល Function ឱ្យទទួល list ដើម្បីបង្ហាញតាមការ Filter
function displayTask(tasksToDisplay) {
  const display = document.getElementById("displaySection");
  
  // STEP 2: លុបរបស់ចាស់ចោលមុននឹងបង្ហាញរបស់ថ្មី
  display.innerHTML = "";

  tasksToDisplay.forEach(task => {
    const taskItem = document.createElement("div");
    taskItem.className = "item";
    taskItem.textContent = task.description;

    // STEP 1: កំណត់ពណ៌តាម Priority (1=Red, 0=Gray)
    taskItem.style.backgroundColor = (task.priority === 1) ? "red" : "gray";

    display.appendChild(taskItem);
  });
}

// 3. មុខងារ Filter (STEP 3 ក្នុងលំហាត់)
document.getElementById("showHigh").addEventListener("click", () => {
    const highTasks = tasks.filter(t => t.priority === 1 || t.priority === "1");
    displayTask(highTasks);
});

document.getElementById("showLow").addEventListener("click", () => {
    const lowTasks = tasks.filter(t => t.priority === 0 || t.priority === "0");
    displayTask(lowTasks);
});

document.getElementById("showAll").addEventListener("click", () => {
    displayTask(tasks);
});

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

// Initial task list with integer priorities 
let tasks = [
  { description: "Buy groceriels", priority: 1 },
  { description: "Walk the dog", priority: 0 },
  { description: "Read a book", priority: 0 }
];

let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);

// Initial display call
displayTask(tasks);
