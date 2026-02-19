const addBtn = document.querySelector("#add-btn");
const newTaskInput = document.querySelector("#wrapper input");
const tasksContainer = document.querySelector("#tasks");
const error = document.getElementById("error");
const countValue = document.querySelector(".count-value");
let taskCount = 0;
// const displayCount = (taskCount) => {
//   countValue.innerText = taskCount;
 
// };
 let hasCelebrated = false;
const displayCount = (taskCount) => {
  countValue.innerText = taskCount;
  const totalTasks = document.querySelectorAll(".task").length;
  if (taskCount === 0 && totalTasks > 0 && !hasCelebrated) {
    // fireConfetti();
    shoot();
    hasCelebrated = true;
  }

  // reset celebration when tasks increase again
  if (taskCount > 0) {
    hasCelebrated = false;
  }
};;

//ani
const defaults = {
  spread: 360,
  ticks: 50,
  gravity: 0,
  decay: 0.94,
  startVelocity: 30,
  shapes: ["star"],
  colors: ["FFE400", "FFBD00", "E89400", "FFCA6C", "FDFFB8"],
};

function shoot() {
  confetti({
    ...defaults,
    particleCount: 740,
    scalar: 1.2,
    shapes: ["star"],
  });
  alert("😍Good Job!!🥳");
  confetti({
    ...defaults,
    particleCount: 1110,
    scalar: 0.75,
    shapes: ["circle"],
  });
  //alert("good job!!");
}
// it load automatic boom 
// setTimeout(shoot, 0);
// setTimeout(shoot, 100);
// setTimeout(shoot, 200);
//ani
const addTask = () => {
  const taskName = newTaskInput.value.trim();
  error.style.display = "none";
  if (!taskName) {
    setTimeout(() => {
      error.style.display = "block";
    }, 200);
    return;
  }

  //how to adding a task

  const task = `
<div class="task">
<input type="checkbox" class="task-check">
<span class="taskname">${taskName}</span>
<button class="edit"> <i class="fas fa-edit"></i> </button>
<button class="delete"> <i class="far fa-trash-alt"></i> </button>
</div>
`;

  //task storing in task container//"beforeend" means → add at bottom.
  tasksContainer.insertAdjacentHTML("beforeend", task);

  //select all delete btn class

  const deleteButtons = document.querySelectorAll(".delete");
  deleteButtons.forEach((button) => {
    button.onclick = () => {
      button.parentNode.remove(); //span taskname
      //taskCount -= 1;
      taskCount = Math.max(0, taskCount - 1);
      displayCount(taskCount);
    };
  });

  //select all edit  btn class //to edit the task
  const editButtons = document.querySelectorAll(".edit");
  editButtons.forEach((editBtn) => {
    editBtn.onclick = (e) => {
      let targetElement = e.target;
      // if (!(e.target.className == "edit"))
      if (!e.target.classList.contains("edit")) {
        targetElement = e.target.parentElement; //button
      }
      newTaskInput.value = targetElement.previousElementSibling?.innerText;
      targetElement.parentNode.remove();
      //taskCount -= 1;
      taskCount = Math.max(0, taskCount - 1);
      displayCount(taskCount);
    };
  });

  const tasksCheck = document.querySelectorAll(".task-check");
  tasksCheck.forEach((checkBox) => {
    checkBox.onchange = () => {
      checkBox.nextElementSibling.classList.toggle("completed");
      if (checkBox.checked) {
        //taskCount -= 1;
        taskCount = Math.max(0, taskCount - 1);
        console.log("checked");
      } else {
        taskCount += 1;
      }
      displayCount(taskCount);
    };
  });
  taskCount += 1;
  displayCount(taskCount);
  newTaskInput.value = "";
}

addBtn.addEventListener("click", addTask);

//window on load
window.onload = () => {
  taskCount = 0;
  displayCount(taskCount);
  newTaskInput.value = "";
};


//animation link-https://confetti.js.org/more.html#google_vignette