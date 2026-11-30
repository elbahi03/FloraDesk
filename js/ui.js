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