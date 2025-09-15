
const select = document.getElementById('character-list');
const image = document.querySelector('.character-image');


fetch('https://thronesapi.com/api/v2/Characters')
    .then(response => response.json())
    .then(data => {
        
        data.forEach(character => {
            const option = document.createElement('option');
            option.value = character.imageUrl; 
            option.textContent = character.fullName; 
            select.appendChild(option);
        });
    })
    .catch(error => console.error('Error', error));

select.addEventListener('change', (e) => {
    const imageUrl = e.target.value;
    image.src = imageUrl;
});
