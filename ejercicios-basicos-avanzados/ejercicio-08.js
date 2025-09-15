
const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];
function findLongestWord(stringList) {
  let nombreLargo = stringList[0];

  for (let i = 0; i < stringList.length; i++) {
    if (nombreLargo.length < stringList[i].length) {
      nombreLargo = stringList[i];
    }
  }
  console.log(nombreLargo);
}

findLongestWord(avengers);