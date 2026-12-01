export async function chercherMeteo(pay) {    
    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(pay)}&count=1&language=fr&format=json`);
        const data = await response.json()
        if (!data.results || data.results.length <= 0) throw new Error("ville Introvable")
        const ville = data.results[0]
        const cordonnes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${ville.latitude}&longitude=${ville.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&hourly=temperature_2m,precipitation_probability&timezone=auto`)
        const donnes = await cordonnes.json();        
        return {
            ville: ville.name,
            temperature: donnes.current.temperature_2m,
            precipitation: donnes.current.precipitation,
            vent: donnes.current.wind_speed_10m
        }
    }
    catch (error) {
        console.log(error.message)
    }
}

// const dataa = await chercherMeteo("Bir jdid");
// console.log(dataa);
