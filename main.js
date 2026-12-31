const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const $ = (id) => document.getElementById(id);
const scoreEl = [$('playerScore'), $('cpuScore')];
const timerEl = $('timer');
const messageEl = $('message');
const startBtn = $('start');

const W = 1000, H = 520, GROUND = 448;
let running = false, ended = false, last = 0, elapsed = 0, timeLeft = 90;
let score = [0, 0], keys = Object.create(null);
let player, cpu, ball;

function resize(){
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const r = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.floor(r.width*dpr));
  canvas.height = Math.max(1, Math.floor(r.height*dpr));
  ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
}
new ResizeObserver(resize).observe(canvas);

function makePlayer(x, color, facing){
  return {x,y:GROUND-76,vx:0,vy:0,r:38,color,facing,onGround:true,kick:0};
}
function resetPositions(){
  player=makePlayer(230,'#31b9ed',1);
  cpu=makePlayer(770,'#ef5757',-1);
  ball={x:500,y:GROUND-26,vx:0,vy:0,r:23};
}
function resetMatch(){
  score=[0,0]; timeLeft=90; elapsed=0; ended=false; running=false;
  scoreEl[0].textContent='0';scoreEl[1].textContent='0';timerEl.textContent='90';
  resetPositions();messageEl.textContent='PRONTO?';startBtn.textContent='JOGAR';startBtn.hidden=false;
}
function startMatch(){
  if(ended) resetMatch();
  running=true;startBtn.hidden=true;messageEl.textContent='';last=performance.now();
  requestAnimationFrame(loop);
}
function goal(side){
  score[side]++;
  scoreEl[0].textContent=score[0];scoreEl[1].textContent=score[1];
  messageEl.textContent=side===0?'GOL!':'GOL DO ADVERSÁRIO!';
  running=false;
  resetPositions();
  setTimeout(()=>{if(!ended){messageEl.textContent='';running=true;last=performance.now();requestAnimationFrame(loop)}},1000);
}
function update(dt){
  elapsed+=dt;timeLeft=Math.max(0,90-Math.floor(elapsed));timerEl.textContent=timeLeft;
  if(timeLeft<=0){ended=true;running=false;messageEl.textContent=score[0]===score[1]?'EMPATE!':score[0]>score[1]?'VOCÊ VENCEU!':'VOCÊ PERDEU!';startBtn.textContent='JOGAR NOVAMENTE';startBtn.hidden=false;return}
  moveHuman(player,dt);
  moveCpu(cpu,dt);
  [player,cpu].forEach(p=>{
    p.vy+=1500*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;
    if(p.y>=GROUND-76){p.y=GROUND-76;p.vy=0;p.onGround=true}
    p.x=Math.max(45,Math.min(W-45,p.x));p.kick=Math.max(0,p.kick-dt);
  });
  ball.vy+=1050*dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
  if(ball.y+ball.r>GROUND){ball.y=GROUND-ball.r;ball.vy*=-.58;ball.vx*=.985;if(Math.abs(ball.vy)<45)ball.vy=0}
  // Verifica o gol antes de rebater a bola nas laterais.
  if(ball.x<=ball.r&&ball.y>GROUND-150){goal(1);return}
  if(ball.x>=W-ball.r&&ball.y>GROUND-150){goal(0);return}
  if(ball.x-ball.r<0){ball.x=ball.r;ball.vx=Math.abs(ball.vx)*.8}
  if(ball.x+ball.r>W){ball.x=W-ball.r;ball.vx=-Math.abs(ball.vx)*.8}
  collidePlayerBall(player,dt,true);collidePlayerBall(cpu,dt,false);
  ball.vx*=Math.pow(.992,dt*60);ball.vx=Math.max(-850,Math.min(850,ball.vx));
}
function moveHuman(p,dt){
  const dir=(keys.left?-1:0)+(keys.right?1:0);
  p.vx=dir*360;if(dir)p.facing=dir;
  if(keys.jump&&p.onGround){p.vy=-620;p.onGround=false;keys.jump=false}
  if(keys.kick){tryKick(p);keys.kick=false}
}
function moveCpu(p,dt){
  const dx=ball.x-p.x;
  p.vx=Math.abs(dx)>55?Math.sign(dx)*245:0;
  p.facing=dx>=0?1:-1;
  if(ball.y< p.y-70&&p.onGround&&Math.abs(dx)<230){p.vy=-570;p.onGround=false}
  if(Math.abs(dx)<95&&Math.abs(ball.y-(p.y-30))<85&&Math.random()<.08)tryKick(p);
}
function tryKick(p){
  const dx=ball.x-p.x,dy=ball.y-(p.y-35);
  if(Math.abs(dx)<125&&Math.abs(dy)<105){
    const dir=p.facing||Math.sign(dx)||1;
    ball.vx=dir*720;ball.vy=-330;p.kick=.18;
  }
}
function collidePlayerBall(p,dt,isHuman){
  const cx=p.x,cy=p.y-38,dx=ball.x-cx,dy=ball.y-cy;
  const dist=Math.hypot(dx,dy),min=ball.r+p.r;
  if(dist<min&&dist>0){
    const nx=dx/dist,ny=dy/dist,over=min-dist;
    ball.x+=nx*over;ball.y+=ny*over;
    const impulse=Math.max(0, -(ball.vx*nx+ball.vy*ny));
    ball.vx+=nx*(impulse+180);ball.vy+=ny*(impulse+180);
    if(p.kick>0){ball.vx=p.facing*760;ball.vy=-360}
  }
}
function draw(){
  ctx.clearRect(0,0,W,H);
  const sky=ctx.createLinearGradient(0,0,0,GROUND);sky.addColorStop(0,'#5dc5e8');sky.addColorStop(1,'#c6f0e4');ctx.fillStyle=sky;ctx.fillRect(0,0,W,GROUND);
  ctx.fillStyle='#278650';ctx.fillRect(0,GROUND,W,H-GROUND);
  ctx.fillStyle='#d7f4d9';ctx.fillRect(0,GROUND,W,5);
  ctx.strokeStyle='#e8f8e9';ctx.lineWidth=3;ctx.strokeRect(18,GROUND-150,964,150);ctx.beginPath();ctx.moveTo(500,GROUND);ctx.lineTo(500,H);ctx.stroke();
  ctx.beginPath();ctx.arc(500,GROUND,72,Math.PI,0);ctx.stroke();
  // traves e redes
  ctx.fillStyle='#eaf5f5';ctx.fillRect(0,GROUND-150,18,150);ctx.fillRect(W-18,GROUND-150,18,150);
  ctx.fillStyle='#ffffff22';ctx.fillRect(18,GROUND-145,45,140);ctx.fillRect(W-63,GROUND-145,45,140);
  drawPlayer(player,'JOGADOR');drawPlayer(cpu,'CPU');drawBall();
}
function drawPlayer(p,label){
  // pernas e corpo
  ctx.strokeStyle='#192b36';ctx.lineWidth=13;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(p.x-12,p.y-13);ctx.lineTo(p.x-18,p.y+5);ctx.moveTo(p.x+12,p.y-13);ctx.lineTo(p.x+18,p.y+5);ctx.stroke();
  ctx.fillStyle=p.color;ctx.beginPath();ctx.ellipse(p.x,p.y-25,29,27,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#f2c49b';ctx.beginPath();ctx.arc(p.x,p.y-68,39,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p.x+p.facing*13,p.y-73,7,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#17232d';ctx.beginPath();ctx.arc(p.x+p.facing*15,p.y-73,3.5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#17232d';ctx.beginPath();ctx.arc(p.x-p.facing*7,p.y-73,3,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='bold 15px system-ui';ctx.textAlign='center';ctx.fillText(label,p.x,p.y-118);
}
function drawBall(){
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ball.x,ball.y,ball.r,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#202a31';ctx.lineWidth=3;ctx.stroke();
  ctx.fillStyle='#202a31';ctx.beginPath();ctx.arc(ball.x,ball.y,8,0,Math.PI*2);ctx.fill();
  for(let i=0;i<5;i++){const a=i*Math.PI*2/5;ctx.beginPath();ctx.arc(ball.x+Math.cos(a)*14,ball.y+Math.sin(a)*14,3,0,Math.PI*2);ctx.fill()}
}
function loop(now){
  if(!running)return;
  const dt=Math.min((now-last)/1000,.033);last=now;
  update(dt);draw();
  if(running)requestAnimationFrame(loop);
}
function pressControl(name,down){
  if(name==='jump'||name==='kick'){if(down)keys[name]=true;return}
  keys[name]=down;
}
document.querySelectorAll('[data-control]').forEach(btn=>{
  const name=btn.dataset.control;
  const down=e=>{e.preventDefault();pressControl(name,true);btn.classList.add('active')};
  const up=e=>{e.preventDefault();pressControl(name,false);btn.classList.remove('active')};
  btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);
  btn.addEventListener('pointercancel',up);btn.addEventListener('pointerleave',up);
});
window.addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if(['arrowleft','a'].includes(k))keys.left=true;
  if(['arrowright','d'].includes(k))keys.right=true;
  if(['arrowup','w',' '].includes(k))keys.jump=true;
  if(k==='j'||k==='enter')keys.kick=true;
});
window.addEventListener('keyup',e=>{
  const k=e.key.toLowerCase();
  if(['arrowleft','a'].includes(k))keys.left=false;
  if(['arrowright','d'].includes(k))keys.right=false;
});
$('start').addEventListener('click',startMatch);
$('restart').addEventListener('click',resetMatch);
resetMatch();draw();
