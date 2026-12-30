let attempts = 10;
let randomNumber = Math.floor(Math.random() * 100);
let btnSubmit = document.querySelector('button');
let userInut = document.getElementById('guess');

function checkGuess(){
  let feedback = document.getElementById('feedback');
  let guess = parseInt(userInut.value);

  while(attempts > 0){
    if(guess === randomNumber){
      feedback.innerHTML = 'Congratulations !';
      break;
    } else if(guess < randomNumber){
      feedback.innerHTML = 'Too Low! Try again.';
    } else{
      feedback.innerHTML = 'Too high! Try again.'
    }

    attempts --;

    if(attempts === 0){
      feedback.innerHTML = `Sorry, you're out of attempts! The correct number was ${randomNumber}.`
    };
    break;
  }
}
btnSubmit.addEventListener('click', checkGuess);