const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

function resize(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize",resize);

let ground = canvas.height - 100;
let gravity = 1;
let jump = -18;
let speed = 6;
let score = 0;

let day = true;
let dayTimer = 0;

let player = {
  x:100,
  y:ground,
  vy:0,
  size:40,
  jump:false
};

let obstacles = [];
let palms = [];
let powerups = [];
let invincible = false;
let invTime = 0;

document.addEventListener("keydown", e=>{
  if(e.code==="Space" && !player.jump){
    player.vy = jump;
    player.jump = true;
  }
});

function spawnObstacle(){
  let types = ["🌲","🚗","🚧"];
  obstacles.push({x:canvas.width+50, y:ground, t:types[Math.floor(Math.random()*3)]});
}

function spawnPalm(){
  palms.push({x:canvas.width+50, y:ground-120});
}

function spawnCrown(){
  powerups.push({x:canvas.width+50, y:ground-150});
}

setInterval(spawnObstacle,1500);
setInterval(spawnPalm,3000);
setInterval(spawnCrown,9000);

function drawMountains(){
  for(let i=0;i<3;i++){
    ctx.fillStyle = day ? "rgba(100,150,255,"+(0.5-i*0.1)+")" : "rgba(50,80,150,"+(0.5-i*0.1)+")";
    ctx.fillRect(-50+i*30, ground-200+i*30, canvas.width,200);
  }

  if(!day){
    for(let i=0;i<50;i++){
      ctx.fillStyle="yellow";
      ctx.fillRect(Math.random()*canvas.width, ground-150-Math.random()*100,3,3);
    }
  }
}

function draw(){
  dayTimer++;
  if(dayTimer>600){
    day=!day;
    dayTimer=0;
  }

  ctx.fillStyle = day?"#87ceeb":"#001a33";
  ctx.fillRect(0,0,canvas.width,canvas.height);// Sky by Adhi
ctx.font = "20px Arial";
ctx.fillStyle = day ? "rgba(255,255,255,0.8)" : "rgba(180,180,255,0.8)";
ctx.fillText("Sky by Adhi", 20, 40);


  // Sun / moon
  ctx.beginPath();
  ctx.fillStyle = day?"yellow":"#ddd";
  ctx.shadowColor="yellow";
  ctx.shadowBlur=30;
  ctx.arc(canvas.width-80,80,40,0,Math.PI*2);
  ctx.fill();
  ctx.shadowBlur=0;

  drawMountains();

  // Ground
  ctx.fillStyle="#2ecc71";
  ctx.fillRect(0,ground,canvas.width,100);

  // Grass
  ctx.fillStyle="#27ae60";
  for(let i=0;i<canvas.width;i+=30){
    ctx.fillRect(i,ground+70,10,30);
  }

  // Player
  ctx.font="40px Arial";
  ctx.fillText("🏃‍♀️‍➡️",player.x,player.y);

  // Physics
  player.vy += gravity;
  player.y += player.vy;
  if(player.y>=ground){
    player.y=ground;
    player.vy=0;
    player.jump=false;
  }

  // Obstacles
  for(let i=0;i<obstacles.length;i++){
    let o=obstacles[i];
    o.x-=speed;
    ctx.fillText(o.t,o.x,o.y);
    if(!invincible && o.x<player.x+30 && o.x>player.x && player.y>ground-30){
      alert("Game Over! Score: "+score);
      location.reload();
    }
  }

  // Palms
  palms.forEach(p=>{
    p.x-=2;
    ctx.fillText("🌴",p.x,p.y);
  });

  // Powerup
  powerups.forEach((p,i)=>{
    p.x-=speed;
    ctx.fillText("👑",p.x,p.y);
    if(p.x<player.x+30 && p.x>player.x && player.y<p.y+30){
      invincible=true;
      invTime=27*60;
      powerups.splice(i,1);
    }
  });

  if(invincible){
    invTime--;
    ctx.strokeStyle="gold";
    ctx.strokeRect(player.x-5,player.y-40,50,50);
    if(invTime<=0) invincible=false;
  }

  score++;
  document.getElementById("score").innerText="Score: "+score;

  requestAnimationFrame(draw);
}

draw();
