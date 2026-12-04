
// DOM time or should I say DOOM time 

// variables and stuff to check what state is on ein score etc..    
let current_state = '';
let current_question_index = '';
let score = 0;

const start_screen = document.getElementById('start-screen')
const quiz_screen = document.getElementById('quiz-screen')
const start_button = document.getElementById('start-quiz')
const dooms_card = document.getElementById('dooms-card')
const dunes_card = document.getElementById('dunes-card')

// to switch the state of the screen to qiz start or end
function start_quiz(state) {
    console.log("Selected track: " + state);

    start_screen.classList.add('hidden')
    quiz_screen.classList.remove('hidden')

    current_state = state
    current_question_index = 0
    

    //function to load the nest quesiton 
}


// see if a button is clicked 
start_button.addEventListener('click', function(){
    start_quiz('general');
});

dooms_card.addEventListener('click', function(){
    start_quiz('doom');
});

dunes_card.addEventListener('click', function() {
    start_quiz('dune');
});

// Questions and qiuz data workins
const quiz_data = {
    doom: [ {
        question: "What is Doctor Doom's primary nation of origin?",
        options: ["Latveria", "Symkaria", "Wakanda", "Madripoor"],
        answer: "Latveria"
    },
    {
        question: "What did loki become at the end of Loki Season 2?",
        options: ["Died", "Became a kang variant", "Master of stories and controls the timelines", "the one with the time"],
        answer: "the master of stories and controls the timelines"
    }
    //more questions to add
    ],

    dune: [
        {
            question: "What is the valuable spice found on Arrakis called?",
            option: ["Melange", "Arakis-Tea", "kardasheve", "Infinity sand"],
            answer: "Melange"
        },
        //more quiestions!
    ]
}



