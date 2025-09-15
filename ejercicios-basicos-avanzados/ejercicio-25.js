
const movies = [
  { title: 'The Matrix', releaseYear: 1999 },
  { title: 'Star Wars: Episode IV – A New Hope', releaseYear: 1977 },
  { title: 'Inception', releaseYear: 2010 },
  { title: 'Jurassic Park', releaseYear: 1993 },
  { title: 'The Shawshank Redemption', releaseYear: 1994 },
  { title: 'Pulp Fiction', releaseYear: 1994 },
  { title: 'Avatar', releaseYear: 2009 },
  { title: 'The Dark Knight', releaseYear: 2008 },
  { title: 'Fight Club', releaseYear: 1999 },
  { title: 'Forrest Gump', releaseYear: 1994 }
];

let anteriores2000 = 0;
let posteriores2000 = 0;

for (const element of movies) {
    if (element.releaseYear <= 2000) {
        anteriores2000++;
    } else {
        posteriores2000++;
    }
    
}

console.log("Películas de antes del 2000", anteriores2000);
console.log("Películas después del 2000", posteriores2000);

