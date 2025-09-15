
const alien = {
    name: 'Xenomorph',
    species: 'Xenomorph XX121',
    origin: 'Unknown',
    weight: 180
};

function ovni(extraterrestre) {
  for (const key in extraterrestre) {
    console.log(`La propiedad ${key} tiene cómo valor: ${extraterrestre[key]}`);
  }
}

ovni(alien);