
const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumNumbers(numberList) {
  let numero = 0;

  for (let i = 0; i < numberList.length; i++) {
    numero += numberList[i];
  }
  console.log(numero)
}

sumNumbers(numbers);