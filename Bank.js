const popup = document.getElementById("popup");
const loginBtn = document.getElementById("loginBtn");

loginBtn.onclick = function () {
    popup.style.display = "flex";
};

function closePopup() {
    popup.style.display = "none";
}

function login() {

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "" || pass === "") {
        alert("Please fill all fields.");
    }
    else {
        alert("Login Successful!");
        popup.style.display = "none";
    }

}

window.onclick = function(event){

if(event.target == popup){
popup.style.display="none";
}

}
