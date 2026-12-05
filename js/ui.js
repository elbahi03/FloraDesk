export function close_btn() {
    const btn = document.querySelector("#close-header");
    const default_sidebar = document.querySelector("#default-sidebar");
    btn.addEventListener("click", (e) => {
        default_sidebar.classList.toggle("-translate-x-full");
        default_sidebar.classList.toggle("sm:translate-x-0");
        default_sidebar.classList.toggle("duration-300");

        if (!default_sidebar.classList.contains('-translate-x-full')) {
            btn.className = "";
            btn.className = "sm:hidden fixed z-40 top-2 left-53";
        } else {
            btn.className = "";
            btn.className = "sm:hidden fixed z-40 top-5 left-5";
        }
    })
}

export function last_cart(parent, theLast) {
    for (let last of theLast) {
        const cart = document.createElement("div");
        const img = document.createElement("img");
        const h3 = document.createElement("h3");
        const p_prix = document.createElement('p');

        cart.className = "flex flex-col w-60 h-60 rounded-lg bg-[#162D24ff]  items-center";
        img.src = last.image;
        img.alt = last.name + " : " + last.scientificName;
        img.className = "w-full h-[75%] object-cover rounded-lg";
        h3.className = "text-[#569C36ff] text-[20px]";
        h3.textContent = last.name;
        p_prix.textContent = last.price + " Dhm";
        p_prix.className = "text-[#569C36ff] text-[20px]";

        cart.appendChild(img);
        cart.appendChild(h3);
        cart.appendChild(p_prix);
        parent.appendChild(cart);
    }
}

// function de consiel UI meteo :
export function meteo(parent, func, meteo) {
    const data = func(meteo)
    console.log("ui", data);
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
export function modal_loading(parent, src_img) {
    const modal = document.createElement("dialog");
    const img = document.createElement("img");
    const p = document.createElement("p");


    modal.className = "m-auto w-[90%] md:w-[50%] h-[50%] bg-withe flex flex-col items-center justify-center";
    img.src = src_img;
    img.alt = "logo sad";
    img.className = "w-[50%] h-[50%]"

    p.textContent = "cette ville est Introvable , tu peux recherche encore."

    modal.appendChild(img);
    modal.appendChild(p);
    parent.appendChild(modal);
    modal.showModal()
}

// cart plant details 
export function carts(parent, data) {
    parent.textContent = "";
    if (data.length !== 0 && data.size !== 0) {
        parent.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2"
        for (const element of data) {
            const carte = document.createElement("div");
            const img = document.createElement("img");
            const titre = document.createElement("h2");
            const science = document.createElement("h3");
            const desc = document.createElement("div");
            const tecket_1 = document.createElement("p");
            const tecket_2 = document.createElement("p");
            const tecket_3 = document.createElement("p");
            const qte = document.createElement("p");
            const span_qte = document.createElement("span");
            const price = document.createElement("p");
            const span_price = document.createElement("span");
            const div_btn = document.createElement("div");
            const btn_modifier = document.createElement("button");
            const btn_suprimer = document.createElement("button");

            carte.className = "border-solid border-1 border-[#162D24ff] w-full flex flex-col justify-center items-start px-3 rounded-lg gap-2";
            carte.dataset.id = element.id;
            carte.classList.add("cartee");

            img.src = element.image || "./asset/img/logo.png";
            img.alt = element.name + " : " + element.scientificName;
            img.className = "w-full h-[50%] objet-cover"

            titre.textContent = element.name;

            science.textContent = element.scientificName;

            desc.className = " w-full flex justify-between"
            tecket_1.textContent = element.category;

            tecket_2.textContent = element.exposition;

            tecket_3.textContent = element.watering;

            qte.textContent = "Quantity : ";
            span_qte.textContent = element.quantity;
            qte.appendChild(span_qte);

            price.textContent = "Prix : ";
            span_price.textContent = `${element.price}`;
            price.appendChild(span_price);
            price.textContent = price.textContent + " Dh";

            div_btn.className = "w-full flex justify-between gap-3"
            btn_modifier.textContent = "modifier";
            btn_modifier.id = "modifier"
            btn_modifier.className = "bg-[#569C36ff] text-[#162D24ff] p-3 rounded-lg border-solid border-1 border-[#162D24ff] w-[50%]"
            btn_suprimer.textContent = "suprimer";
            btn_suprimer.className = "bg-[#162D24ff] text-[#569C36ff] p-3 rounded-lg border-solid border-1 border-[#569C36ff] w-[50%]"
            btn_suprimer.id = "suprimer"

            carte.appendChild(img)
            carte.appendChild(titre)
            carte.appendChild(science)
            desc.appendChild(tecket_1)
            desc.appendChild(tecket_2)
            desc.appendChild(tecket_3)
            carte.appendChild(desc)
            carte.appendChild(qte)
            carte.appendChild(price)
            div_btn.appendChild(btn_modifier)
            div_btn.appendChild(btn_suprimer)
            carte.appendChild(div_btn)

            parent.appendChild(carte);
        }
    } else {
        parent.classList = "flex"
        const div = document.createElement("div");
        const img = document.createElement("img");
        const titre = document.createElement("h2");

        div.className = "flex flex-col m-auto justify-center items-center"

        img.src = "./asset/img/logosad.png";
        img.alt = "il n'a aucun plant , virifier s'il vrux plait";
        img.className = "w-[50%] h-[50%] objet-cover"

        titre.textContent = "il n'a aucun plant , virifier s'il veux plait";
        titre.className = "text-[#569C36ff] font-bold text-[40px]";

        div.appendChild(img);
        div.appendChild(titre);

        parent.appendChild(div);
    }
}

export function cart_ajouter(parent, element) {
    console.log("img in ux : ", element.image);
    parent.textContent = "";
    // parent.className = "";


    // const carte = document.createElement("div");
    const img = document.createElement("img");
    const titre = document.createElement("h2");
    const science = document.createElement("h3");
    const desc = document.createElement("div");
    const tecket_1 = document.createElement("p");
    const tecket_2 = document.createElement("p");
    const tecket_3 = document.createElement("p");
    const qte = document.createElement("p");
    const span_qte = document.createElement("span");
    const price = document.createElement("p");
    const span_price = document.createElement("span");
    const div_btn = document.createElement("div");
    const btn_modifier = document.createElement("button");
    const btn_suprimer = document.createElement("button");

    // carte.className = "border-solid border-1 border-[#162D24ff] w-full flex flex-col justify-center items-start px-3 rounded-lg gap-2";
    // carte.dataset.id = element.id;
    // carte.classList.add("cartee");

    img.src = element.image || "./asset/img/logo.png";
    console.log("img scr : ", img.src);

    img.alt = element.name + " : " + element.scientificName;
    img.className = "w-full h-[50%] objet-cover"

    titre.textContent = element.name;

    science.textContent = element.scientificName;

    desc.className = " w-full flex justify-between"
    tecket_1.textContent = element.category;

    tecket_2.textContent = element.exposition;

    tecket_3.textContent = element.watering;

    qte.textContent = "Quantity : ";
    span_qte.textContent = element.quantity;
    qte.appendChild(span_qte);

    price.textContent = "Prix : ";
    span_price.textContent = `${element.price}`;
    price.appendChild(span_price);
    price.textContent = price.textContent + " Dh";

    div_btn.className = "w-full flex justify-between gap-3"
    btn_modifier.textContent = "modifier";
    btn_modifier.id = "modifier"
    btn_modifier.className = "bg-[#569C36ff] text-[#162D24ff] p-3 rounded-lg border-solid border-1 border-[#162D24ff] w-[50%]"
    btn_suprimer.textContent = "suprimer";
    btn_suprimer.className = "bg-[#162D24ff] text-[#569C36ff] p-3 rounded-lg border-solid border-1 border-[#569C36ff] w-[50%]"
    btn_suprimer.id = "suprimer"

    parent.appendChild(img)
    parent.appendChild(titre)
    parent.appendChild(science)
    desc.appendChild(tecket_1)
    desc.appendChild(tecket_2)
    desc.appendChild(tecket_3)
    parent.appendChild(desc)
    parent.appendChild(qte)
    parent.appendChild(price)
    div_btn.appendChild(btn_modifier)
    div_btn.appendChild(btn_suprimer)
    parent.appendChild(div_btn)

    // parent.append(carte);
}

// validation de suprimer :
export function modal_sup() {
    const modal = document.createElement("dialog");
    const p = document.createElement("p");
    const div_btn = document.createElement("div");
    const btn_annuler = document.createElement("button");
    const btn_suprimer = document.createElement("button");

    modal.className = "m-auto p-5 w-[90%] md:w-[40%] min-h-[30%] bg-[#F5F5DC] flex flex-col items-center justify-center border-solid border-1 border-[#162D24ff] rounded-lg gap-5";
    modal.id = "modal_sup"

    p.textContent = "Tu es sûr ?"
    p.classList = "text-[#569C36ff] font-bold text-[26px] md:text-[40px]"

    div_btn.className = "w-full flex justify-between gap-3"
    btn_annuler.textContent = "annuler";
    btn_annuler.id = "annuler"
    btn_annuler.className = "bg-[#569C36ff] text-[#162D24ff] p-3 rounded-lg border-solid border-1 border-[#162D24ff] w-[50%]"
    btn_suprimer.textContent = "suprimer";
    btn_suprimer.className = "bg-[#162D24ff] text-[#569C36ff] p-3 rounded-lg border-solid border-1 border-[#569C36ff] w-[50%]"
    btn_suprimer.id = "suprimer_id"

    div_btn.appendChild(btn_annuler);
    div_btn.appendChild(btn_suprimer);
    modal.appendChild(p);
    modal.appendChild(div_btn);
    document.querySelector("body").appendChild(modal);
    modal.showModal();
}

export function modal_form() {
    const modal = document.createElement("dialog");
    const titre = document.createElement("h2");
    const form = document.createElement("form");
    const label_nom = document.createElement("label");
    const label_sciecne = document.createElement("label");
    const label_category = document.createElement("label");
    const label_exposition = document.createElement("label");
    const label_watering = document.createElement("label");
    const label_quantity = document.createElement("label");
    const label_price = document.createElement("label");
    const label_image = document.createElement("label");
    const input_nom = document.createElement("input");
    const input_sciecne = document.createElement("input");
    const select_category = document.createElement("select");
    const select_exposition = document.createElement("select");
    const select_watering = document.createElement("select");
    const Aromatique = document.createElement("option");
    const interieur = document.createElement("option");
    const fruitier = document.createElement("option");
    const Succulente = document.createElement("option");
    const ornementale = document.createElement("option");
    const soleil = document.createElement("option");
    const Mi_ombre = document.createElement("option");
    const Ombre = document.createElement("option");
    const indirecte = document.createElement("option");
    const Faible = document.createElement("option");
    const Modéré = document.createElement("option");
    const Fréquent = document.createElement("option");
    const input_quantity = document.createElement("input");
    const input_price = document.createElement("input");
    const input_img = document.createElement("input");
    const div_flex = document.createElement("div");
    const div_nbr = document.createElement("div");
    const div_btn = document.createElement("div");
    const btn = document.createElement("button");
    const annuler_btn = document.createElement("button");

    modal.className = "m-auto p-5 w-[90%] md:w-[70%] lg:w-[60%] xl:w-[55%] max-h-[90vh] overflow-y-auto overflow-x-hidden bg-[#F5F5DC] flex flex-col items-start justify-center border-solid border-1 border-[#162D24ff] rounded-lg gap-5";
    modal.id = "modal_id";

    titre.textContent = "Info de votre plant :";
    titre.className = "text-[#162D24ff] font-bold text-[30px]";

    form.className = "flex flex-col justify-center items-start gap-3 w-full lg:w-auto";
    form.id = "form_ajouter_plant"

    label_nom.textContent = "Nom :";
    label_nom.for = "name";

    input_nom.type = "text";
    input_nom.id = "name";
    input_nom.className = "w-full md:w-[50%] border-[#569C36ff] rounded-lg text-[#162D24ff] p-2";
    input_nom.placeholder = "Ecrire votre nom de plant";

    label_sciecne.textContent = "Nom scientific :";
    label_sciecne.for = "scientificName";

    input_sciecne.type = "text";
    input_sciecne.id = "sciecne";
    input_sciecne.className = "w-full md:w-[50%] border-[#569C36ff] rounded-lg text-[#162D24ff] p-2";
    input_sciecne.placeholder = "Ecrire votre nom scientific de plant";

    div_flex.className = "flex flex-col lg:flex-row lg:flex-wrap justify-between gap-3 lg:gap-5";

    label_category.textContent = "category :";
    label_category.for = "category_form";

    label_exposition.textContent = "exposition :";
    label_exposition.for = "exposition_form";

    label_watering.textContent = "watering :";
    label_watering.for = "watering_form";

    select_category.name = "category";
    select_category.id = "category_form";

    select_exposition.name = "exposition_form";
    select_exposition.id = "exposition_form";

    select_watering.name = "watering";
    select_watering.id = "watering_form";

    Aromatique.value = "Aromatique";
    Aromatique.textContent = "Aromatique";

    interieur.value = "Plante d'intérieur";
    interieur.textContent = "Plante d'intérieur";

    fruitier.value = "Arbre fruitier";
    fruitier.textContent = "Arbre fruitier";

    Succulente.value = "Succulente";
    Succulente.textContent = "Succulente";

    ornementale.value = "Plante ornementale";
    ornementale.textContent = "Plante ornementale";

    select_category.appendChild(Aromatique)
    select_category.appendChild(interieur)
    select_category.appendChild(fruitier)
    select_category.appendChild(Succulente)
    select_category.appendChild(ornementale)

    soleil.value = "Plein soleil";
    soleil.textContent = "Plein soleil";

    Mi_ombre.value = "Mi-ombre";
    Mi_ombre.textContent = "Mi-ombre";

    Ombre.value = "Ombre";
    Ombre.textContent = "Ombre";

    indirecte.value = "indirecte";
    indirecte.textContent = "indirecte";

    select_exposition.appendChild(soleil);
    select_exposition.appendChild(Mi_ombre);
    select_exposition.appendChild(Ombre);
    select_exposition.appendChild(indirecte);

    Faible.value = "Faible";
    Faible.textContent = "Faible";

    Modéré.value = "Modéré";
    Modéré.textContent = "Modéré";

    Fréquent.value = "Fréquent";
    Fréquent.textContent = "Fréquent";

    select_watering.appendChild(Faible);
    select_watering.appendChild(Modéré)
    select_watering.appendChild(Fréquent)

    div_nbr.className = "flex flex-col sm:flex-row justify-between gap-3 sm:gap-10";

    const div_qte = document.createElement("div");
    const div_price = document.createElement("div");
    div_qte.className = "w-full";
    div_price.className = "w-full";

    label_quantity.textContent = "quantity : ";
    label_quantity.for = "qte";

    input_quantity.type = "number";
    input_quantity.id = "qte";
    input_quantity.className = "w-full md:w-[50%] border-[#569C36ff] rounded-lg text-[#162D24ff] p-2";
    input_quantity.placeholder = "Ecrire Nbr quantity de plant";

    label_price.textContent = "Prix : ";
    label_price.for = "Prix";

    input_price.type = "number";
    input_price.step = "0.5";
    input_price.id = "Prix";
    input_price.className = "w-full md:w-[50%] border-[#569C36ff] rounded-lg text-[#162D24ff] p-2";
    input_price.placeholder = "Ecrire Nbr quantity de plant";

    label_image.textContent = "lien img : ";
    label_image.for = "img_plant";

    input_img.type = "text";
    input_img.id = "img_plant";
    input_img.className = "w-full md:w-[50%] border-[#569C36ff] rounded-lg text-[#162D24ff] p-2";
    input_img.placeholder = "Entrer lien img de plant";


    div_btn.className = "w-full flex justify-between gap-3";
    annuler_btn.textContent = "annuler";
    annuler_btn.id = "annuler_form";
    annuler_btn.className = "bg-[#569C36ff] text-[#162D24ff] p-3 rounded-lg border-solid border-1 border-[#162D24ff] w-[50%]";
    btn.className = "bg-[#162D24ff] text-[#569C36ff] p-3 rounded-lg border-solid border-1 border-[#569C36ff] w-[50%]";
    btn.id = "btn_form";
    btn.type = "submit";

    div_flex.appendChild(label_category);
    div_flex.appendChild(select_category);
    div_flex.appendChild(label_exposition);
    div_flex.appendChild(select_exposition);
    div_flex.appendChild(label_watering);
    div_flex.appendChild(select_watering);

    div_qte.appendChild(label_quantity);
    div_qte.appendChild(input_quantity);
    div_price.appendChild(label_price);
    div_price.appendChild(input_price);

    div_nbr.appendChild(div_qte);
    div_nbr.appendChild(div_price);

    div_btn.appendChild(annuler_btn);
    div_btn.appendChild(btn);

    form.appendChild(label_nom);
    form.appendChild(input_nom);
    form.appendChild(label_sciecne);
    form.appendChild(input_sciecne);
    form.appendChild(div_flex);
    form.appendChild(div_nbr);
    form.appendChild(label_image);
    form.appendChild(input_img);
    form.appendChild(div_btn);

    modal.appendChild(titre);
    modal.appendChild(form);
    document.querySelector("body").appendChild(modal);
    modal.showModal();
}