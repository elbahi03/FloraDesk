export async function chercherMeteo(pay) {    
    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(pay)}&count=1&language=fr&format=json`);
        const data = await response.json()
        if (!data.results || data.results.length <= 0) throw new Error("ville Introvable")
        const ville = data.results[0]
    console.log(ville);
    
        const cordonnes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${ville.latitude}&longitude=${ville.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&hourly=temperature_2m,precipitation_probability&timezone=auto`)
        const donnes = await cordonnes.json();        
        return {
            ville: ville.name,
            region: ville.admin1,
            temperature: donnes.current.temperature_2m,
            precipitation: donnes.current.precipitation,
            vent: donnes.current.wind_speed_10m
        }
    }
    catch (error) {
        console.log(error.message)
        return {
            ville : "ville Introvable"
        }
    }
}

// test :
const dataa = await chercherMeteo("BIR JDID");
console.log(dataa);

// function de consiel : 
export function consiel(data){
    console.log(data);
    
    const consiel = {};

    // temperature :
    console.log(data.temperature);
    console.log(data.temperature >= 11 && data.temperature <= 17);
    console.log(data.temperature >= 18 && data.temperature <= 25);
    
    
    
    if(data.temperature < 0 ){
        consiel.temperature = "Gel : Protéger immédiatement les plantes sensibles avec des voiles d'hivernage.";
    }else if( data.temperature >= 1 && data.temperature <= 5.99 ){
        consiel.temperature = "Très froid : Réduire l'arrosage et protéger les jeunes plants.";
    }else if( data.temperature >= 6 && data.temperature <= 10.99 ){
        consiel.temperature = "Froid : Surveiller les plantes tropicales et sensibles au froid.";
    }else if( data.temperature >= 11 && data.temperature <= 17.99 ){
        consiel.temperature = "Frais : Surveiller les plantes tropicales et sensibles au froid.";
    }else if( data.temperature >= 18 && data.temperature <= 25.99 ){
        consiel.temperature = "Idéal : Maintenir un arrosage normal selon les besoins des espèces.";
    }else if( data.temperature >= 26 && data.temperature <= 29.99 ){
        consiel.temperature = "Chaud : Vérifier régulièrement l'humidité du sol.";
    }else if( data.temperature >= 30 && data.temperature <= 34.99 ){
        consiel.temperature = "Forte chaleur : Augmenter la surveillance de l'arrosage et installer de l'ombrage si nécessaire.";
    }else if( data.temperature >= 35 ){
        consiel.temperature = "Chaleur extrême : Augmenter la surveillance de l'arrosage et installer de l'ombrage si nécessaire.";
    }
    console.log("problem :", consiel.temperature);
    

    // Vitesse du vent :
    if( data.vent >= 0 && data.vent <= 10.99 ){
        consiel.vent = "Vent faible : Conditions favorables pour les plantes extérieures.";
    }else if( data.vent >= 11 && data.vent <= 20.99 ){
        consiel.vent = "Vent léger : Vérifier l'humidité des pots exposés.";
    }else if( data.vent >= 21 && data.vent <= 29.99 ){
        consiel.vent = "Vent modéré : Surveiller les jeunes plants et les plantes fragiles.";
    }else if( data.vent >= 30 && data.vent <= 49.99 ){
        consiel.vent = "Vent assez fort : Installer des protections contre le vent et sécuriser les pots.";
    }else if( data.vent >= 50 && data.vent <= 69.99 ){
        consiel.vent = "Vent fort : Déplacer les plantes fragiles dans un endroit abrité.";
    }else if( data.vent >= 70 ){
        consiel.vent = "Vent violent : DSécuriser les installations et protéger la pépinière.";
    }

    // les precipitations :
    console.log(data.precipitation);
    
    if( data.precipitation === 0 ){
        consiel.precipitation = "Aucune pluie : Vérifier les besoins en arrosage des plantes.";
    }else if( data.precipitation >= 0.1 && data.precipitation <= 0.9 ){
        consiel.precipitation = "Pluie très faible : Vérifier l'humidité du substrat avant d'arroser.";
    }else if( data.precipitation >= 1 && data.precipitation <= 2.4 ){
        consiel.precipitation = "Pluie faible : Réduire l'arrosage des plantes exposées à la pluie.";
    }else if( data.precipitation >= 2.5 && data.precipitation <= 7.4 ){
        consiel.precipitation = "Pluie modérée : Suspendre temporairement l'arrosage extérieur si le substrat est humide.";
    }else if( data.precipitation >= 7.5 && data.precipitation <= 15 ){
        consiel.precipitation = "Forte pluie : Vérifier le drainage des pots et des zones de culture.";
    }else if( data.precipitation >= 15 && data.precipitation <= 30 ){
        consiel.precipitation = "Très forte pluie : Mettre les jeunes plants à l'abri et éviter l'accumulation d'eau.";
    }else if( data.precipitation > 30 ){
        consiel.precipitation = "Pluie intense : Protéger les cultures contre les inondations et les excès d'eau.";
    }

    console.log("hada fi conseil func :",consiel.precipitation);
    console.log("api :",consiel );
    
    return consiel;

}
