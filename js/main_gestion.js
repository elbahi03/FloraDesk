import { close_btn, carts, modal_sup, modal_form, cart_ajouter } from "./ui.js";
import { getAll, suprimer_plant, create_plant } from "./service.js";

const div_cart = document.querySelector("#carts");
const ajout = document.querySelector("#ajout");
// const form_modal = document.querySelector("#form");
// form_modal.close();
close_btn();

ajout.addEventListener("click",  (e) => {
    modal_form();
    const modal_ajoute = document.querySelector("#modal_id");
    const btn_form = document.querySelector("#btn_form");
    const annulilation = document.querySelector("#annuler_form");
    const form_ajouter_plant = document.querySelector("#form_ajouter_plant");
    btn_form.textContent = "Ajouter au stock";
    annulilation.addEventListener("click", (e) => {
        e.preventDefault();
        console.log(true);
        console.log(e.target.id);
        modal_ajoute.remove();
    });
    form_ajouter_plant.addEventListener("submit", async (e) => {
        e.preventDefault();
        const nom_form = document.querySelector("#name").value.trim();
        const sciecne_form = document.querySelector("#sciecne").value.trim();
        const category_form = document.querySelector("#category_form").value;
        const exposition_form = document.querySelector("#exposition_form").value;
        const nom_watering = document.querySelector("#watering_form").value;
        const qte_form = document.querySelector("#qte").value;
        const Prix_form = document.querySelector("#Prix").value;
        const img_plant_form = document.querySelector("#img_plant").value.trim();
        const p_erreur = document.createElement("p");
        p_erreur.classList = "text-red font-bold text-[20px]";

        const vide = /^$/;
        const regexcaracter = /^[A-Za-zÀ-ÿ' -]{2,50}$/;
        const regexquantity = /^[1-9]\d{0,3}$/;
        const regexprice = /^\d{1,6}(.\d{1,1})?$/;

        if (vide.test(nom_form)){
            alert("champ de nom est vide");
            return ;
        }else if (!regexcaracter.test(nom_form)){
            alert("Virifier votre nom");
            return ;
        }
        if (vide.test(sciecne_form)){
            alert("champ de scientificName est vide");
            return ;
        }else if (!regexcaracter.test(sciecne_form)){
            alert("Virifier votre scientificName");
            return ;
        }

        if (vide.test(category_form)){
            alert("champ de category est vide");
            return ;
        }else if (!regexcaracter.test(category_form)){
            alert("Virifier votre category");
            return ;
        }
        
        if (vide.test(exposition_form)){
            alert("champ de exposition est vide");
            return ;
        }else if (!regexcaracter.test(exposition_form)){
            alert("Virifier votre exposition");
            return ;
        }
        
        if (vide.test(nom_watering)){
            alert("champ de watering est vide");
            return ;
        }else if (!regexcaracter.test(nom_watering)){
            alert("Virifier votre watering");
            return ;
        }
        
        if (vide.test(qte_form)){
            alert("champ de quantity est vide");
            return ;
        }else if (!regexquantity.test(qte_form)){
            alert("Virifier votre quantity");
            return ;
        }
        
        if (vide.test(Prix_form)){
            alert("champ de price est vide");
            return ;
        }else if (!regexprice.test(Prix_form)){
            alert("Virifier votre price");
            return ;
        }
        console.log(typeof(img_plant_form));
        

        const data_plant = {
            name: nom_form,
            scientificName: sciecne_form ,
            category: category_form,
            exposition: exposition_form,
            watering: nom_watering,
            quantity: Number(qte_form),
            price: Number(Prix_form),
            image: img_plant_form 
        }
        console.log("data fom",data_plant);
        console.log("data fom src ",data_plant.image);
        

        const creation_status = await create_plant(data_plant);
        console.log(creation_status);
        
        if(creation_status.ok){
            alert("creation est ruessir");
            modal_ajoute.remove();
            cart_ajouter(div_cart, creation_status.data)
        }else {
            alert("creation est faible try again")
        }
    
        
    })


})

const data = await getAll();

carts(div_cart, data);

const cartes = document.querySelectorAll(".cartee");

cartes.forEach((cart) => {
    cart.addEventListener("click", (e) => {
        if (e.target.matches('#modifier')) {
            console.log(e.target.parentElement.parentElement.dataset.id);
            let id = e.target.parentElement.parentElement.dataset.id;
        }

        if (e.target.matches('#suprimer')) {
            console.log(e.target.parentElement.parentElement);
            console.log(e.target.parentElement.parentElement.dataset.id);
            const cart_remove = e.target.parentElement.parentElement;
            const id = e.target.parentElement.parentElement.dataset.id;
            modal_sup();
            const btn_annuler = document.querySelector("#annuler");
            const btn_suprimer = document.querySelector("#suprimer_id");
            console.log(btn_suprimer);

            btn_annuler.addEventListener("click", (e) => {
                const modal = document.querySelector("#modal_sup");
                modal.remove();
            });

            btn_suprimer.addEventListener("click", async (e) => {
                console.log(true);
                console.log(e.target);
                const modal = document.querySelector("#modal_sup");
                const yes = await suprimer_plant(id);
                console.log(yes);
                modal.remove();
                cart_remove.remove();
            })
        }
    })
})
