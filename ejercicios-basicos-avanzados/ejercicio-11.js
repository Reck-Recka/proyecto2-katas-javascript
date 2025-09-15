const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];
function averageWord(list) {
  let suma = 0;

  for (let i = 0; i < list.length; i ++) {
    let elemento = list[i];

    if (typeof elemento === "number") {
        suma += elemento;
    }

    else if (typeof elemento === "string") {
        suma += elemento.length;
    }
  }
  let promedio = suma / list.length;
  console.log(promedio);
}

averageWord(mixedElements);