"use strict" //tells browser to enforce sricter js rules//

const charactersContainer = document.querySelector('#characters-container'); //selects the container element//

fetch('https://rickandmortyapi.com/api/character')  // fetch data from API, a built in function to make network request to the given url//
  .then(response => response.json())        // converts response to json parse a usable js object//
  .then(data => {                           // work with the parse data// 
    const characters = data.results;       // contains an array of data object (20 characters by default) stored in characters

    characters.forEach(character => {     // loop through each character (holds name, status & species) //
      const characterElement = document.createElement('div');  // creates a new empty div//
      characterElement.className = 'card';  // assigns a class name for css styling//
      characterElement.innerHTML =  // set the html inside the new div created, for each character //
      `    
        <img src="${character.image}" alt="${character.name}" class="character-image">
        <p class="character-detail"><span class="attribute"> Name : </span> ${character.name}</p>
        <p class="character-detail"><span class="attribute"> Status : </span> ${character.status}</p>
        <p class="character-detail"><span class="attribute"> Species </span> ${character.species}</p>
      `;
      charactersContainer.appendChild(characterElement); // adds the created div to characterContainer //
    });
  })
  .catch(error => {                          // handles errors//
    console.log('Hubo Un error');
  });