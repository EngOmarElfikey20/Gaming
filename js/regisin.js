let firstname=document.querySelector("#name");
let lastname=document.querySelector("#lastname");
let email =document.querySelector("#email");
let pasword =document.querySelector("#pasword");
let regsterbtn =document.querySelector("#Registerbtn");

regsterbtn.addEventListener("click",function(e){
    e.preventDefault()
    if( firstname.value ===""|| lastname.value ===""||email.value ===""||pasword.value ==="" ){
        alert("Please fill in all required fields")
    }else{
        localStorage.setItem("username" , firstname.value);
        localStorage.setItem("listname",lastname.value),
        localStorage.setItem("email" ,email.value);
        localStorage.setItem("password",pasword.value)
        alert("Registration successful. You can now log in.")
        setTimeout( ()=> {
            window.location="login.html"
        } ,1500)
    }

})