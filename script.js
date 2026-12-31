const screens=[...document.querySelectorAll('.screen')];
function showScreen(id){
  screens.forEach(s=>s.classList.toggle('active',s.id===id));
  if(id==='final') burstHearts();
}
document.getElementById('journeyContinue').addEventListener('click',()=>showScreen('welcome'));
document.querySelectorAll('[data-next]').forEach(btn=>btn.addEventListener('click',()=>showScreen(btn.dataset.next)));
const envelope=document.getElementById('openLetter');
envelope.addEventListener('click',()=>{envelope.classList.add('opened');setTimeout(()=>showScreen('letter'),650)});
document.getElementById('replay').addEventListener('click',()=>{envelope.classList.remove('opened');showScreen('journey')});

const memories=[
 {src:'photos/photo1.jpg',caption:'My favourite memory ♡'},
 {src:'photos/photo2.jpg',caption:'A moment to keep forever ♡'},
 {src:'photos/photo3.jpg',caption:'You make everything better ♡'},
 {src:'photos/photo4.jpg',caption:'Us, always and forever ♡'}
];
let photoIndex=0;
const photo=document.getElementById('memoryPhoto');
const caption=document.getElementById('photoCaption');
const dots=[...document.querySelectorAll('#photoDots i')];
const photoNumber=document.getElementById('photoNumber');
function renderPhoto(){
  photo.style.opacity='.25';
  const next=new Image();
  next.onload=()=>{photo.src=memories[photoIndex].src;photo.style.opacity='1'};
  next.onerror=()=>{photo.src=memories[photoIndex].src;photo.alt='Add your photo here: '+memories[photoIndex].src;photo.style.opacity='.45'};
  next.src=memories[photoIndex].src;
  caption.textContent=memories[photoIndex].caption;
  dots.forEach((d,i)=>d.classList.toggle('selected',i===photoIndex));
  photoNumber.textContent=String(photoIndex+1).padStart(2,'0');
}
document.getElementById('prevPhoto').addEventListener('click',()=>{photoIndex=(photoIndex+memories.length-1)%memories.length;renderPhoto()});
document.getElementById('nextPhoto').addEventListener('click',()=>{photoIndex=(photoIndex+1)%memories.length;renderPhoto()});
let touchStart=0;
photo.addEventListener('touchstart',e=>touchStart=e.changedTouches[0].screenX,{passive:true});
photo.addEventListener('touchend',e=>{const delta=e.changedTouches[0].screenX-touchStart;if(Math.abs(delta)>45){photoIndex=(photoIndex+(delta<0?1:memories.length-1))%memories.length;renderPhoto()}},{passive:true});

// Soft floating sparkles and heart-shaped bursts on the final screen.
const canvas=document.getElementById('particles'),ctx=canvas.getContext('2d');
let w=0,h=0,particles=[];
function resize(){w=canvas.width=innerWidth*devicePixelRatio;h=canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
addEventListener('resize',resize);resize();
function seed(){particles=Array.from({length:75},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.8+.4,a:Math.random()*.55+.15,s:Math.random()*.22+.06,p:Math.random()*6.28}))}
seed();
function animate(){ctx.clearRect(0,0,innerWidth,innerHeight);for(const p of particles){p.y-=p.s;p.p+=.018;ctx.globalAlpha=p.a*(.65+.35*Math.sin(p.p));ctx.fillStyle='#f8d8e8';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();if(p.y<-5){p.y=innerHeight+5;p.x=Math.random()*innerWidth}}ctx.globalAlpha=1;requestAnimationFrame(animate)}
animate();
function burstHearts(){for(let i=0;i<28;i++){const el=document.createElement('span');el.className='burst-heart';el.textContent=i%3===0?'✦':'♥';el.style.left=(35+Math.random()*30)+'%';el.style.top=(35+Math.random()*30)+'%';el.style.setProperty('--dx',(Math.random()*360-180)+'px');el.style.setProperty('--dy',(Math.random()*-300-50)+'px');document.getElementById('final').appendChild(el);setTimeout(()=>el.remove(),1900)}}


// Dreamy night-sky details: tiny twinkling stars and a few floating hearts.
(function addDreamyAtmosphere(){
  const sky=document.getElementById('skyDecor');
  if(sky){
    for(let i=0;i<64;i++){
      const star=document.createElement('i');
      star.className='sky-star'+(i%11===0?' large':'');
      star.style.left=(Math.random()*100)+'%';
      star.style.top=(Math.random()*100)+'%';
      star.style.setProperty('--twinkle',(2.2+Math.random()*4)+'s');
      star.style.setProperty('--delay',(-Math.random()*5)+'s');
      sky.appendChild(star);
    }
    const shooting=document.createElement('i');
    shooting.className='shooting-star';
    sky.appendChild(shooting);
  }
  const symbols=['♡','✧','♥','✦'];
  function floatLove(){
    if(document.hidden) return;
    const item=document.createElement('span');
    item.className='floating-love';
    item.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    item.style.left=(Math.random()*100)+'vw';
    item.style.fontSize=(11+Math.random()*15)+'px';
    item.style.setProperty('--duration',(8+Math.random()*7)+'s');
    document.body.appendChild(item);
    setTimeout(()=>item.remove(),16000);
  }
  setInterval(floatLove,1700);
})();

// A gentle keyboard-friendly way to move through the story.
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    const active=document.querySelector('.screen.active');
    if(active && active.id==='final') document.getElementById('replay').click();
  }
});
