const ratingSection = document.getElementById('start_section');
const btnScore  = document.getElementsByClassName('btn_score');
const submitBtn = document.getElementById('submit');
const scoreDisplay = document.getElementById('rate_score');
const thankSection = document.getElementById('end_section');
var rateScore = 0; 

// btnScore script
for(let i = 0; i < btnScore.length; i++){
    btnScore[i].addEventListener("click",score_listener);
}
function score_listener(event){
    for(let i = 0; i < btnScore.length; i++){
    btnScore[i].classList.remove("active");
    }

    event.target.classList.add("active");
    rateScore = event.target.textContent;
    console.log(rateScore);
}

// section script
submitBtn.addEventListener("click", changeSection);

function changeSection(){
    scoreDisplay.textContent = rateScore;
    
    ratingSection.style.display = "none";
    thankSection.style.display = "flex"
    console.log("Thank you!!");
}
