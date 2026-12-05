const addbtn=document.querySelector("#addbtn");
const taskinput=document.querySelector("#taskInput");
const list=document.querySelector("#list");



function addTask(text)
{ 
  let remainingSpan=document.getElementById("remaining");
  let remaining=Number(remainingSpan.innerHTML);
  remainingSpan.innerHTML=remaining+1;
  const li =document.createElement("li");
  li.textContent=text;
  let compbtn=document.createElement("button");
  let deletebtn=document.createElement("button");
    li.append(compbtn);
    li.append(deletebtn); 
    compbtn.innerText='Complete' ;
    deletebtn.innerText='delete';
    deletebtn.addEventListener("click", () => {
      let remaining=Number(remainingSpan.innerHTML);   //dout on arrow fun
      remainingSpan.innerHTML=remaining-1;
      tasks.splice(tasks.indexOf(text) , 1);
      saveTask();
      li.remove();    
    });
  list.append(li);
  taskinput.value="";
  li.addEventListener("click" , () => {
  li.classList.toggle("done");  //toggle mean class hoto hta do nhi to add kr do
  let taskLists=document.querySelector("#taskLists"); 
  let taskLII=document.querySelector("#tasksLII"); 
  });
  compbtn.addEventListener("click", () => {  
    taskLists.append(li);
    addCompTask(text);
    tasks.splice(tasks.indexOf(text) , 1);
    saveTask();

    let totalSpan=document.getElementById("total");
    let total= Number(totalSpan.innerHTML);
    totalSpan.innerHTML=total+1;     
    let remaining=Number(remainingSpan.innerHTML); 
    remainingSpan.innerHTML=remaining-1;
    console.log("task added");

  });
}

let compTasks=JSON.parse(localStorage.getItem("compTasks")) || [];

function showCompTask(text)
{
  let taskLists=document.querySelector("#taskLists");
  let li=document.createElement("li");
  li.textContent=text;
  li.classList.add("done");
  taskLists.append(li);
  let totalSpan=document.getElementById("total");
  totalSpan.innerHTML=Number(totalSpan.innerHTML)+1;
}


compTasks.forEach(t => showCompTask(t));
function addCompTask(text)
{
  compTasks.push(text);
  comptask();
}
function comptask()
{
  localStorage.setItem("compTasks" , JSON.stringify(compTasks));
}

let tasks=JSON.parse(localStorage.getItem("tasks"))  || [];
function addTaskToStorage(text)
{
  tasks.push(text);
  saveTask();
  taskinput.value="";
}
function saveTask()
{
  localStorage.setItem("tasks" , JSON.stringify(tasks));
}
tasks.forEach(t => addTask(t));
  

  let history="show"; //history button
  let showbtn=document.querySelector("#showTbtn");
  showbtn.addEventListener("click", () => {
    taskLists.classList.toggle("hidden");
    if(history==="show")
    {
    showbtn.innerText="Unshow";
    history="notshow";
    }
    else{
      showbtn.innerText="Completed Tasks";
      history="show";
    }
    
  });


addbtn.addEventListener("click",() => {
    const text=taskinput.value.trim();
    if(text==="") return;
    addTask(text);
    addTaskToStorage(text);
});
taskinput.addEventListener("keydown", (e) => {
  if(e.key !== "Enter") return;
  const text=taskinput.value.trim();
  if(text==="") return;
  addTask(text);  
  addTaskToStorage(text);
});

let modebtn = document.querySelector(".mode");
let dark;
let light;
let access=document.querySelector("body");
let currMode="light";
modebtn.addEventListener("click", () => {
if(currMode==="light")
{
  document.body.style.backgroundColor= "slategray";
  currMode="dark";
  access.style.color="black";
}
else
{
   document.body.style.backgroundColor="antiquewhite";
   currMode="light";
   access .style.color="black";
}
});

async function loadtask() {
 try { 
  const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit");
  const data = await res.json();  

   const randomindex=Math.floor(Math.random() * data.length);
   console.log(data[randomindex].title);
   return data[randomindex].title;
}
  catch(err) {
   console.log("Could Not Load Task",err);
  }
  finally {
    importBtn.innerHTML="Import";
  }

      };
const importBtn=document.querySelector("#importBtn");
importBtn.addEventListener("click" , async () => {
   importBtn.innerText="Loading";
   const res= await loadtask();
   setTimeout( ()  =>  {
    if(res) 
      {
        taskinput.value=res;
      } 
    else     importBtn.innerHTML="Failed,try again"; 
    },1000);
});



    
               
