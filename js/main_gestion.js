import { close_btn, carts, modal_sup, modal_form, cart_ajouter } from "./ui.js";
import { getAll, suprimer_plant, create_plant, getById, modifier_plant, getBycategorie, getByrecherche } from "./service.js";

const div_cart = document.querySelector("#carts");
const ajout = document.querySelector("#ajout");
const rechercher_plant = document.querySelector("#rechercher_plant");
console.log(rechercher_plant);

let data = await getAll();
carts(div_cart, data);
const cartes = document.querySelectorAll(".cartee");
close_btn();

const input_category = document.querySelector("#category");
const input_tri = document.querySelector("#tri")
input_category.addEventListener("change", async (e) => {
    input_tri.value = "";
    rechercher_plant.value = "";
    if (input_category.value !== "all") {
        data = await getBycategorie(input_category.value);
        carts(div_cart, data);
    } else {
        data = await getAll();
        carts(div_cart, data);
    }
})

rechercher_plant.addEventListener("input", async (e) => {
    console.log(e.target.value);
    const tester = rechercher_plant.value;
    data = await getByrecherche(tester.trim())
    console.log(data);
    carts(div_cart, data);
    input_tri.value = "";
    input_category.value = "all";

})

input_tri.addEventListener("change", async (e) => {
    console.log(input_tri.value);
    rechercher_plant.value = "";
    const tri_data = [...data];
    switch (input_tri.value) {
        case "nom-croissant":
            tri_data.sort((a, b) => a.name.localeCompare(b.name, "fr"));
            carts(div_cart, tri_data);
            break;

        case "nom-decroissant":
            tri_data.sort((a, b) => b.name.localeCompare(a.name, "fr"));
            carts(div_cart, tri_data);
            break;

        case "prix-croissant":
            tri_data.sort((a, b) => a.price - b.price);
            carts(div_cart, tri_data);
            break;

        case "prix-decroissant":
            tri_data.sort((a, b) => b.price - a.price);
            carts(div_cart, tri_data);
            break;

        case "quantité-croitssant":
            tri_data.sort((a, b) => a.quantity - b.quantity);
            carts(div_cart, tri_data);
            break;

        case "quantité-decroissant":
            tri_data.sort((a, b) => b.quantity - a.quantity);
            carts(div_cart, tri_data);
            break;

        case "":
            carts(div_cart, data);
            break;

        default:

            break;
    }
})



ajout.addEventListener("click", (e) => {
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
        console.log(false);

        const nom_form = document.querySelector("#name").value.trim();
        const sciecne_form = document.querySelector("#sciecne").value.trim();
        const category_form = document.querySelector("#category_form").value;
        const exposition_form = document.querySelector("#exposition_form").value;
        const nom_watering = document.querySelector("#watering_form").value;
        const qte_form = document.querySelector("#qte").value;
        const Prix_form = document.querySelector("#Prix").value;
        let img_plant_form = document.querySelector("#img_plant").value.trim();
        const p_erreur = document.createElement("p");
        p_erreur.classList = "text-red font-bold text-[20px]";

        const vide = /^$/;
        const regexcaracter = /^[A-Za-zÀ-ÿ' -]{2,50}$/;
        const regexquantity = /^[1-9]\d{0,3}$/;
        const regexprice = /^\d{1,6}(.\d{1,1})?$/;

        if (vide.test(nom_form)) {
            alert("champ de nom est vide");
            return;
        } else if (!regexcaracter.test(nom_form)) {
            alert("Virifier votre nom");
            return;
        }
        if (vide.test(sciecne_form)) {
            alert("champ de scientificName est vide");
            return;
        } else if (!regexcaracter.test(sciecne_form)) {
            alert("Virifier votre scientificName");
            return;
        }

        if (vide.test(category_form)) {
            alert("champ de category est vide");
            return;
        } else if (!regexcaracter.test(category_form)) {
            alert("Virifier votre category");
            return;
        }

        if (vide.test(exposition_form)) {
            alert("champ de exposition est vide");
            return;
        } else if (!regexcaracter.test(exposition_form)) {
            alert("Virifier votre exposition");
            return;
        }

        if (vide.test(nom_watering)) {
            alert("champ de watering est vide");
            return;
        } else if (!regexcaracter.test(nom_watering)) {
            alert("Virifier votre watering");
            return;
        }

        if (vide.test(qte_form)) {
            alert("champ de quantity est vide");
            return;
        } else if (!regexquantity.test(qte_form)) {
            alert("Virifier votre quantity");
            return;
        }

        if (vide.test(Prix_form)) {
            alert("champ de price est vide");
            return;
        } else if (!regexprice.test(Prix_form)) {
            alert("Virifier votre price");
            return;
        }

        if (!/^$|^https?:\/\/\S+$/i.test(img_plant_form)) {
            img_plant_form = null;
        }

        console.log(typeof (img_plant_form));


        const data_plant = {
            name: nom_form,
            scientificName: sciecne_form,
            category: category_form,
            exposition: exposition_form,
            watering: nom_watering,
            quantity: Number(qte_form),
            price: Number(Prix_form),
            image: img_plant_form
        }
        console.log("data fom", data_plant);
        console.log("data fom src ", data_plant.image);


        const creation_status = await create_plant(data_plant);
        console.log(creation_status);

        if (creation_status.ok) {
            alert("creation est ruessir");
            modal_ajoute.remove();
            // carts(div_cart, data);
            input_tri.value = "";
            input_category.value = "all";
            data = await getAll();
            carts(div_cart, data);
            // cart_ajouter(div_cart, creation_status.data);
            rechercher_plant.value = "";
        } else {
            rechercher_plant.value = "";
            alert("creation est faible try again")
        }


    })


})




div_cart.addEventListener("click", async (e) => {
    if (e.target.matches('#modifier')) {
        const cart_modifier = e.target.parentElement.parentElement

        console.log(e.target.parentElement.parentElement.dataset.id);
        const id = e.target.parentElement.parentElement.dataset.id;
        const data_old = await getById(id);
        console.log("data li gadi n9ad : ", data_old);
        modal_form();
        const modal_ajoute = document.querySelector("#modal_id");
        const btn_form = document.querySelector("#btn_form");
        const annulilation = document.querySelector("#annuler_form");
        const form_ajouter_plant = document.querySelector("#form_ajouter_plant");
        btn_form.textContent = "Modifier plant";
        const nom_form = document.querySelector("#name");
        const sciecne_form = document.querySelector("#sciecne");
        const category_form = document.querySelector("#category_form");
        const exposition_form = document.querySelector("#exposition_form");
        const nom_watering = document.querySelector("#watering_form");
        const qte_form = document.querySelector("#qte");
        const Prix_form = document.querySelector("#Prix");
        let img_plant_form = document.querySelector("#img_plant");
        const p_erreur = document.createElement("p");

        nom_form.value = data_old.name;
        sciecne_form.value = data_old.scientificName;
        category_form.value = data_old.category;
        exposition_form.value = data_old.exposition;
        nom_watering.value = data_old.watering;
        qte_form.value = data_old.quantity;
        Prix_form.value = data_old.price;
        img_plant_form.value = data_old.image;
        const img_lien = data_old.image;

        annulilation.addEventListener("click", (e) => {
            e.preventDefault();
            modal_ajoute.remove();
        });

        form_ajouter_plant.addEventListener("submit", async (e) => {
            e.preventDefault();
            console.log(true);
            const vide = /^$/;
            const regexcaracter = /^[A-Za-zÀ-ÿ' -]{2,50}$/;
            const regexquantity = /^[1-9]\d{0,3}$/;
            const regexprice = /^\d{1,6}(.\d{1,1})?$/;

            const nom_update = nom_form.value.trim();
            const sciecne_update = sciecne_form.value.trim();
            const category_update = category_form.value.trim();
            const exposition_update = exposition_form.value.trim();
            const waterin_update = nom_watering.value.trim();
            const qte_update = qte_form.value
            const Prix_update = Prix_form.value
            let img_update = img_plant_form.value.trim();

            if (vide.test(nom_update)) {
                alert("champ de nom est vide");
                return;
            } else if (!regexcaracter.test(nom_update)) {
                alert("Virifier votre nom");
                return;
            }
            if (vide.test(sciecne_update)) {
                alert("champ de scientificName est vide");
                return;
            } else if (!regexcaracter.test(sciecne_update)) {
                alert("Virifier votre scientificName");
                return;
            }

            if (vide.test(category_update)) {
                alert("champ de category est vide");
                return;
            } else if (!regexcaracter.test(category_update)) {
                alert("Virifier votre category");
                return;
            }

            if (vide.test(exposition_update)) {
                alert("champ de exposition est vide");
                return;
            } else if (!regexcaracter.test(exposition_update)) {
                alert("Virifier votre exposition");
                return;
            }

            if (vide.test(waterin_update)) {
                alert("champ de watering est vide");
                return;
            } else if (!regexcaracter.test(waterin_update)) {
                alert("Virifier votre watering");
                return;
            }

            if (vide.test(qte_update)) {
                alert("champ de quantity est vide");
                return;
            } else if (!regexquantity.test(qte_update)) {
                alert("Virifier votre quantity");
                return;
            }

            if (vide.test(Prix_update)) {
                alert("champ de price est vide");
                return;
            } else if (!regexprice.test(Prix_update)) {
                alert("Virifier votre price");
                return;
            }
            console.log(img_update);
            console.log(img_lien);
            

            if (!/^$|^https?:\/\/\S+$/i.test(img_update)) {
                img_update = img_lien;
            }


            const data_plant = {
                name: nom_update,
                scientificName: sciecne_update,
                category: category_update,
                exposition: exposition_update,
                watering: waterin_update,
                quantity: Number(qte_update),
                price: Number(Prix_update),
                image: img_update
            }
            console.log(data_plant);

            const resultat = await modifier_plant(id, data_plant);
            console.log(resultat);
            if (resultat.ok) {
                cart_ajouter(cart_modifier, data_plant);
                console.log(cart_modifier);
                console.log("ok");
                modal_ajoute.remove();
            } else {
                alert("on a problem", resultat);
                modal_ajoute.remove();
            }

        })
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
