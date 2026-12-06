let ball = new Ball();
let ball_two = new BallTwo();

let main = document.querySelector('main');
let ballDiv = document.createElement('div');
let ballDiv2 = document.createElement('div');

main.appendChild(ballDiv);
main.appendChild(ballDiv2);

function Draw(){
    ballDiv.setAttribute('style', ball.height + ball.width + 
    ball.pos +  ball.y + ball.color + 
    ball.flow + ball.radius + ball.zIndex);
}

function Draw2(){
    ballDiv2.setAttribute('style', ball_two.height + ball_two.width + 
    ball_two.pos +  ball_two.y + ball_two.color + 
    ball_two.flow + ball_two.radius + ball_two.zIndex);
}

function Update(){
    Draw();
    Draw2();
   
    ball.moveBall();
    ball.checkBall();
    ball_two.moveBall();
    ball_two.checkBall();
    
    requestAnimationFrame(Update);
}

window.addEventListener('load', function () {
    Update();
});