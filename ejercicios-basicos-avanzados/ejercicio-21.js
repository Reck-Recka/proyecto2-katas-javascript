
const users = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];

function menorage(usuarios) {

    console.log(`Usuarios menores de edad:`);
    for (const element of usuarios) {
        if (element.years < 18) {
            console.log(element.name);
        }
    }
    console.log(`Usuarios mayores de edad:`);
    for (const element of usuarios) {
        if (element.years >= 18) {
            console.log(element.name);
        }
    }

}
menorage(users);