
let btn = document.getElementById("btn");
let nameInput = document.getElementById("name");

btn.addEventListener("click", function () {
    let name = nameInput.value;

    if (name === "") {
        alert("Please enter your name!");
        return;
    }
    
   
    localStorage.setItem("studentName", name);

  
    window.location.href = "tracker.html";
});