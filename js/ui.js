export function close_btn(){
    const btn = document.querySelector("#close-header");
    const default_sidebar = document.querySelector("#default-sidebar");
    btn.addEventListener("click", (e)=>{
        default_sidebar.classList.toggle("-translate-x-full");
        default_sidebar.classList.toggle("sm:translate-x-0");
        default_sidebar.classList.toggle("duration-300");

        if(!default_sidebar.classList.contains('-translate-x-full')){
            btn.className = "";
            btn.className = "sm:hidden fixed z-40 top-2 left-53";
        }else{
            btn.className = "";
            btn.className = "sm:hidden fixed z-40 top-5 left-5";
        }
    })
}

export function last_cart(parent, theLast){
    for(let last of theLast){
        const cart = document.createElement("div");
        const img = document.createElement("img");
        const h3 = document.createElement("h3");
        const p_prix = document.createElement('p');

        cart.className = "flex flex-col w-60 h-60 rounded-lg bg-[#162D24ff]  items-center";
        img.src = last.image;
        img.alt = last.name + " : " + last.scientificName;
        img.className = "w-full h-[75%] object-cover rounded-lg";
        h3.className = "text-[#569C36ff] text-[20px]";
        h3.textContent = last.name ;
        p_prix.textContent = last.price + " Dhm";
        p_prix.className = "text-[#569C36ff] text-[20px]";

        cart.appendChild(img);
        cart.appendChild(h3);
        cart.appendChild(p_prix);
        parent.appendChild(cart);
    }
}

// function de consiel UI meteo :
export  function meteo(parent, func, meteo){
    const data = func(meteo)
    console.log("ui",data);
    parent.textContent = ""
    const li_tem = document.createElement("p");
    const li_vent = document.createElement("p");
    const li_pree = document.createElement("p");

    li_tem.textContent = data.temperature;
    li_vent.textContent = data.vent;
    li_pree.textContent = data.precipitation;

    li_tem.className = "text-[#F5F5DC]";
    li_vent.className = "text-[#F5F5DC]";
    li_pree.className = "text-[#F5F5DC]";

    parent.appendChild(li_tem);
    parent.appendChild(li_vent);
    parent.appendChild(li_pree);

}

// loading modal : 
export function modal_loading(parent, src_img){
    const modal = document.createElement("dialog");
    const img = document.createElement("img");
    const p = document.createElement("p");
    
    
    modal.className = "m-auto w-[50%] h-[50%] bg-withe flex flex-col items-center justify-center";
    img.src = src_img;
    img.alt = "logo sad";
    img.className = "w-[50%] h-[50%]"

    p.textContent = "cette ville est Introvable , tu peux recherche encore."

    modal.appendChild(img);
    modal.appendChild(p);
    parent.appendChild(modal);
    modal.showModal()
}