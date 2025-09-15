
// 1.1 Usa querySelector para mostrar por consola el botón con la clase .showme

const boton = document.querySelector(".showme");
console.log(boton);

// 1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado

const title = document.querySelector("#pillado");
console.log(title);

//1.3 Usa querySelector para mostrar por consola todos los p

const parrafo = document.querySelectorAll("p");
console.log(parrafo)

// 1.4 Usa querySelector para mostrar por consola todos los elementos con la clase.pokemon

const pokemon = document.querySelectorAll(".pokemon");
console.log(pokemon);

// 1.5 Usa querySelector para mostrar por consola todos los elementos con el atributo data-function="testMe".

const span = document.querySelectorAll(`span[data-function="testMe"]`);
console.log(span);

// 1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo data-function="testMe".

console.log(span[2]);
