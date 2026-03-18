function getCharacters(done){
    //  petición a la API de Rick y Morty
    const results = fetch("https://rickandmortyapi.com/api/character");

    results
        .then(response => response.json())

        .then(data => {
            done(data) // función que recibe los datos para procesarlos
    });
}


getCharacters(data => {

    data.results.forEach(personaje => {
        // bloque de HTML con la info de cada personaje
        const article = document.createRange().createContextualFragment(/*html*/`
            <article>
                <div class="image container">
                    <img src="${personaje.image}" alt="personaje">
                </div>

                <h2>${personaje.name}</h2>
                <span>${personaje.status}</span>

            </article>
            `);

            const main = document.querySelector("main");
            // busca el contenedor principal donde van los personajes
            main.append(article); // insertar al HTML dentro del main
    })
});