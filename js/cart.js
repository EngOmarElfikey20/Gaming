let proutcatcart=localStorage.getItem("proutcatcart")
let allprotuct=document.querySelector("#protuct");

if(proutcatcart){
    let itemeees =JSON.parse(proutcatcart);
    drawCartproducts(itemeees)
}

function drawCartproducts(proutct){
      let y=proutct.map((item) =>{
        return `
<div class=" border-2 lg:w-[90%] w-[95%] md:w-[80%] h-[550px] min-[487px]:w-[80%]  m-[auto]  rounded-lg overflow-hidden shadow-xl  hover:-translate-y-2 transition duration-300 hover:border-red-500 ">
                        <img class="w-full h-[350px]" src="${item.items}" alt="" rounded-t-lg  transition duration-400 group-hover:scale-110>
                        <div class=" flex flex-col p-[10px]">
                        <h2 class="text-center ">${item.titel}</h2>
                        <p class="text-center text-gray-800">${item.Category}</p>
                        <span class="text-center text-gray-800">${item.Price}</span>
                        <div class="m-[auto] mt-[10px]">
                             <i class="fas fa-heart "></i>
                        <button onClick="addproducat(${item.id})" class=" inline border-2 bg-blue-500 w-[100px] h-[40px] p-[5px] rounded-[10px]  m-[auto]" >removed </button>
                        </div>
                        </div>
                    </div>
`
    })

    allprotuct.innerHTML=y.join("");
}

function addproducat(id){
    let cart =JSON.parse(localStorage.getItem("proutcatcart"));
    let newcart = cart.filter(item => item.id !==id);
    localStorage.setItem("proutcatcart" , JSON.stringify(newcart));
    drawCartproducts(newcart)
}