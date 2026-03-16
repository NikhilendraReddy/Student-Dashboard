let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = null;

const table = document.getElementById("studentTable");
const form = document.getElementById("studentForm");
const error = document.getElementById("error");
const search = document.getElementById("search");

displayStudents();

form.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let course=document.getElementById("course").value.trim();
let enroll=document.getElementById("enroll").value.trim();

if(name==""||email==""||course==""||enroll==""){
error.innerText="All fields are required";
return;
}

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){
error.innerText="Invalid email format";
return;
}

error.innerText="";

let student={name,email,course,enroll};

if(editIndex===null){

students.push(student);

}else{

students[editIndex]=student;
editIndex=null;

}

saveData();
displayStudents();
form.reset();

});

function displayStudents(){

table.innerHTML="";

students.forEach((s,i)=>{

table.innerHTML+=`

<tr>

<td>${i+1}</td>

<td>${s.name}</td>

<td>${s.email}</td>

<td>${s.course}</td>

<td>${s.enroll}</td>

<td>

<button class="edit" onclick="editStudent(${i})">Edit</button>

<button class="delete" onclick="deleteStudent(${i})">Delete</button>

</td>

</tr>

`;

});

}

function deleteStudent(index){

students.splice(index,1);

saveData();
displayStudents();

}

function editStudent(index){

let s=students[index];

document.getElementById("name").value=s.name;
document.getElementById("email").value=s.email;
document.getElementById("course").value=s.course;
document.getElementById("enroll").value=s.enroll;

editIndex=index;

}

function saveData(){

localStorage.setItem("students",JSON.stringify(students));

}

search.addEventListener("keyup",function(){

let value=search.value.toLowerCase();

let rows=document.querySelectorAll("tbody tr");

rows.forEach(row=>{

row.style.display=row.innerText.toLowerCase().includes(value)?"":"none";

});

});

document.getElementById("themeToggle").onclick=function(){

document.body.classList.toggle("dark-mode");

};