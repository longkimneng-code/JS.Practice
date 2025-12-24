
const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {

  // 1 - Random color for card
  let cardColor = randomColor();

  // 2 - Set card text
  let cardText = `Hello`;

  // 3 - Set card footer
  let cardFooterDiv = document.createElement('div');
  cardFooterDiv.className = 'card-footer';

  // Create card element
  let card = document.createElement('div');
  card.className = 'card';
  card.style.backgroundColor = cardColor;

  //  4 - Manage footer button
  let footerButton = document.createElement('button');
  footerButton.className = 'footer-button';
  footerButton.textContent = 'Remove Card';
  footerButton.addEventListener('click', function () {
    card.remove();
  });

  // 5 - Add card to containers
  let container = document.querySelector('.container');
  let p = document.createElement('p');
  p.textContent = cardText;
  card.appendChild(p);
  card.appendChild(cardFooterDiv);
  cardFooterDiv.appendChild(footerButton);
  container.appendChild(card);
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);
