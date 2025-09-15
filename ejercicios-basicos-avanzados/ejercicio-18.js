
const placesToTravel = [
  { id: 5, name: "Japan" },
  { id: 11, name: "Venecia" },
  { id: 23, name: "Murcia" },
  { id: 40, name: "Santander" },
  { id: 44, name: "Filipinas" },
  { id: 59, name: "Madagascar" },
];

function deleteId(names) {
  for (let i = 0; i < names.length; i++) {
    if (names[i].id === 11 || names[i].id === 40) {
      names.splice(i, 1);
    } 
  }
  console.log(names);
}

deleteId(placesToTravel);
