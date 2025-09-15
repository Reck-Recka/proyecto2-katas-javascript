
const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];

function includeProducts(include) {
    let palabra = [];
    for (let i = 0; i < include.length; i++) {
        if (include[i].includes('Camiseta')) {
            palabra.push(include[i]);
        }
    }
    console.log(palabra);

}

includeProducts(products)
