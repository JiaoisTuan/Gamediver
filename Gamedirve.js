window.onload = function(){

    const canvas = document.getElementById("game");
    const ctx = canvas.getContext("2d");

    let score = 0;
    let running = true;

    class Player{
        constructor(){
            this.size = 40;
            this.x = canvas.width/2;
            this.y = canvas.height/2;
            this.speed = 2;
            this.direction = "up";
        }

        move(){
            if(this.direction==="up") this.y -= this.speed;
            if(this.direction==="down") this.y += this.speed;
            if(this.direction==="left") this.x -= this.speed;
            if(this.direction==="right") this.x += this.speed;

            // giới hạn bản đồ
            if(this.x<0) this.x=0;
            if(this.y<0) this.y=0;
            if(this.x+this.size>canvas.width) this.x=canvas.width-this.size;
            if(this.y+this.size>canvas.height) this.y=canvas.height-this.size;
        }

        draw(){
            ctx.fillStyle="pink";
            ctx.fillRect(this.x,this.y,this.size,this.size);
        }
    }

    class Obstacle{
        constructor(){
            this.size=20;
            this.x=Math.random()*(canvas.width-this.size);
            this.y=Math.random()*(canvas.height-this.size);
        }
       draw(){
            ctx.fillStyle="black";
            ctx.fillRect(this.x,this.y,this.size,this.size);
        }
    }

    class Reward{
        constructor(){
            this.size=30;
            this.x=Math.random()*(canvas.width-this.size);
            this.y=Math.random()*(canvas.height-this.size);
        }
        draw(){
            ctx.fillStyle="gold";
            ctx.fillRect(this.x,this.y,this.size,this.size);
        }
    }

    let player = new Player();
    let obstacles=[];
    let rewards=[];

    for(let i=0;i<10;i++){
        obstacles.push(new Obstacle());
        rewards.push(new Reward());
    }

    function collision(a,b){
        return(
            a.x < b.x + b.size &&
            a.x + a.size > b.x &&
            a.y < b.y + b.size &&
            a.y + a.size > b.y
        );
    }

    function gameLoop(){
        if(!running) return;

        ctx.clearRect(0,0,canvas.width,canvas.height);

        player.move();
        player.draw();

        // vật cản
        for(let i=0;i<obstacles.length;i++){
            obstacles[i].draw();
            if(collision(player,obstacles[i])){
                running=false;
                document.getElementById("gameOver").style.display="block";
            }
        }

        // phần thưởng
        for(let i=0;i<rewards.length;i++){
            rewards[i].draw();
            if(collision(player,rewards[i])){
                score+=10;
                document.getElementById("score").innerText="Điểm: "+score;
                rewards[i]=new Reward();
            }
        }

        requestAnimationFrame(gameLoop);
    }

    document.addEventListener("keydown",function(e){
        if(e.key==="ArrowUp") player.direction="up";
        if(e.key==="ArrowDown") player.direction="down";
        if(e.key==="ArrowLeft") player.direction="left";
        if(e.key==="ArrowRight") player.direction="right";
        if(e.key==="Control") player.speed=5;
    });

    document.addEventListener("keyup",function(e){
        if(e.key==="Control") player.speed=2;
    });

    gameLoop();2
}
