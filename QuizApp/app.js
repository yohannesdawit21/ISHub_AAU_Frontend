const form = document.querySelector(".quiz-form");
const questions =  document.querySelectorAll(".question");
const result = document.querySelector(".result");
const correctAnswers = ['D','B','C','B','D'];
let score = 0;

form.addEventListener('submit', (e) =>{
    // Your code
    e.preventDefault();
    userAnswers = [
        form.q1.value,
        form.q2.value,
        form.q3.value,
        form.q4.value,
        form.q5.value,
    ];
    userAnswers.forEach((ans , index)=>{
        if(ans === correctAnswers[index]){
            questions[index].classList.add('correct-answer')
            score ++;
        }
        else{
            questions[index].classList.add('wrong-answer');
        }
     
    });
    
    result.classList.remove('hide');
    scrollTo(0,0);
    result.firstChild.textContent =  ` your score was ${score} points `;
   


});