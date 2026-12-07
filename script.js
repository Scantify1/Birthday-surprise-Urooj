const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],rnd=(a,b)=>a+Math.random()*(b-a);
/* ---------- Music (Web Audio Happy Birthday) ---------- */
let ctx,master,musicOn=true,timer;
const TUNE=[[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],[67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],[67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,1],[77,.75],[77,.25],[76,1],[72,1],[74,1],[72,2]];
const mf=n=>440*2**((n-69)/12);
function tone(f,t,d,type='triangle',v=.25,out=master){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)}
function tune(){clearTimeout(timer);if(!musicOn)return;let t=ctx.currentTime+.1;
 TUNE.forEach(([n,b])=>{tone(mf(n),t,b*.5+.2);tone(mf(n-12),t,b*.5,'sine',.12);t+=b*.5});
 timer=setTimeout(tune,(t-ctx.currentTime)*1000+2500)}
function initAudio(){if(ctx)return;ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=$('#vol').value;master.connect(ctx.destination);tune()}
$('#mbtn').onclick=e=>{initAudio();musicOn=!musicOn;e.target.classList.toggle('playing',musicOn);master.gain.value=musicOn?$('#vol').value:0;if(musicOn)tune();else clearTimeout(timer)};
$('#vol').oninput=e=>{if(ctx&&musicOn)master.gain.value=e.target.value};
function sfxPop(){if(!ctx)return;const n=ctx.sampleRate*.12,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3;const s=ctx.createBufferSource(),g=ctx.createGain();g.gain.value=.8;s.buffer=b;s.connect(g);g.connect(ctx.destination);s.start()}
function sfxMagic(){if(!ctx)return;[84,88,91,96,100,103].forEach((n,i)=>tone(mf(n),ctx.currentTime+i*.12,1.2,'sine',.15,ctx.destination))}
function speak(t){try{const u=new SpeechSynthesisUtterance(t);u.rate=.9;u.pitch=1.3;speechSynthesis.speak(u)}catch(e){}}
/* ---------- Effects ---------- */
const cv=$('#fx'),c=cv.getContext('2d');let P=[];
function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();addEventListener('resize',rs);
const COL=['#f7e7b4','#d4af37','#ffc4d6','#b76e79','#fff'];
function burst(x,y,n=40,kind){for(let i=0;i<n;i++){const a=rnd(0,6.28),s=rnd(2,9),k=kind||['c','h','s'][i%3];
 P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,l:rnd(60,120),k,c:COL[i%5],z:rnd(8,18),g:.12})}}
function fireworks(){const x=rnd(.15,.85)*innerWidth,y=rnd(.12,.5)*innerHeight;const col=COL[Math.floor(rnd(0,5))];
 for(let i=0;i<70;i++){const a=i/70*6.28,s=rnd(3,7);P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:70,k:'d',c:col,z:3,g:.06})}}
function rain(n=120){for(let i=0;i<n;i++)P.push({x:rnd(0,innerWidth),y:rnd(-300,0),vx:rnd(-1,1),vy:rnd(2,5),l:200,k:'c',c:COL[i%5],z:rnd(6,12),g:.02})}
(function loop(){c.clearRect(0,0,cv.width,cv.height);P=P.filter(p=>p.l>0);
 for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.l--;c.globalAlpha=Math.min(1,p.l/30);c.fillStyle=p.c;c.font=p.z+'px serif';
  if(p.k==='h')c.fillText('❤',p.x,p.y);else if(p.k==='s')c.fillText('✦',p.x,p.y);else if(p.k==='d'){c.beginPath();c.arc(p.x,p.y,p.z,0,6.28);c.fill()}else c.fillRect(p.x,p.y,p.z/1.5,p.z/3)}
 c.globalAlpha=1;requestAnimationFrame(loop)})();
setInterval(()=>{const s=document.createElement('span');s.textContent=['❤','💖','✨','🌸','💛'][Math.floor(rnd(0,5))];
 s.style.cssText=`left:${rnd(0,100)}%;font-size:${rnd(14,32)}px;animation-duration:${rnd(6,12)}s`;$('#float').append(s);setTimeout(()=>s.remove(),12000)},500);
const bg=$('.bg-balloons');for(let i=0;i<10;i++){const s=document.createElement('span');s.textContent='🎈';s.style.cssText=`left:${i*10}%;animation-duration:${rnd(8,15)}s;animation-delay:${rnd(0,8)}s`;bg.append(s)}
$$('.cake-slot').forEach(e=>e.innerHTML='<div class="cake"><div class="candles"><i></i><i></i><i></i><i></i><i></i></div><div class="top"></div><div class="cbody">Happy Birthday</div></div>');
/* ---------- Flow ---------- */
let fw;
const hooks={welcome(){speak('Happy Birthday to you, Urooj!');burst(innerWidth/2,innerHeight/3,60)},
 final(){rain();fireworks();fw=setInterval(()=>{fireworks();burst(rnd(0,innerWidth),innerHeight,12,'h')},900)},
 wish(){}};
function show(id){clearInterval(fw);$$('.screen').forEach(s=>s.classList.toggle('active',s.id===id));hooks[id]&&hooks[id]()}
$$('[data-next]').forEach(b=>b.onclick=()=>{initAudio();show(b.dataset.next)});
$('#pwbtn').addEventListener('click', check);
$('#pwin').addEventListener('input', e => {
  // Keep the password numeric, but do not auto-submit while the user is typing.
  e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 8);
  $('#err').textContent = '';
});
$('#pwin').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    check();
  }
});
function check() {
  const input = $('#pwin');
  const error = $('#err');
  if (input.value.trim() === '15122003') {
    error.textContent = '';
    // Audio is optional; a browser audio restriction must never block the password.
    try { initAudio(); } catch (audioError) { console.warn('Audio could not start:', audioError); }
    burst(innerWidth / 2, innerHeight / 2, 70);
    setTimeout(() => show('welcome'), 500);
  } else {
    error.textContent = "Oops! That's not the right password. Try again ❤️";
    const panel = $('#pw .glass');
    panel.classList.remove('shake');
    void panel.offsetWidth;
    panel.classList.add('shake');
    input.focus();
  }
}
$('#env').onclick=()=>{const env=$('#env');if(env.classList.contains('open'))return;env.classList.add('open');burst(innerWidth/2,innerHeight/2,40,'s');
 setTimeout(()=>{env.classList.add('gone');$('#paper').classList.add('show')},1400)};
let popped=0;
$$('.balloon').forEach(b=>b.onclick=e=>{if(b.classList.contains('pop'))return;b.classList.add('pop');sfxPop();const r=b.getBoundingClientRect();
 burst(r.left+r.width/2,r.top+r.height/2,50);const m=$('#msg');m.style.animation='none';void m.offsetWidth;m.style.animation='fi 1s';m.textContent=b.dataset.m;
 if(++popped===4)setTimeout(()=>show('gallery'),4500)});
$('#wbtn').onclick=()=>{sfxMagic();$$('#wish .candles').forEach(e=>e.classList.add('out'));$('#wbtn').style.display='none';
 const r=$('#wish .cake').getBoundingClientRect();burst(r.left+r.width/2,r.top,80,'s');rain(150);fireworks();
 fw=setInterval(()=>{fireworks();burst(rnd(0,innerWidth),innerHeight,10,'h')},800);
 $('#wtxt').style.display='none';setTimeout(()=>$('#after').classList.add('show'),900)};
$('#replay').onclick=()=>location.reload();
