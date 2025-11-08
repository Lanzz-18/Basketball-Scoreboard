let score = document.querySelector(".score");
const addOne = document.querySelector(".add-1");
const addTwo = document.querySelector(".add-2");
const addThree = document.querySelector(".add-3");

function addingOne(scoreId){
    let currentScore = document.getElementById(scoreId);
    currentScore.textContent = parseInt(currentScore.textContent) + 1;
}

function addingTwo(scoreId){
    let currentScore = document.getElementById(scoreId);
    currentScore.textContent = parseInt(currentScore.textContent) + 2;
}

function addingThree(scoreId){
    let currentScore = document.getElementById(scoreId);
    currentScore.textContent = parseInt(currentScore.textContent) + 3;
}

function clearScore(scoreId){
    let currentScore = document.getElementById(scoreId);
        currentScore.textContent = 0;

}