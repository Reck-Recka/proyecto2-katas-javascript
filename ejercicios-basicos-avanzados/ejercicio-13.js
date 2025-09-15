
const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];

function nameFinder(nameList, nombre) {

  for (let i = 0; i < nameList.length; i++) {
    if (nameList[i] === nombre) {
      console.log(nameList[i], true, i);
    }
    else if (nameList[i] != nombre) {
      console.log(i, false, nameList[i])
    }
  }

}

nameFinder(names, 'Peter')