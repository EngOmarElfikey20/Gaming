let email =document.querySelector("#email");
let pasword =document.querySelector("#pasword");
let loginbtn =document.querySelector("#loin-btuuon")

let getemail=localStorage.getItem("email");
let getpasword =localStorage.getItem("password");
loginbtn.addEventListener("click",function(e){
    e.preventDefault()
    if(email.value ==="" ||pasword.value ===""){
        alert("Please fill in all required fields")
    }else{
        if(getemail && getemail.trim() === email.value.trim() && getpasword && getpasword.trim() === pasword.value){
            setTimeout(()=>{
                window.location="index.html"
            } , 1500)
        }else{
            alert("Data is incomplete")
        }
    }
})