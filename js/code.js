let links =document.querySelector("#links");
let user=document.querySelector("#user")
let userinfo=document.querySelector("#user_info");

if(localStorage.getItem("username")){
    links.remove()
    userinfo.style.display ="flex"
    user.innerHTML= "Helo ," +localStorage.getItem("username")
}
let logoutin =document.querySelector("#log-out")
logoutin.addEventListener("click" , function(){
    localStorage.clear();
    setTimeout(()=>{
        window.location="login.html"
    } , 1500)
})

// ///////////////////////////////////////
let allprotuct=document.querySelector("#protuct");
let proutct =[
    {
        id:1,
        items:"img/shopping.webp",
        titel:"Gaming Keyboard RGB",
        Category:"Category : Gaming Accessories",
        Price:" Price : 1200 EGP"
    },
     {
        id:2,
        items:"img/shopping (1).webp",
        titel:"Gaming Mouse",
        Category:" Category : Gaming Accessories",
        Price:" Price : 800 EGP"
    },
     {
        id:3,
        items:"img/images.jfif",
        titel:"Gaming Headset",
        Category:" Category : Gaming Accessories",
        Price:" Price : 1500 EGP"
    },
     {
        id:4,
        items:"img/download.jfif",
        titel:"Gaming Chair",
        Category:" Category : Gaming Setup",
        Price:" Price : 4500 EGP"
    },
     {
        id:5,
        items:"img/download (1).jfif",
        titel:"PlayStation 5",
        Category:" Category : Console",
        Price:" Price : 25000 EGP"
    },
     {
        id:6,
        items:"img/download (2).jfif",
        titel:"Xbox Series X",
        Category:" Category : Console",
        Price:" Price : 23000 EGP"
    },
     {
        id:7,
        items:"img/download (3).jfif",
        titel:"Gaming Monitor 144Hz",
        Category:"Category : Gaming Setup",
        Price:" Price : 6000 EGP"
    },
     {
        id:8,
        items:"img/download (4).jfif",
        titel:"Gaming Laptop",
        Category:" Category : Devices",
        Price:" Price : 30000 EGP"
    },
     {
        id:9,
        items:"img/download (5).jfif",
        titel:"Gaming Controller",
        Category:" Category : Accessories",
        Price:" Price : 1000 EGP"
    }
]
function searchProducts() {

  let searsh = document.querySelector("#sursh").value;
  let rest = proutct.filter((item)=>
    item.titel.toLowerCase().includes(searsh.toLowerCase())
  
  );

  drawItime(rest)
}

function drawItime(rest){
    let y=rest.map((item) =>{
        return `
<div class=" border-2 lg:w-[90%] w-[95%] md:w-[80%] h-[550px]   min-[487px]:w-[80%]  m-[auto]  rounded-lg overflow-hidden shadow-xl  hover:-translate-y-2 transition duration-300 hover:border-blue-500 ">
                        <img class="w-full h-[350px]" min-[320px]:w-[30px] min-[320px]:h-[30px] src="${item.items}" alt="" rounded-t-lg  transition duration-400 group-hover:scale-110>
                        <div class=" flex flex-col p-[10px]">
                        <h2 class="text-center ">${item.titel}</h2>
                        <p class="text-center text-gray-800">${item.Category}</p>
                        <span class="text-center text-gray-800">${item.Price}</span>
                        <div class="m-[auto] mt-[10px]">
                             <i class="fas fa-heart "></i>
                        <button onClick="addproducat(${item.id})" class=" inline border-2 bg-blue-500 w-[100px] h-[40px] p-[5px] rounded-[10px]  m-[auto]" >Add a cart</button>
                        </div>
                        </div>
                    </div>
`
    })

    allprotuct.innerHTML=y.join("");
}
drawItime (proutct)

/////////////////////////////////////////////////////////////////////////
let iconecart=document.querySelector(".fa-shopping-cart");
let usercarts=document.querySelector("#div-carts-pirnt")

iconecart.addEventListener("click" ,opencart)
function opencart(){
    if(usercarts.innerHTML !=""){
        if(usercarts.style.display==="block"){
            usercarts.style.display="none"
        }else{
            usercarts.style.display="block"
        }
    
    }

}

///////////////////////////////////////////////////////////////////////////////
let divuser=document.querySelector("#div-carts-pirnt div")
let degree=document.querySelector("#degree")
let additem =localStorage.getItem("proutcatcart")? JSON.parse(localStorage.getItem("proutcatcart")):[];
if(additem){
    additem.map(item=>{
        divuser.innerHTML+=`<p>${item.titel}</p>`;
    })
    degree.style.display="blok";
    degree.innerHTML=additem.length
}


function addproducat(id){
        if(localStorage.getItem("username")){
let itemshoce= proutct.find((itemes) => itemes.id === id)
divuser.innerHTML +=`<p>${itemshoce.titel}</p>`

additem=[...additem , itemshoce]
localStorage.setItem("proutcatcart" ,JSON.stringify(additem))



let proutctslenght=document.querySelectorAll("#div-carts-pirnt div p");
degree.style.display="block";
degree.innerHTML=proutctslenght.length

}else{
    window.location="login.html"
}
}
