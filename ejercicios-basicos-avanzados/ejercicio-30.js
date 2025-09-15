
const tracks = [
  { title: 'Enter Sandman', genre: 'Metal' },
  { title: 'Back in Black', genre: 'Rock' },
  { title: 'Bohemian Rhapsody', genre: 'Rock' },
  { title: 'Blinding Lights', genre: 'Pop' },
  { title: 'Old Town Road', genre: 'Country' },
  { title: 'Smells Like Teen Spirit', genre: 'Grunge' },
  { title: 'Bad Guy', genre: 'Pop' },
  { title: 'Thunderstruck', genre: 'Rock' },
  { title: 'Hotel California', genre: 'Rock' },
  { title: 'Stairway to Heaven', genre: 'Rock' }
];

const generos = {
    'Metal': [],
    'Rock': [],
    'Pop': [],
    'Country': [],
    'Grunge': []
}

for (const element of tracks) {
    if (element.genre === 'Metal') {
        generos['Metal'].push(element.title);
    }
    
}

for (const element of tracks) {
    if (element.genre === 'Rock') {
        generos['Rock'].push(element.title);
    }
    
}

for (const element of tracks) {
    if (element.genre === 'Pop') {
        generos['Pop'].push(element.title);
    }
    
}

for (const element of tracks) {
    if (element.genre === 'Country') {
        generos['Country'].push(element.title);
    }
    
}

for (const element of tracks) {
    if (element.genre === 'Grunge') {
        generos['Grunge'].push(element.title);
    }
    
}

console.log(generos);