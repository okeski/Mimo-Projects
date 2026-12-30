"use strict"

const questions = [
  'What is the capital if France',
  'Who painted the Mona Lisa'
];

const choicesArray = [['Paris', 'London', 'Berlin', 'Madrid'], 
['Van Gogh', 'Picasso', 'Da Vinci', 'Rambrandt']
];

const correctAnswers = ['Paris', 'Da Vinci'];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.querySelector('#question');
const choicesEl = document.querySelector('#choices');
const resultEl = document.querySelector('#result');

//attach listerner//
choicesEl.addEventListener('click', (e)=>{
  if(e.target.tagName !== 'BUTTON') return; // ignor outbuto
  checkAnswer(e.target);
});


function displayQuestion() {
  
  if(currentQuestionIndex < questions.length){
    questionEl.innerHTML = questions[currentQuestionIndex];

    //rebuild button each time//
    choicesEl.innerHTML = " ";
    choicesArray[currentQuestionIndex].forEach((choice, i)=>{
      const btn = document.createElement('button');
      btn.id = `choice${i + 1}`;
      btn.innerHTML = choice;
      btn.value = choice;
      choicesEl.appendChild(btn);
    });

  } else {
    resultEl.innerHTML = `You scored ${score} out of ${questions.length}!`;
    questionEl.innerHTML = " ";
    choicesEl.innerHTML = " ";
  }
}

function checkAnswer(button) {
  
  if (button.value === correctAnswers[currentQuestionIndex]){
    score++;
  }
  currentQuestionIndex++;
  displayQuestion();
}

for(let i=0; i< 4; i++){
  document.querySelector(`#choice${i+1}`).addEventListener('click', checkAnswer);
}

displayQuestion();
