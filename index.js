const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const countLabel = document.getElementById("countLabel");
const click = document.getElementById("myClick");

let count = 0;

function updateDisplay() {
    countLabel.textContent = count;

    if (count < 0) {
        countLabel.style.color = "red";
    }else if (count > 0 ){
        countLabel.style.color = "rgb(60, 255, 0)"; 
    }else{
        countLabel.style.color = "Black";
    }
}

 
increaseBtn.onclick = function(){
    count++;
    updateDisplay()
    countLabel.textContent = count;
    click.volume = 0.1;
    click.play();
}
decreaseBtn.onclick = function(){
    count--;
    updateDisplay()
    countLabel.textContent = count;
    click.volume = 0.1;
    click.play();
    
}
resetBtn.onclick = function(){
    count=0;
    updateDisplay()
    countLabel.textContent = count;
    click.volume = 0.5;
    click.play();
    
}
