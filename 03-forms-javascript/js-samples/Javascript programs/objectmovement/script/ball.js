class Ball{
    constructor(){
        this.color='background: #001C12;';
        this.height='height: 50px;';
        this.width='width: 50px;';
        this.radius='border-radius: 50%;';
        this.flow = 'position: absolute; ';
        this.zIndex='z-index:3;';
        this.x= 0;
        this.pos='left: '+ this.x +'px;';
        this.y='top: 100px; ';
        this.direction='right';
    }

moveBall(){//moves ball left and right
    if(this.direction === 'right'){
        this.x += 5;
        this.pos = 'left: ' + this.x +'px;';
    }
    else{
        this.x -= 5;
        this.pos='left: ' + this.x +'px;';
    }
}


checkBall() {//check ball for redirection when touches x direction corners
    if(this.direction === 'right' &&
        this.x >= window.innerWidth - 50) {
            this.direction = 'left';
    }
    if(this.direction === 'left' &&
        this.x <= 0) {
            this.direction = 'right';
    }
} // checkBall()
}