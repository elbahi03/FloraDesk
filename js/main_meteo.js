import { close_btn, meteo } from "./ui.js";
import { chercherMeteo, consiel } from "./api.js";

const nom_ville = document.querySelector("#nom_ville");
const region_ville = document.querySelector("#region_ville");
const temperature_value = document.querySelector("#temperature_value");
const vitesse_value = document.querySelector("#vitesse_value");
const précipitations_value = document.querySelector("#précipitations_value");
const consiel_div = document.querySelector("#consiel");



const meteo_data = await chercherMeteo("asfi");
console.log("meteo_data", meteo_data);


nom_ville.textContent = meteo_data.ville;
region_ville.textContent = meteo_data.region;
temperature_value.textContent = meteo_data.temperature;
vitesse_value.textContent = meteo_data.vent;
précipitations_value.textContent = meteo_data.precipitation;

meteo(consiel_div,consiel, meteo_data);



close_btn();