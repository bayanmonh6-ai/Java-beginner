// let newButton = document.createElement('button');
// newButton.innerText = "Namaig dar!";

// newButton.style.padding = '10px 20px';
// newButton.style.backgroundColor = 'orange';
// newButton.style.borderRadius = '5px';

// document.body.appendChild(newButton);
const taskListEl = document.getElementById("taskList");
const inputEl = document.getElementById("taskInput");

function addTask() {
  if(inputEl.value === '') {
    alert("Хийх зүйлээ бичнэ үү!")
  } 
  else {
  let taskList1El = document.createElement("h1");
  let span = document.createElement("span");

  span.innerHTML = "x";

  let li = document.createElement("li");
  li.innerText = inputEl.value;
  span.onclick = () => span.remove() + li.remove();
  taskListEl.appendChild(taskList1El);
  taskList1El.appendChild(li);
  taskList1El.appendChild(span);
  }

  inputEl.value = "";
}