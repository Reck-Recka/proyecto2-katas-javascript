
const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function findArrayIndex(array, text) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === text) {
            console.log(i);
            return i;
        } 
        
    }
}

findArrayIndex(mainCharacters, "Luke");

function removeItem(array, text) {
    const borrar = findArrayIndex(array, text);

    if (borrar !== undefined) {
        mainCharacters.splice(borrar, 1);
        console.log(mainCharacters);
    }
}

removeItem(mainCharacters, "Luke");