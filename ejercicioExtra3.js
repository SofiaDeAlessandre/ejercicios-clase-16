// Encuentra la película más corta y analiza los títulos largos 
// Supón que tienes una lista de películas con su duración en minutos: 
// const movies = [ 
// { title: 'El Señor de los Anillos', duration: 200 }, 
// { title: 'Inception', duration: 148 }, 
// { title: 'Matrix', duration: 136 }, 
// { title: 'Toy Story', duration: 81 }, 
// { title: 'Coco', duration: 105 } 
// ]; 
// Queremos: 
// o Encontrar la película más corta en duración. 
// o De las películas restantes, quedarnos con aquellas cuyo título tenga 
// más de 10 caracteres. 
// o Crear una lista de los títulos largos en minúsculas. 
// o Imprime en la consola: 
// o El título de la película más corta. 
// o La lista de títulos largos en minúsculas.

const movies = [ 
{ title: 'El Señor de los Anillos', duration: 200 }, 
{ title: 'Inception', duration: 148 }, 
{ title: 'Matrix', duration: 136 }, 
{ title: 'Toy Story', duration: 81 }, 
{ title: 'Coco', duration: 105 } 
];

let peliculaMasCorta = movies[0] //1

for (let i = 1; i < movies.length; i++) {
    let peliculaActual = movies[i];
    if (peliculaActual.duration < peliculaMasCorta.duration) {
        peliculaMasCorta = peliculaActual;
    }
}

console.log(peliculaMasCorta)

let peliculasRestantes = movies.filter(movie => movie.title !== peliculaMasCorta.title) //2
console.log(peliculasRestantes)

let peliculas10Caracteres = peliculasRestantes.filter((pelicula) => pelicula.title.length > 10)
console.log(peliculas10Caracteres)

let arrayTitulosLargos = peliculas10Caracteres.map(pelicula => pelicula.title.toLowerCase()) //3
console.log(arrayTitulosLargos)

console.log(peliculaMasCorta.title) //4
console.log(arrayTitulosLargos) //5


