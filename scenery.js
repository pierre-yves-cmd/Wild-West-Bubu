// Each hiding place draws the character between the backdrop and its cover.
function reveal(id,x,bottom,size,side=0){
 if(slot!==id)return
 const card=deck[turn]
 const progress=stage==='open'?elapsed/.24:stage==='close'?1-elapsed/.24:1
 const hidden=(1-progress)**2
 const age=mode==='fatal'?time:stage==='close'?impactDuration:elapsed
 g.save()
 g.beginPath()
 g.rect(x-34*size,0,68*size,bottom)
 g.clip()
 g.translate(x+side*hidden*68*size,bottom-size*(22-(side?0:65*hidden)))
 g.scale(size,size)
 if(card.shot)g.translate(0,-4*Math.sin(Math.PI*Math.min(1,age/.18)))
 actor(0,0,card.bad?2:1,1,card.pose,card.style)
 if(card.shot)impact(age,card.pose)
 g.restore()
}
function plank(x,y,w,h,color=wood){
 r(x,y,w,h,ink);r(x+2,y+1,w-4,h-3,color);r(x+2,y+1,w-4,2,light)
 for(const i of [x+5,x+w-7])r(i,y+3,2,2,ink)
}
function barrel(id,x,y){
 oval(x,y+38,40,6,'#25142260')
 reveal(id,x,y,1.12)
 for(let i=-30;i<30;i+=6)plank(x+i,y,8,39,i%12?wood:light)
 for(const j of [6,28]){r(x-32,y+j,64,6,ink);r(x-31,y+j,62,2,'#907578')}
 oval(x,y,32,5,ink);oval(x,y,29,3,light);oval(x,y,24,2,wood)
}
function street(){
 for(let j=0;j<2;j++){
  const x=j?271:182
  r(x,130,27,42,"#a04a37");r(x+4,118,17,28,"#a04a37");r(x+6,118,4,36,"#cf6341")
 }
 cactus(215,178,38);cactus(274,177,49)
 for(const [x,name,color,n] of [[-5,'SALOON','#98462d',0],[293,'HÔTEL','#286368',3]]){
  for(let y=42;y<190;y+=9)plank(x,y,192,10,color)
  plank(x-4,39,200,9)
  r(x+29,45,134,22,ink);label(name,x+96,62,16,gold)
  for(const i of [0,1]){
   const cx=x+49+i*94
   r(cx-32,68,64,59,ink)
   r(cx-28,72,56,53,'#432238')
   for(const side of [-1,1]){
    for(let j=0;j<7;j++)plank(cx+side*37-6,70+j*8,13,9)
   }
   reveal(n+i,cx,125,.86)
   plank(cx-34,125,68,7,light)
  }
  plank(x-3,132,198,8)
  for(const cx of [x+10,x+178])r(cx,140,6,54,ink)
  r(x+64,140,64,55,ink)
  reveal(n+2,x+96,195,.86,n?-1:1)
  for(const cx of [x+32,x+160]){
   r(cx-14,148,28,33,ink)
   for(let i=0;i<4;i++)r(cx-11+i%2*13,151+Math.floor(i/2)*15,9,12,'#ffb34e')
  }
  plank(x,195,192,9)
 }
 barrel(6,43,191);barrel(7,435,197)
}
function tavern(){
 // A gap between the two lengths of bar leaves the swinging doors visible.
 r(178,72,124,97,ink)
 for(const x of [180,286])for(let i=0;i<8;i++)plank(x,88+i*8,14,9,light)
 reveal(0,240,148,1.12)
 for(const x of [180,242])for(let i=0;i<5;i++)plank(x,148+i*6,58,7,light)
 for(const [x,n] of [[-8,1],[310,3]]){
  for(let i=0;i<2;i++)reveal(n+i,x+49+80*i,132,.99)
  for(let i=0;i<4;i++)plank(x,135+i*10,178,11)
  plank(x-4,132,186,9,light)
  r(x,169,178,3,gold)
  for(const cx of [x+42,x+132])star(cx,162,18)
 }
 for(const [id,x,y] of [[5,75,210],[6,238,200],[7,404,217]]){
  oval(x,y+28,68,7,'#30132288')
  r(x-10,y,20,30,ink);r(x-7,y,6,30,light)
  oval(x,y+28,29,5,ink)
  reveal(id,x,y-6,1.14)
  oval(x,y+5,65,11,ink);oval(x,y,65,10,light);oval(x,y,60,7,wood)
  r(x+37,y-15,12,16,ink);r(x+39,y-14,8,13,gold);oval(x+43,y-15,7,3,cream)
 }
}
function cemetery(){
 for(let i=0;i<50;i++)r(i*71%480,36+i*43%63,1,1,cream)
 for(let x=0;x<480;x+=10){r(x,136,3,43,ink);r(x-1,135,5,3,ink)}
 r(0,145,480,3,ink)
 for(const x of [8,115,280,465]){
  r(x,104,8,78,ink);r(x-12,119,32,7,ink)
 }
 for(let x=0;x<480;x+=2){
  const y=166-16*Math.cos((x-42)*.017)
  r(x,y,2,188-y,"#493048");r(x,y,2,3,"#82617a")
 }
 const stones=[[57,115],[158,141],[267,125],[402,111],[101,199],[210,181],[329,198],[442,191]]
 stones.forEach(([x,y],id)=>{
  const s=id<4?.88:1.13
  oval(x,y+46,46,6,'#24172988')
  reveal(id,x,y,s)
  g.save();g.translate(x,y);g.scale(s,s)
  for(const [w,top,c] of [[35,0,ink],[32,3,'#b3a5bb'],[29,6,'#736781']]){
   oval(0,top+13,w,13,c);r(-w,top+13,w*2,32-top,c)
  }
  if(id%2)label('R.I.P.',0,33,17,ink)
  else{r(-3,13,6,24,ink);r(-11,20,22,5,ink)}
  r(-38,42,76,6,ink);r(-37,42,74,2,'#998aa3')
  for(let i=0;i<5;i++)oval(-32+i*4,42-i%3*3,3,3,i%2?gold:red)
  g.restore()
 })
}
function ridge(){
 for(const x of [7,35,111,135,226,344,370,462]){
  const y=178+x%21
  r(x,y-78,7,78,ink)
  for(let j=0;j<3;j++)for(let i=0;i<12;i++)
   r(x+3-i*2,y-112+j*22+i*3,2+i*4,4,i<4?'#fffaff':'#254451')
 }
 for(let x=0;x<480;x+=2){
  const y=159+Math.sin(x*.029)*12
  r(x,y,2,195-y,"#96adcd");r(x,y,2,5,"#f0fcff")
 }
 const rocks=[[39,137],[170,110],[292,141],[414,121],[88,207],[222,188],[342,204],[440,192]]
 rocks.forEach(([x,y],id)=>{
  if(id<4)for(let j=0;j<52;j+=2)r(x-52-j*.5,y+29+j,104+j,3,"#798bb0")
  oval(x,y+34,66,8,'#7684aa')
  reveal(id,x,y,id<4?.91:1.15)
  for(let i=-54;i<55;i+=4){
   const h=Math.max(0,Math.abs(i)-28)*.95+Math.sin(i*.15)*2
   r(x+i,y+h,4,36-h,i<10?'#585978':'#39405f')
   r(x+i,y+h,4,10+Math.sin(i*.2)*4,'#c7e4ff')
   r(x+i,y+h,4,6,'#fffaff')
  }
  oval(x+24,y+35,41,5,'#edf6ff')
 })
}
const locations=[street,tavern,cemetery,ridge]
