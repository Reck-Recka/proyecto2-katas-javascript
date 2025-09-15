const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];
function removeDuplicates(list) {
  const listaSinDuplicados = [];

  for (let i = 0; i < list.length; i++) {
    const listaTemporal = list[i];

    if (!listaSinDuplicados.includes(listaTemporal)) {
        listaSinDuplicados.push(listaTemporal);
    }
  }
  console.log(listaSinDuplicados);
}

removeDuplicates(duplicates);