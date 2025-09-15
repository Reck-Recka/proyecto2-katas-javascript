
/*
1.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el
evento click que ejecute un console log con la información del evento del click
*/

const button = document.createElement("button");
button.id = "btnToClick";          
button.textContent = "Click me";    

document.body.appendChild(button);

button.addEventListener("click", function(event) {
    console.log("Evento click:", event);
});

/*
1.2 Añade un evento 'focus' que ejecute un console.log con el valor del input.
*/

const inputFocus = document.querySelector(".focus");

inputFocus.addEventListener("focus", function() {
    console.log("Valor del input al hacer focus:", inputFocus.value);
});


/*
1.3 Añade un evento 'input' que ejecute un console.log con el valor del input.
*/

const inputValue = document.querySelector(".value");

inputValue.addEventListener("input", function() {
    console.log("Valor actual del input:", inputValue.value);
});
