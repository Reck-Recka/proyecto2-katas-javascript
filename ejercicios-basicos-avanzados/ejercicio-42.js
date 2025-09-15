
const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(lista, item1, item2) {
    let change = lista[item1];

    lista[item1] = lista[item2];
    lista[item2] = change;
    console.log(lista);
}

swap(fantasticFour, 0, 3);