let form = document.getElementById("form");
let output = document.getElementById("output");

form.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let father = document.getElementById("father").value;
let age = document.getElementById("age").value;
let email = document.getElementById("email").value;
let course = document.getElementById("course").value;

if(name=="" || father=="" || age=="" || email=="" || course==""){
    alert("Please Fill All Fields");
}
else if(father == ""){
    alert("please enter student name");
}
else if(name == ""){
    alert("please enter father name");
}

else if(age<15 || age>35){
    alert("Age must be between 15 and 35");
}

else if(email.indexOf("@")==-1){
    alert("Enter Valid Email");
}
 
"<p><b>Father Name :</b> " + father + "</p>" +
"<p><b>Age :</b> " + age + "</p>" +
"<p><b>Email :</b> " + email + "</p>" +
"<p><b>Course :</b> " + course + "</p>" +
"<p><b>Date :</b> " + new Date().toLocaleDateString() + "</p>";

output.style.background = "rgba(255,255,255,0.2)";
output.style.padding = "20px";
output.style.border = "2px solid white";
output.style.marginTop = "20px";
output.style.borderRadius = "15px";

}

});