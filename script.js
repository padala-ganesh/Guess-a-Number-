let random = Math.ceil(Math.random()*100);
let input = document.getElementById("input");
let result = document.getElementById("result");
let score = document.getElementById("score");
let count=0;

function guessbtn(){
    count+=1
    if(input.value==random){
        result.textContent="You'r guessing number  is correct";
        result.style.color="green"
        score.textContent="No.of Attempts : "+count;

    }else if(input.value>random){
        result.textContent="Guessing Number is High";
        result.style.color="orangered"
    }else{
        result.textContent="Guessing Number is Low";
        result.style.color="red"
    }
}