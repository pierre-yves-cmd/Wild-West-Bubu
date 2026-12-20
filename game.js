const canvas=document.querySelector('canvas'),g=canvas.getContext('2d')
g.scale(2,2)
const ink='#321927',cream='#fff0bb',gold='#ffbc42',red='#bc3531',wood='#874230',light='#cf743a'
function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function oval(x,y,a,b,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}
function label(s,x,y,size,c=cream,stroke=0,font='Rye'){
 g.font=size+'px '+font;g.textAlign='center';g.fillStyle=c
 if(stroke){g.strokeStyle=ink;g.lineWidth=stroke;g.lineJoin='round';g.strokeText(s,x,y)}
 g.fillText(s,x,y)
}
function star(x,y,n){label('★',x,y,n,gold,2,'sans-serif')}
function building(x,y,w,name,color){
 r(x,y,w,194-y,ink)
 for(let j=y+3;j<188;j+=7){r(x+3,j,w-6,6,color);r(x+3,j,w-6,1,light)}
 r(x-4,y-4,w+8,7,ink);r(x-4,y-4,w+8,2,gold)
 r(x+6,y+7,w-12,24,ink);label(name,x+w/2,y+25,14)
 for(let i=12;i<w-23;i+=34){
 r(x+i,y+38,23,29,ink)
 for(let a of [3,13])for(let b of [3,15])r(x+i+a,y+38+b,7,10,'#ff9943')
 r(x+i-2,y+66,27,3,light)}
 r(x-6,144,w+12,9,ink);r(x-6,144,w+12,3,light)
 for(let i=4;i<w;i+=34){r(x+i,153,6,40,ink);r(x+i,153,2,38,light)}
 r(x+w/2-13,154,26,38,ink)
 r(x-6,188,w+12,8,ink);r(x-6,188,w+12,2,light)
}
function cactus(x,y,h){
 for(let [a,b,w,d] of [[-4,-h,8,h],[-14,-h*.7,6,h*.35],[-13,-h*.45,12,5],[9,-h*.85,6,h*.4],[2,-h*.55,12,5]]){
 r(x+a,y+b,w,d,'#323038');r(x+a,y+b,2,d,'#547351')}
}
function scene(k,t){
 const sky=[['#2189ac','#ffcd70','#f47a42'],['#ed7936','#ffce60','#ff8943'],['#302450','#995080','#fc9365'],['#243976','#a7d6e5','#ffd58a']][k]
 let gradient=g.createLinearGradient(0,0,0,175)
 sky.forEach((c,i)=>gradient.addColorStop(i/2,c));r(0,0,480,200,gradient)
 oval(240,110,49,49,k===2?cream:'#fff29c')
 for(let i=0;i<18;i++)r((i*149+t*3)%580-80,25+i*41%104,20+i*37%62,2+i%4,'#fff2bf55')
 for(let i=0;i<480;i+=4){
 let h=34+22*Math.sin(i/38)+9*Math.cos(i/17)
 if(k===3)h=112-Math.abs(i%160-80)*1.12
 r(i,177-h,4,h+10,k===3?'#576998':'#bd5351')
 if(k===3&&h>84+i%7)r(i,177-h,4,h-83,cream)
 if(k!==3&&i%199<54)r(i,100+Math.floor(i%199/42)*12,4,80,'#af4744')
 }
 r(0,174,480,96,k===2?'#493048':k===3?'#b3c2d7':'#e99546')
 for(let i=0;i<220;i++)r(i*79%480,175+i*47%96,3+i%19,2,i%3?'#68243530':'#fff9b54a')
 if(!k){
 building(-23,62,143,'SALOON',wood);building(360,69,136,'BANK','#a75232')
 building(126,115,53,'INN',wood);building(302,115,52,'JAIL',wood)
 cactus(196,189,42);cactus(280,186,32)
 }else if(k===1){
 for(let x=0;x<480;x+=12){r(x,0,12,182,wood);r(x,0,2,182,ink)}
 for(let x of [20,326]){
 r(x,39,134,119,ink)
 for(let j of [74,108,142]){
 for(let i=7;i<126;i+=15){let c=[light,'#59937c',red][i%7%3];r(x+i,j-19,9,18,c);r(x+i+2,j-25,5,7,c);r(x+i,j-13,9,6,cream)}
 r(x,j,134,5,light)}
 }
 r(175,0,130,182,ink);label('SALOON',240,64,23,gold)
 for(let x of [182,242])for(let i=0;i<9;i++)r(x,84+i*7,56,6,light)
 r(0,168,480,102,wood)
 for(let j=170;j<270;j+=13){r(0,j,480,3,ink);r(0,j,480,1,light)}
 }else if(k===2){
 for(let x=0;x<480;x+=10)r(x,136,3,43,ink)
 r(0,145,480,3,ink)
 for(let x of [22,110,214,348,430]){
 let y=185+x%35;r(x,y-48,9,48,ink);r(x-11,y-37,31,9,ink)
 oval(x+26,y-15,15,16,'#756078');r(x+11,y-15,30,20,'#756078');label('RIP',x+26,y,10,ink)}
 }else for(let x of [10,46,93,164,309,392,444,470]){
 let y=186+x%28;r(x,y-54,7,54,ink)
 for(let j=0;j<3;j++)for(let i=0;i<12;i++)r(x+3-i*2,y-97+j*20+i*3,2+i*4,4,i<4?cream:'#254451')}
}
const outfits=[
 ['#753a24','#148789','#da5743'],
 ['#25334f','#3868aa','#f9bc41'],
 ['#f6c55a','#b33853','#fcf1d2'],
 ['#32735d','#704580','#66d4bc']
]
function actor(x,y,id,s=1,d=0,style=-1){
 const outfit=outfits[style]
 const fur=['#fff2d6','#b66a40','#ffa5bc'][id],accent=outfit?outfit[2]:[red,'#20999b','#b1325b'][id]
 g.save();g.translate(x,y);g.scale(s,s)
 function part(x,y,a,b,c){oval(x,y,a+1.6,b+1.6,ink);oval(x,y,a,b,c)}
 for(let i of [-1,1]){
 part(i*8,23+4*i*d,6,5,wood)
 const handX=i*(16+5*Math.abs(d)),handY=10+i*d*14
 if(d)part((i*10+handX)/2,(11+handY)/2,7,8,outfit?outfit[1]:fur)
 part(handX,handY,6,7,fur)}
 g.rotate(.22*d)
 part(0,12,13,12,outfit?outfit[1]:fur);part(0,6,15,6,accent)
 if(style===1){r(-2,12,4,11,cream);r(-12,18,24,3,ink);r(-4,17,8,5,gold)}
 else if(style===2){for(const i of [-1,1])oval(i*5,13,5,4,cream);oval(0,13,3,3,ink)}
 else if(style===3){for(const i of [-1,1])r(i*6-2,10,4,11,light)}
 else star(0,17,11)
 for(let i of [-1,1])if(id!==2){part(i*16,-19,7,7,fur);oval(i*16,-19,4,4,'#ea9071')}
 if(id===2)for(const i of [-1,1]){
  g.beginPath();g.moveTo(i*12,-20);g.lineTo(i*25,-26);g.lineTo(i*21,-10);g.closePath()
  g.fillStyle=fur;g.fill();g.lineWidth=2;g.strokeStyle=ink;g.stroke()
  oval(i*20,-19,2,3,'#e75683')
 }
 part(0,-8,22,17,fur)
 for(let i of [-1,1]){oval(i*10,-8,2.4,3.3,ink);oval(i*10-.6,-9,.8,1,'white');oval(i*15,-3,3,1.8,'#fa907b')}
 if(id===2){
  oval(0,-10,22,6,'#160f20')
  for(const i of [-1,1]){
   oval(i*10,-10,5,3,'white');oval(i*10,-10,2,3,ink)
  }
  part(0,0,9,5,'#ff709a')
  for(const i of [-1,1])oval(i*3.5,0,1.5,2,'#802340')
 }
 else{oval(0,-3,7,5,cream);oval(0,-5,2.8,1.8,ink);label('ᴗ',0,0,10,ink,0,'sans-serif')}
 let hat=outfit?outfit[0]:id===0?'#df8533':id===1?'#593043':'#b94137'
 if(style===1){
  r(-13,-37,26,17,ink);r(-11,-35,22,14,hat);r(-11,-27,22,5,gold);part(0,-21,18,3,hat)
 }else if(style===2){
  part(0,-25,13,9,hat);part(0,-20,28,4,hat)
  for(let j=-22;j<=22;j+=6)oval(j,-20,1.6,1.6,red)
 }else if(style===3){
  part(0,-24,18,9,hat);part(9,-19,14,3,hat);part(-4,-34,4,3,accent)
 }else{
 part(0,-28,14,9,hat);r(-14,-27,28,5,accent);part(0,-21,25,4,hat);star(0,-21,12)
 }
 g.restore()
}
let mode='menu',level=0,score=0,base=0,hits=0,time=0,last=0,deck=[],sound=true,ctx,flash=0
const names=['Grande Rue','Saloon','Cimetière','Montagne']
const song=new Audio('Bubu_Dudi_Dam_Dam_10s.mp3')
song.preload='auto'
function tone(f,d=.12,delay=0){
 if(!sound||!ctx)return
 let o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime+delay
 o.type='triangle';o.frequency.value=f;v.gain.setValueAtTime(.22,t);v.gain.exponentialRampToValueAtTime(.001,t+d)
 o.connect(v).connect(ctx.destination);o.start(t);o.stop(t+d)
}
function button(s,y){
 r(154,y-20,172,37,ink);r(157,y-17,166,28,'#b34c24');r(157,y-17,166,24,gold);r(159,y-17,162,2,cream)
 label(s,240,y+1,15,ink)
}
function goal(){return 10+level*3}
let turn,slot,stage,elapsed,verdict,correct
const spots=[[54,91],[174,80],[291,96],[419,82],[97,192],[213,178],[337,194],[437,184]]
const limit=()=>[1.3,1,.75,.45][level]
const needed=()=>Math.ceil(goal()*.7)
function next(){
 turn++
 if(turn===goal()){
  if(hits>=needed())dance()
  else{mode='lost';time=0}
  return
 }
 slot=(slot+1+Math.floor(Math.random()*(spots.length-1)))%spots.length
 elapsed=0;stage='open'
}
function start(){
 mode='play';hits=time=0;score=base
 turn=-1;slot=Math.floor(Math.random()*spots.length)
 deck=Array.from({length:goal()},(_,i)=>({bad:i%2===0}))
 for(let i=deck.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[deck[i],deck[j]]=[deck[j],deck[i]]
 }
 const lastStyle=[-1,-1]
 for(const card of deck){
  const role=Number(card.bad)
  const choices=outfits.map((_,i)=>i).filter(i=>i!==lastStyle[role])
  card.style=lastStyle[role]=choices[Math.floor(Math.random()*choices.length)]
  card.pose=Math.floor(Math.random()*3)-1
 }
 next()
}
function decide(shot){
 if(stage!=='wait'&&!(stage==='open'&&elapsed>=.12))return
 correct=shot===deck[turn].bad
 verdict=shot?(correct?'Bandit touché !':'Innocent touché !'):(correct?'Innocent épargné !':'Bandit échappé !')
 if(shot){flash=performance.now()+70;tone(115,.08)}
 if(correct){hits++;score+=100;tone(740,.16,.08)}
 else tone(155,.35,.08)
 deck[turn].shot=shot
 stage='result';elapsed=0
 if(shot&&!correct){mode='fatal';time=0}
}
function advance(dt){
 elapsed+=dt
 if(stage==='wait'){
  if(elapsed>=limit())decide(false)
  return
 }
 const duration=stage==='result'?impactDuration:.24
 if(elapsed<duration)return
 elapsed=0
 if(stage==='close')next()
 else stage=stage==='open'?'wait':'close'
}
const impactDuration=.55
function impact(t,pose){
 g.save()
 g.translate(-3*pose,14)
 if(t<.14){
  for(let i=0;i<8;i++){
   g.rotate(Math.PI/4)
   r(-1,5+t*55,2,6-t*40,gold)
  }
 }
 oval(0,0,5,4.6,'#a61c35')
 oval(0,-.4,3.8,3.5,'#210f19')
 oval(-1,4,1.2,Math.min(4,1+t*7),'#d41f36')
 if(t<.42){
  g.globalAlpha=Math.min(1,(.42-t)*8)
  for(const [vx,vy] of [[-48,-32],[37,-47],[54,-12],[-28,-55]]){
   oval(vx*t,vy*t+122*t*t,1.5,1.8,'#ce1934')
  }
 }
 g.restore()
}
function board(){
 const card=deck[turn]
 const angle=stage==='open'?elapsed/.24:stage==='close'?1-elapsed/.24:1
 spots.forEach(([x,y],i)=>{
  const active=i===slot
  const face=active&&angle>=.5
  g.save();g.translate(x,y)
  const scale=active?.6+.4*Math.sin(angle*Math.PI/2):.6
  g.scale(scale*(active?Math.abs(Math.cos(angle*Math.PI)):1),scale)
  r(-36,-41,72,86,ink);r(-33,-38,66,80,face?cream:wood)
  if(face){
   const age=mode==='fatal'?time:stage==='close'?impactDuration:elapsed
   g.save()
   if(card.shot)g.translate(0,-4*Math.sin(Math.PI*Math.min(1,age/.18)))
   actor(0,0,card.bad?2:1,.94,card.pose,card.style)
   if(card.shot)impact(age,card.pose)
   g.restore()
   label(card.bad?'BANDIT':'INNOCENT',0,39,9,card.bad?red:ink)
  }else{
   for(let j=-32;j<42;j+=13)r(-33,j,66,2,light)
   label('?',0,15,37,gold,3)
  }
  g.restore()
 })
 r(0,0,480,32,ink)
 label((level+1)+'/4  '+names[level],71,21,12)
 label((turn+1)+' / '+goal(),176,21,13)
 label(hits+' bons choix',258,21,11,gold)
 label(score+' pts',350,21,12);r(403,9,4,14,cream);r(411,9,4,14,cream)
 r(0,243,480,27,ink)
 if(stage==='result'||stage==='close')label(verdict,240,262,15,correct?'#8ee597':'#ff8876')
 else{
  label('Chinky ? Espace ou touche l’écran. Dudu ? Attends.   •   '+limit().toFixed(2).replace('.',',')+' s',240,262,11)
  r(0,240,480*(stage==='wait'?1-elapsed/limit():1),4,gold)
 }
}
function dance(){
 mode='dance';time=0
 song.currentTime=0;song.muted=!sound;song.play().catch(console.warn)
}
function frame(ms){
 let t=ms/1000,dt=Math.min(.1,t-last);last=t
 if(mode!=='pause')time+=dt
 scene(level,t)
 if(mode==='menu'){
 label('WILD WEST',240,59,39,'#9b3429',8);label('WILD WEST',240,55,39,cream,4)
 label('BUBU',240,124,72,red,10);label('BUBU',240,118,72,gold,5)
 star(106,107,30);star(374,107,30)
 for(let [x,id,s] of [[145,1,1],[335,2,1],[240,0,1.27]]){
 oval(x,210,29,5,'#60273377');actor(x,177+Math.sin(t*3+id)*2,id,s)}
 button('★  JOUER  ★',232)
 label('Tire sur Chinky • Un tir sur Dudu termine la partie • 70 % pour gagner',240,264,10,cream,3,'sans-serif')
 }else if(mode==='fatal'&&time<impactDuration){
  board()
 }else if(mode==='play'||mode==='pause'){
 if(mode==='play')advance(dt)
 if(mode==='play'||mode==='pause')board()
 if(mode==='pause'){r(0,32,480,238,'#201323aa');button('Reprendre',142)}
 }else{
 let win=mode==='dance',fatal=mode==='fatal'
 r(0,0,480,270,'#24132266')
 label(win?(level===3?'Bravo, shérif !':'Niveau réussi !'):fatal?'Dudu touché !':'Objectif manqué',240,50,30,gold,5)
 label(score+' points   ★   '+hits+' / '+goal()+' bons choix',240,77,14,cream,3)
 if(win){
 for(let i=0;i<60;i++)r((i*71+Math.sin(t*3+i)*8)%480,(i*31+time*57)%270,3,5,[gold,cream,red,'#48dfcf'][i%4])
 let d=song.ended?0:Math.sin(song.currentTime*15)
 oval(240,202,44,7,'#24132299');actor(240+(song.ended?0:20*Math.sin(song.currentTime*3)),148-12*Math.abs(d),0,1.8,d)
 }else if(fatal){
  actor(240,143,1,1.45,0,deck[turn].style)
  label('Partie terminée • Retour au niveau 1',240,207,13,cream,3)
 }else actor(240,150,0,1.6)
 button(win?(level===3?'Rejouer':'Niveau suivant'):fatal?'Rejouer':'Réessayer',239)
 }
 label(sound?'♫':'×',457,23,20,cream,3,'sans-serif')
 if(ms<flash)r(0,0,480,270,'#fff3bb44')
 requestAnimationFrame(frame)
}
function input(x,y){
 ctx??=new AudioContext();ctx.resume()
 if(x>434&&y<36){sound=!sound;song.muted=!sound;return}
 if(mode==='fatal'&&time<impactDuration)return
 if(mode==='pause'){mode='play';return}
 if(mode==='play'){
 if(y<34){if(x>383)mode='pause';return}
 decide(true)
 }else if(x>=150&&x<=330&&y>=208&&y<=259){
 if(mode==='fatal'){level=base=0}
 if(mode==='dance'){song.pause();level=(level+1)%4;base=level?score:0}
 start();tone(392)
 }
}
canvas.onpointerdown=e=>{
 const b=canvas.getBoundingClientRect()
 input((e.clientX-b.left)*480/b.width,(e.clientY-b.top)*270/b.height)
}
onkeydown=e=>{
 if(!['Space','Enter','KeyP','Escape'].includes(e.code))return
 e.preventDefault()
 if(e.repeat)return
 if(['KeyP','Escape'].includes(e.code)){
  if(mode==='play')mode='pause'
  else if(mode==='pause')mode='play'
 }else if(mode!=='play'||e.code==='Space')input(240,234)
}
document.onvisibilitychange=()=>{if(document.hidden&&mode==='play')mode='pause'}
document.fonts.load('20px Rye').finally(()=>requestAnimationFrame(frame))
