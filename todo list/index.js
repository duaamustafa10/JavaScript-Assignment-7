let input=document.getElementById("taskInput");

let list=document.getElementById("taskList");

let count=document.getElementById("count");


let tasks=[];



function addTask(){


if(input.value.trim()==""){

alert("Enter Task");

return;

}


tasks.push({

text:input.value,

done:false

});


input.value="";


showTasks();


}




function showTasks(){


list.innerHTML="";


tasks.forEach((task,index)=>{


list.innerHTML += `


<li class="list-group-item d-flex justify-content-between align-items-center task">


<span 
onclick="doneTask(${index})"
class="${task.done?'completed':''}"
style="cursor:pointer">

${task.text}

</span>


<div>


<button 
class="btn btn-success btn-sm me-1"
onclick="doneTask(${index})">

<i class="bi bi-check-lg"></i>

</button>



<button
class="btn btn-warning btn-sm me-1"
onclick="editTask(${index})">

<i class="bi bi-pencil"></i>

</button>



<button
class="btn btn-danger btn-sm"
onclick="deleteTask(${index})">

<i class="bi bi-trash"></i>

</button>


</div>


</li>


`;

});


count.innerHTML=tasks.length;


}




function doneTask(index){

tasks[index].done=!tasks[index].done;

showTasks();

}




function editTask(index){

let newText=prompt(
"Edit Task",
tasks[index].text
);


if(newText){

tasks[index].text=newText;

showTasks();

}


}



function deleteTask(index){

tasks.splice(index,1);

showTasks();

}



function clearAll(){

tasks=[];

showTasks();

}