
const image = document.querySelector('.random-image');

const randomId = Math.floor(Math.random() * 151) + 1;

fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
    .then(response => response.json())
    .then(data => {
        image.src = data.sprites.other['official-artwork'].front_default;
    })
    .catch(error => console.error('Error', error));
