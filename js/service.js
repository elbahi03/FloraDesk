const planets = JSON.parse(localStorage.getItem("planets")) || [] ;

//// functions de dashboard : ----------------------------------------------------------------------------

// function de Total de références :
export async function reference_total(){
     const filtre = new Set()
    if(planets.length !== 0 ){

       
        planets.forEach(planet => {
            filtre.add(planet.category)
        });
        console.log(filtre)
        //const filtre = planets.reduce((count, planet) =>{
        //     if(!count.include(planet.category)){
        //         count.push(planet.category)
        //     }
        //     return count ;
        // },[])
        return filtre.size ;
    }else {
        const response = await fetch('./data/plants.json');
        const data = await response.json();
            data.plants.forEach(planet => {
            filtre.add(planet.category)
            });
            console.log(filtre);
            
            return filtre.size ;
        // const data_planets =  data.plants.reduce((count, planet) =>{
        //     if(!count.includes(planet.category)){
        //         count.push(planet.category)
        //     }
        //     console.log(count);
            
        //     return count ;
        // },[])
        // console.log(data_planets.length);
        
        // return data_planets.length ;
    }
}

// function de Quantité globale d'unités en stock :
export async function nbr_qte() {
    if(planets.length !== 0){
        let total = planets.reduce((count, planet)=>{
            return count +  planet.quantity;
        })
        return total;
    }else{
        const response = await fetch('./data/plants.json');
        const data = await response.json();
        let total = data.plants.reduce((count, planet) => {
            return count +  planet.quantity;
        }, 0)
        console.log(total);
        return total;
    }
}

// function de Valeur financière totale de l'inventaire :
export async function inv_total() {
    if(planets.length !== 0){
        const filtre = planets.reduce((count, planet) =>{
            return count + (planet.quantity *  planet.price) ;
        },0)

        return filtre;
    }else {
        const response = await fetch('./data/plants.json');
        const data = await response.json();
        const data_planets =  data.plants.reduce((count, planet) =>{            
            return count + (planet.quantity *  planet.price) ;
        },0);
        return data_planets ;
    }
}

// function de nbr plannet en stock critique :
export async function nbr_critique(){
    if(planets.length !== 0){
        const filtre = planets.filtre((e) => e.quantity <= 5);
        return filtre.length
    } else {
        const response = await fetch('./data/plants.json');
        const data = await response.json();
        const planet = data.plants
        const filtre = planet.filter((e) => e.quantity <= 5);
        return filtre.length;
    }
}

// last 4 planet :
export async function last(){
    if(planets.length !== 0){
        let last = []
       for(let i = planets.length-1 ; i>= planets.length-4 ; i--){
        last.push(planets[i]);
       }
       return last ;
    } else {
        const response = await fetch('./data/plants.json');
        const data = await response.json();
        const planet = data.plants;
        let last = []
       for(let i = planet.length-1 ; i>= planet.length-4 ; i--){
        last.push(planet[i]);
       }
       return last ;
    }
}