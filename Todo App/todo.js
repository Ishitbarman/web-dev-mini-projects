let input = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let li = document.querySelector("li");

btn.addEventListener("click",addTask);

// Pressing Enter in the box also adds the task
input.addEventListener("keydown",function(event){
    if(event.key == "Enter"){
        addTask();
    }
});

function addTask(){
   let task = input.value.trim();
   if(task == ""){
       return; // don't add empty tasks
   }
   input.value = "" ;
   let newLi = document.createElement("li");
   ul.appendChild(newLi);
   let visiTask = newLi.append(task);

   let delBtn = document.createElement("button");
   delBtn.innerText = "Delete";
   delBtn.classList.add("delete");
   newLi.append(delBtn);

   console.log("Button was clicked");
   return visiTask;
}

// let delBtns = document.querySelectorAll(".delete");
// for(delBtn of delBtns){
// delBtn.addEventListener("click",function(){
//     let par = this.parentElement;
//     par.remove();
//     console.log("Task deleted");
// })
// }

ul.addEventListener("click",function(event){
    if(event.target.nodeName == "BUTTON"){
       console.log(event.target);
       let par = event.target.parentElement;
       par.remove();
       console.log("Button clicked !");
    }
})