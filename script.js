(function(){

/* 🎵 MUSIC */
const music = document.getElementById('bgMusic');
document.body.addEventListener('click',()=>{
  if(music.paused) music.play().catch(()=>{});
},{once:true});

/* ✍️ TYPING MESSAGE */
const text = `
Happy Birthday to the girl who is Pillu on calm days,
Babblii when laughter starts,
Babbu in all the stupid moments,
Tanu in serious talks,
and Tana in every memory that matters.

Honestly, I don’t even know how to put this properly,
hopefully teko yeh English samajh rahi hai 😌

But jokes aside — you genuinely mean a lot to me.
You’re not just a “good friend”,
you’re someone who makes days lighter
and conversations feel effortless.

This page is just a small, technical way
of saying thank you for being you.
`;

let i=0;
const speed=35;
const target=document.getElementById("typedText");

function type(){
  if(i<text.length){
    target.innerHTML+=text.charAt(i);
    i++;
    setTimeout(type,speed);
  }
}
type();

/* 🎂 CANDLE BLOW */
const flame=document.getElementById("flame");
const cake=document.getElementById("cake");

function blow(){
  if(flame.style.display!=="none"){
    flame.style.display="none";
    spawnConfetti();
  }
}

cake.addEventListener("click",blow);

/* 🎉 CONFETTI */
const canvas=document.getElementById("confetti");
const ctx=canvas.getContext("2d");
let W=canvas.width=innerWidth,H=canvas.height=innerHeight;
let particles=[];
const colors=['#ff5d7a','#ffb86b','#8bd3ff','#b39cff','#7de28b'];

function rand(min,max){return Math.random()*(max-min)+min}

function spawnConfetti(){
  for(let i=0;i<200;i++){
    particles.push({
      x:W/2,y:H/3,
      vx:rand(-6,6),
      vy:rand(-12,-2),
      size:rand(6,12),
      color:colors[Math.floor(Math.random()*colors.length)],
      life:100
    });
  }
}

function animate(){
  ctx.clearRect(0,0,W,H);
  particles.forEach((p,i)=>{
    p.x+=p.vx;
    p.y+=p.vy;
    p.vy+=0.3;
    p.life--;
    ctx.fillStyle=p.color;
    ctx.fillRect(p.x,p.y,p.size,p.size);
    if(p.life<=0)particles.splice(i,1);
  });
  requestAnimationFrame(animate);
}
animate();

/* 🎁 BUTTON */
document.getElementById("celebrateBtn").addEventListener("click",spawnConfetti);

})();
