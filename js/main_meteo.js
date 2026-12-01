import { close_btn, meteo, modal_loading } from "./ui.js";
import { chercherMeteo, consiel } from "./api.js";

const nom_ville = document.querySelector("#nom_ville");
const region_ville = document.querySelector("#region_ville");
const temperature_value = document.querySelector("#temperature_value");
const vitesse_value = document.querySelector("#vitesse_value");
const précipitations_value = document.querySelector("#précipitations_value");
const consiel_div = document.querySelector("#consiel");
const search = document.querySelector("#search");
const body = document.querySelector("body")

close_btn();
const img_src = "./asset/img/logosad.png"

const meteo_data = await chercherMeteo("asfi");
console.log("meteo_data", meteo_data);


nom_ville.textContent = meteo_data.ville;
region_ville.textContent = meteo_data.region;
temperature_value.textContent = meteo_data.temperature;
vitesse_value.textContent = meteo_data.vent;
précipitations_value.textContent = meteo_data.precipitation;

meteo(consiel_div, consiel, meteo_data);

search.addEventListener("keydown", async (e) => {
    if (e.key === "Enter") {
        const ville_search = search.value.trim();
        if (ville_search === "") {
            return
        } else {
            const meteo_search = await chercherMeteo(ville_search);
            console.log(meteo_search);
            if (meteo_search.ville === 'ville Introvable') {
                modal_loading(body, img_src);
                search.value = "";
                setTimeout(() => {
                    const dialog = document.querySelector("dialog");
                    console.log(dialog);
                    dialog.remove();
                }, 4000);
            } else {
                nom_ville.textContent = meteo_search.ville;
                region_ville.textContent = meteo_search.region;
                temperature_value.textContent = meteo_search.temperature;
                vitesse_value.textContent = meteo_search.vent;
                précipitations_value.textContent = meteo_search.precipitation;
                meteo(consiel_div, consiel, meteo_search);
                search.value = "";
            }
        }
    }
})