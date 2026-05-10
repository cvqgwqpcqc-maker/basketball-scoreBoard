function updateScore() {
    // Implementation for updating score

}   
function resetScore() {
    // Implementation for resetting score   
}
 let score = document.getElementById("score");
 let guestScore = document.getElementById("guest-score");

function add1(score) {
    // Implementation for adding 1 point
   
    score.textContent = parseInt(score.textContent) + 1;
}
function add2(score) {
    // Implementation for adding 2 points
    
    score.textContent = parseInt(score.textContent) + 2;
}
function add3(score) {
    // Implementation for adding 3 points
   
    score.textContent = parseInt(score.textContent) + 3;
}   
function reset(score) {
    // Implementation for resetting the score
    
    score.textContent = 0;
    
}   

