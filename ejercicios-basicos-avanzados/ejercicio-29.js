
const starWarsMovies = [
  { title: 'A New Hope', releaseYear: 1977 },
  { title: 'The Empire Strikes Back', releaseYear: 1980 },
  { title: 'Return of the Jedi', releaseYear: 1983 },
  { title: 'The Phantom Menace', releaseYear: 1999 },
  { title: 'Attack of the Clones', releaseYear: 2002 },
  { title: 'Revenge of the Sith', releaseYear: 2005 },
  { title: 'The Force Awakens', releaseYear: 2015 },
  { title: 'The Last Jedi', releaseYear: 2017 },
  { title: 'The Rise of Skywalker', releaseYear: 2019 },
  { title: 'Rogue One', releaseYear: 2016 },
  { title: 'Solo', releaseYear: 2018 }
];


const decada = {
    '1970': [],
    '1980': [],
    '1990': [],
    '2000': [],
    '2010': []
}

console.log("Películas decada de los 70:");
for (const element of starWarsMovies) {
    if (element.releaseYear < 1980) {
        decada['1970'].push(element);
    }
}

console.log("Películas decada de los 80:")
for (const element of starWarsMovies) {
    if (element.releaseYear < 1990 && element.releaseYear >= 1980) {
        decada['1980'].push(element);
    }
    
}

console.log("Películas decada de los 90:");
for (const element of starWarsMovies) {
    if (element.releaseYear < 2000 && element.releaseYear >= 1990) {
        decada['1990'].push(element);
    }
    
}

console.log("Películas decada del 2000:");
for (const element of starWarsMovies) {
    if (element.releaseYear < 2010 && element.releaseYear >= 2000) {
        decada['2000'].push(element);
    }
    
}

console.log("Películas decada del 2010:");
for (const element of starWarsMovies) {
    if (element.releaseYear < 2020 && element.releaseYear >= 2010) {
        decada['2010'].push(element);
    }
    
}

console.log(decada);
