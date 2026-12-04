const planets = JSON.parse(localStorage.getItem("plants")) || [];
let id = JSON.parse(localStorage.getItem("id")) || 120;

async function save_donnes() {
    try {
        const responce = await fetch('/data/plants.JSON');
        if (!responce.ok) throw new Error("on a erreur de serveur", responce.status);
        const data = await responce.json();
        console.log(data);

        let data_data = data.plants
        if (data_data.length <= 0) throw new Error("data en serveur est vide");
        for (const element of data.plants) {
            planets.push(element);
        }
        id = planets.length;
        localStorage.setItem("plants", JSON.stringify(planets));
        localStorage.setItem("id", JSON.stringify(id));
    } catch (error) {
        console.error(error);
    }
}

if (planets.length === 0) {
    save_donnes();
}

//// functions de dashboard : ----------------------------------------------------------------------------

// function de Total de références :
export async function reference_total() {
    const filtre = new Set()
    if (planets.length !== 0) {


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
        return filtre.size;
    } else {
        const response = await fetch('./data/plants.json');
        const data = await response.json();
        data.plants.forEach(planet => {
            filtre.add(planet.category)
        });
        console.log(filtre);

        return filtre.size;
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
// reduce : 
// function de Quantité globale d'unités en stock :
export async function nbr_qte() {
    if (planets.length !== 0) {
        let total = planets.reduce((count, planet) => {
            return count + planet.quantity;
        }, 0);
        return total;
    } else {
        const response = await fetch('./data/plants.json');
        const data = await response.json();
        let total = data.plants.reduce((count, planet) => {
            return count + planet.quantity;
        }, 0)
        return total;
    }
}

// function de Valeur financière totale de l'inventaire :
export async function inv_total() {
    if (planets.length !== 0) {
        const filtre = planets.reduce((count, planet) => {
            return count + (planet.quantity * planet.price);
        }, 0)

        return filtre;
    } else {
        const response = await fetch('./data/plants.json');
        const data = await response.json();
        const data_planets = data.plants.reduce((count, planet) => {
            return count + (planet.quantity * planet.price);
        }, 0);
        return data_planets;
    }
}

// function de nbr plannet en stock critique :
export async function nbr_critique() {
    if (planets.length !== 0) {
        const filtre = planets.filter((e) => e.quantity <= 5);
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
export async function last() {
    if (planets.length !== 0) {
        let last = []
        for (let i = planets.length - 1; i >= planets.length - 4; i--) {
            last.push(planets[i]);
        }
        return last;
    } else {
        const response = await fetch('./data/plants.json');
        const data = await response.json();
        const planet = data.plants;
        let last = []
        for (let i = planet.length - 1; i >= planet.length - 4; i--) {
            last.push(planet[i]);
        }
        return last;
    }
}

//// functions de plants : ----------------------------------------------------------------------------


// function affiche all element :
export async function getAll() {
    if (planets.length !== 0) {
        return planets;
    } else {
        try {
            const responce = await fetch('./data/plants.json');
            if (!responce.ok) throw new Error("erreur : on a problem de server", responce.status);
            const data = responce.json();
            return data.plants;
        } catch (erreur) {
            console.error(erreur);
            return { ok: false, message: "on a problem en server, reessaye autre fois" }
        }
    }
}

// function affiche planet avec id :
export async function getById(id) {
    if (planets.length !== 0) {
        return planets.find((e) => e.id === id);
    } else {
        try {
            const responce = await fetch('./data/plants.json');
            if (!responce.ok) throw new Error("erreur : on a problem de server", responce.status);
            const data = await responce.json();
            return data.plants.find((e) => e.id === id);
        } catch (erreur) {
            console.error(erreur);
            return { ok: false, message: "on a problem en server, reessaye autre fois" }
        }
    }
}

// function affiche plant avec categorie :
export async function getBycategorie(category) {
    if (planets.length !== 0) {
        return planets.filter((e) => e.category === category);
    } else {
        try {
            const responce = await fetch('./data/plants.json');
            if (!responce.ok) throw new Error("erreur : on a problem de server", responce.status);
            const data = await responce.json();
            return data.plants.filter((e) => e.category === category);
        } catch (erreur) {
            console.error(erreur);
            return {
                ok: false,
                message: "on a problem en server, reessaye autre fois"
            }
        }
    }
}

// function affiche les plant avec nom et nom scientific :
export async function getByrecherche(name) {
    const recherche = new Set();
    name = name.toLowerCase();
    if (planets.length !== 0) {
        const nom_list = planets.filter((e) => e.name.toLowerCase().includes(name));
        const science_list = planets.filter((e) => e.scientificName.toLowerCase().includes(name));
        nom_list.forEach(planet => {
            recherche.add(planet)
        });
        science_list.forEach(planet => {
            recherche.add(planet)
        });
        return recherche;
    } else {
        try {
            const responce = await fetch('./data/plants.json');
            if (!responce.ok) throw new Error("erreur : on a problem de server", responce.status);
            const data = await responce.json();
            const nom_list = data.filter((e) => e.name.toLowerCase().includes(name));
            const science_list = data.filter((e) => e.scientificName.toLowerCase().includes(name));
            nom_list.forEach(planet => {
                recherche.add(planet)
            });
            science_list.forEach(planet => {
                recherche.add(planet)
            });
            return recherche;
        } catch (erreur) {
            console.error(erreur);
            return {
                ok: false,
                message: "on a problem en server, reessaye autre fois"
            }
        }
    }
}

// function ajouter un planet (create) :
export async function create_plant(data) {
    if (data.name.length === 0) {
        throw new Error("votre nom de planet est vide .");
    }

    if (data.scientificName.length === 0) {
        throw new Error("votre scientificName de planet est vide .");
    }

    if (data.category.length === 0) {
        throw new Error("votre category de planet est vide .");
    }

    if (data.exposition.length === 0) {
        throw new Error("votre exposition de planet est vide .");
    }

    if (data.watering.length === 0) {
        throw new Error("votre watering de planet est vide .");
    }

    if (data.image !== null && data.image.length > 0) {
        const virifier = new URL(data.image);
        console.log(data.image);
        if (virifier.protocol !== "http:" && virifier.protocol !== "https:") {
            data.image = null;
        }
    } else if (data.image.length === 0) {
        data.image = null;
    }
    console.log(typeof (data.quantity));

    if (data.quantity === null) {
        throw new Error("votre quantity de planet est vide .");
    } else if (data.quantity < 0) {
        throw new Error("votre quantity est negative !!");
    } else if (typeof (data.quantity) !== 'number') {
        throw new Error("votre quantity est text !!");
    }

    if (data.price < 0) {
        throw new Error("votre price est negative !!");
    } else if (typeof (data.quantity) !== 'number') {
        throw new Error("votre price est text !!");
    }

    if (planets.length !== 0) {
        id++
        localStorage.setItem("id", JSON.stringify(id));
        data.id = `plt-${id}`;
        planets.push(data);
        console.log(data);
        console.log(data.image);
        localStorage.setItem("plants", JSON.stringify(planets));
        return {
            ok: true,
            message: "creation est validie",
            data: data
        }
    } else {
        save_donnes();
        data.id = `plt-001-${id++}`;
        planets.push(data);
        localStorage.setItem("plants", JSON.stringify(planets));
        console.log(data);
        return {
            ok: true,
            message: "creation est validie",
            data: data
        }
    }
}


// function de modifier les infos d'un plant (update) :
export async function modifier_plant(id, data) {
    try {
        if (data.name.length === 0) {
            throw new Error("votre nom de planet est vide .");
        }

        if (data.scientificName.length === 0) {
            throw new Error("votre scientificName de planet est vide .");
        }

        if (data.category.length === 0) {
            throw new Error("votre category de planet est vide .");
        }

        if (data.exposition.length === 0) {
            throw new Error("votre exposition de planet est vide .");
        }

        if (data.watering.length === 0) {
            throw new Error("votre watering de planet est vide .");
        }


        if (data.image !== null && data.image.length > 0) {
            const virifier = new URL(data.image);
            console.log(data.image);
            if (virifier.protocol !== "http:" && virifier.protocol !== "https:") {
                data.image = null;
            }
        } else if (data.image.length === 0) {
            data.image = null;
        }

        if (data.quantity === null) {
            throw new Error("votre quantity de planet est vide .");
        } else if (data.quantity < 0) {
            throw new Error("votre quantity est negative !!");
        } else if (typeof (data.quantity) !== "number") {
            throw new Error("votre quantity est text !!");
        }

        if (data.price < 0) {
            throw new Error("votre price est negative !!");
        } else if (typeof (data.quantity) !== "number") {
            throw new Error("votre price est text !!");
        }
        if (planets.length !== 0) {

            const index = planets.findIndex((e) => e.id === id);
            if (index < 0) {
                throw new Error("cette plant n'est pas trouve");
            } else {
                planets[index].name = data.name;
                planets[index].scientificName = data.scientificName;
                planets[index].category = data.category;
                planets[index].exposition = data.exposition;
                planets[index].watering = data.watering;
                planets[index].quantity = data.quantity;
                planets[index].price = data.price;
                planets[index].image = data.image;
                localStorage.setItem("plants", JSON.stringify(planets));
                return {
                    ok: true,
                    message: "modifier est validie",
                    data: planets[index]
                }
            }
        } else {
            save_donnes();
            const index = planets.findIndex((e) => e.id === id);
            planets[index].name = data.name;
            planets[index].scientificName = data.scientificName;
            planets[index].category = data.category;
            planets[index].exposition = data.exposition;
            planets[index].watering = data.watering;
            planets[index].quantity = data.quantity;
            planets[index].price = data.price;
            planets[index].image = data.image;
            localStorage.setItem("plants", JSON.stringify(planets));
            return {
                ok: true,
                message: "modifier est validie",
                data: planets[index]
            }
        }
    } catch (erreur) {
        console.error("on a erreur");
        return {
            ok: false,
            message: erreur,
            data: data
        }
    }
}

// function de suprimer un plant :
export async function suprimer_plant(id) {
    try {
        if (planets.length !== 0) {
            const index = planets.findIndex((e) => e.id === id);
            if (index < 0) {
                throw new Error("cette id n'est pas trouve");
            } else {
                planets.splice(index, 1);
                localStorage.setItem("plants", JSON.stringify(planets));
                return {
                    ok: true,
                    message: "suprimation est valide",
                    id: id
                }
            }
        } else {
            save_donnes();
            const index = planets.findIndex((e) => e.id === id);
            if (index < 0) {
                throw new Error("cette id n'est pas trouve");
            } else {
                planets.splice(index, 1);
                localStorage.setItem("plants", JSON.stringify(planets));
                return {
                    ok: true,
                    message: "suprimation est valide",
                    id: id
                }
            }
        }
    } catch (erreur) {
        return {
            ok: true,
            message: erreur,
            id: id
        }
    }
}