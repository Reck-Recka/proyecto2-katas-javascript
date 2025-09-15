
// 2.1 Inserta dinamicamente en un html un div vacio con javascript.

const div1 = document.createElement("div");
document.body.appendChild(div1);

// 2.2 Inserta dinamicamente en un html un div que contenga una p con javascript.

const div2 = document.createElement("div");
const p = document.createElement("p");
div2.appendChild(p);
document.body.appendChild(div2);

// 2.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un loop con javascript.

const div3 = document.createElement("div");

for (let i = 0; i < 6; i++) {
    const p = document.createElement("p");
    div3.appendChild(p);
    
}
document.body.appendChild(div3);

// 2.4 Inserta dinamicamente con javascript en un html una p con el texto 'Soy dinámico!'.

const pdinamico = document.createElement("p");
pdinamico.textContent = "Soy dinámico";
document.body.appendChild(pdinamico);

// 2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.

const h2 = document.querySelector(".fn-insert-here");
h2.textContent = "Wubba Lubba dub dub";
document.body.appendChild(h2);

// 2.6 Basandote en el siguiente array crea una lista ul > li con los textos del array. const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ul = document.createElement("ul");

for (let i = 0; i < apps.length; i++) {
    const li = document.createElement("li");
    li.textContent = apps[i];
    ul.appendChild(li);
}

document.body.appendChild(ul);

// 2.7 Elimina todos los nodos que tengan la clase .fn-remove-me

const remove = document.querySelectorAll(".fn-remove-me");

for (let i = 0; i < remove.length; i++) {
    remove[i].remove();
}

// 2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div. Recuerda que no solo puedes insertar elementos con .appendChild.

const parrafo = document.createElement("p");

parrafo.textContent = "Voy en medio";

const divs = document.querySelectorAll("div");

document.body.insertBefore(parrafo, divs[1]);

// 2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase .fn-insert-here

const insert = document.querySelectorAll(".fn-insert-here");

for ( let i = 0; i < insert.length; i++) {
    const p = document.createElement("p");
    p.textContent = "Voy dentro!";
    insert[i].appendChild(p);
}
