
const toys = [
    {id: 5, name: 'Transformers'},
    {id: 11, name: 'LEGO'},
    {id: 23, name: 'Hot Wheels'},
    {id: 40, name: 'Rascador de gato'},
    {id: 40, name: 'FurReal Friends gato interactivo'},
    {id: 60, name: 'Nerf Blaster'},
    {id: 71, name: 'Sylvanian Families - Familia gato'}
];

function toystore(games) {
    let muñeco = [];

    for (const element of games) {
        if (!element.name.includes("gato")) {
            muñeco.push(element);
        }

    }
    console.log(muñeco);
}

toystore(toys);