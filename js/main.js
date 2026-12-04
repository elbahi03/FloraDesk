import { close_btn, last_cart } from "./ui.js";
import { reference_total, nbr_qte, inv_total, nbr_critique,last } from "./service.js";

const total_ref = document.querySelector("#total_ref");
const qte_global = document.querySelector("#qte_global");
const total_inv = document.querySelector("#total_inv");
const critique = document.querySelector("#critique"); 
const nbrr_critique = document.querySelector("#nbrr_critique");
const lastCart = document.querySelector("#last_cart");
const attention = document.querySelector("#attention");

close_btn();
total_ref.textContent = await reference_total();
qte_global.textContent = await nbr_qte();
total_inv.textContent = await inv_total();
critique.textContent = await nbr_critique();
nbrr_critique.textContent = await nbr_critique();

if (await nbr_critique() === 0 ){
    attention.style.display = "none" ;
}

const lasts = await last()
last_cart(lastCart, lasts);


