const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),c=canvas.getContext('2d')
const white='#f4f4e9',cyan='#56fafa',gold='#ffbf59',night='#040d1c'
const room=new Room(),images={},range=document.querySelector('input')
let paused=false,inspect=false,target=null,held=0,queued=0,ambient=0,fx=0,muted=false,audio
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function unlock(){
 if(!muted&&window.AudioContext){audio??=new AudioContext();if(audio.state==='suspended')audio.resume()}
}
function ping(hz,end,duration=.2){
 if(!audio||muted)return
 const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain()
 o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(end,t+duration)
 g.gain.value=.065;g.gain.exponentialRampToValueAtTime(.0001,t+duration)
 o.connect(g).connect(audio.destination);o.start();o.stop(t+duration)
}
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function text(str,x,y,col,size=24,align='left'){
 c.font='bold '+size+'px monospace';c.textAlign=align;c.fillStyle=col;c.fillText(str,x,y)
}
function glow(x,y,r,col){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'80');g.addColorStop(1,col+'00')
 rect(x-r,y-r,2*r,2*r,g)
}
const pos=x=>Math.round(x<0?710+x*504/240:x<=120?710+x*220/120:930+(x-120)*410/120)
const two=n=>String(n).padStart(2,'0')
function actor(p,i,t){
 const echo=i>=0,x=pos(p.x),y=505
 const img=images[(echo?'echo':'pilote')+'-'+(p.face<0?'ouest':'est')+'-'+(p.walk?'marche':'repos')]
 const n=Math.floor(p.walk?t/6:ambient*3)%(p.walk?8:4)
 c.save();c.imageSmoothingEnabled=false
 function sprite(dx){c.drawImage(img,n*32,0,32,32,x-56+dx,y-105,112,112)}
 if(echo){
  glow(x,455,88,cyan)
  if(p.walk&&!reduced){c.globalAlpha=.23;sprite(-p.face*23);c.globalAlpha=.13;sprite(-p.face*39)}
  c.globalAlpha=.93
 }else{
  c.fillStyle='#01091888';c.beginPath();c.ellipse(x,y-1,37,7,0,0,Math.PI*2);c.fill()
 }
 sprite(0)
 if(!echo){
  c.translate(0,2*y+3);c.scale(1,-1);c.globalAlpha=.13;sprite(0)
 }
 c.restore()
 if(echo){
  const top=381-i*28
  rect(x-21,top-22,42,28,'#042133bb');text(two(i+1),x,top,cyan,24,'center')
 }else{
  for(let a=0;a<9;a++)rect(x-13+a*1.5,375+Math.round(Math.sin(ambient*3)*4)+a*2,26-3*a,2,white)
 }
}
function gate(open,active){
 if(!active){
  c.save();c.lineJoin='round';c.strokeStyle='#102233d9';c.lineWidth=13;c.beginPath()
  c.moveTo(251,481);c.lineTo(251,334);c.lineTo(263,324);c.lineTo(958,324);c.lineTo(967,341);c.lineTo(1006,341);c.stroke()
  c.lineWidth=3;c.strokeStyle='#7893a7';c.stroke();c.restore()
  rect(174,490,65,35,'#243d55');text('A',206,518,white,30,'center')
 }else{glow(205,507,98,gold);glow(1006,341,44,gold);glow(1133,490,95,cyan)}
 if(open>=1)return
 c.save();c.beginPath();c.rect(1057,311,152,176);c.clip()
 for(let j=0;j<2;j++){
  c.save();c.translate(1133+(j?1:-1)*Math.round(open*77),311);if(j)c.scale(-1,1)
  rect(-76,0,76,176,'#061220')
  for(let y=0;y<176;y+=44){
   rect(-75,y,71,41,'#34546a');rect(-75,y+3,70,38,'#162d41');rect(-74,y+6,66,29,'#203c51')
   for(let k=0;k<3;k++)rect(-62,y+12+k*6,32,3,'#081828')
   rect(-15,y+6,4,4,'#7192a1')
  }
  rect(-5,0,3,176,'#ff675f');c.restore()
 }
 c.restore()
}
function timeline(t){
 let tracks=[room.path,...room.tracks],h=tracks.length>2?21:29,top=762-(tracks.length-1)*h/2
 rect(15,714,1410,91,night);c.strokeStyle='#7796b4';c.lineWidth=1;c.strokeRect(16,714,1408,90)
 tracks.forEach((path,i)=>{
  const y=Math.round(top+i*h),col=i?cyan:white
  text(i?'ÉCHO '+two(i):'TOI',37,y+7,col,h-7)
  rect(160,y,1240,2,'#536b81')
  for(let k=0;k<=10;k++)rect(160+k*124,y-4,2,10,'#98acbd')
  for(let k=0;k<path.length;){
   let x=160+Math.round(k*1240/END)
   const on=path[k].x===PAD
   let end=k+1
   while(end<path.length&&(path[end].x===PAD)===on)end++
   const width=Math.max(2,Math.round((end-k)*1240/END))
   rect(x,y-1,width,3,col)
   if(on){rect(x,y-4,width,9,'#995824');for(let z=0;z<width;z+=6)rect(x+z,y-4,3,9,gold);if(path[k-1]?.x!==PAD){c.save();c.translate(x,y);c.rotate(Math.PI/4);rect(-5,-5,10,10,gold);c.restore()}}
   k=end
  }
 })
 let x=160+Math.round(t*1240/END);rect(x,720,3,79,white);rect(x-4,727,11,10,white)
}
function draw(){
 const t=inspect?+range.value:room.tick,active=room.contact(t)
 c.drawImage(images.bg,0,0,1440,810)
 for(let i=0;i<90;i++){
  const x=166+(i*279.2+Math.sin(ambient+i)*5)%1110,y=232-((ambient*(4+i%7)+i*37)%160)
  if(Math.abs(x-489)>24&&Math.abs(x-947)>24)rect(x,y,i%3+1,2,'#99ffff88')
 }
 for(let x of [69,1371,417])glow(x,x===417?362:220,43+6*Math.sin(ambient*2+x),gold)
 gate(inspect||reduced?+(active||(!inspect&&room.x>LOCK)):room.gate/30,active)
 room.tracks.forEach((path,i)=>actor(path[t],i,t))
 if(!inspect)actor(room.pose(),-1,t)
 if(fx>0&&!reduced){c.save();c.globalAlpha=fx;c.strokeStyle=cyan;c.lineWidth=4;c.beginPath();c.arc(710,453,120*(1-fx),0,7);c.stroke();c.restore()}
 text('01  /  LE SAS',24,30,white,27)
 c.strokeStyle=gold;c.lineWidth=3;c.beginPath();c.arc(1306,20,13,0,7);c.moveTo(1306,11);c.lineTo(1306,20);c.lineTo(1313,23);c.stroke()
 text('00:'+two(Math.ceil((END-t)/60)),1416,30,gold,27,'right')
 timeline(t)
}
function clear(){held=queued=0;target=null}
function accessible(){return !paused&&['ready','running'].includes(room.mode)}
function update(){
 let n=room.tracks.length
 $('loop').textContent='BOUCLE '+two(n+1)
 $('record').disabled=!accessible()||!room.tick||room.pending
 $('retry').disabled=$('pause').disabled=$('left').disabled=$('right').disabled=!accessible()
 let msg=inspect?'Aperçu des échos enregistrés':room.mode==='won'?'Sortie atteinte.':room.pending?'Fin du déplacement…':
 room.x===PAD?'Crée ton écho ici pour maintenir la plaque A.':
 room.contact()?'Sas ouvert · Rejoins la flèche à droite.':
 room.tracks.some(a=>a.some(p=>p.x===PAD))?'Va à droite. Ton écho peut ouvrir le sas.':
 n?'Ton écho ne touche pas A. Marche à gauche et enregistre sur la plaque.':
 'Marche sur A, à gauche, avec ← ou en cliquant sur la plaque.'
 if($('hint').textContent!==msg)$('hint').textContent=msg
 $('inspect').hidden=!inspect
 if(inspect)document.querySelector('output').value=(range.value/60).toFixed(1)+' s'
}
function dialog(title,body,buttons){
 clear();paused=true;inspect=false;update()
 $('overlay').hidden=false;$('title').textContent=title;$('info').textContent=body;$('actions').replaceChildren()
 buttons.forEach(([name,fn],i)=>{let a=document.createElement('button');a.textContent=name;a.onclick=fn
 if(!i)a.className='primary'
 $('actions').append(a)})
 $('actions').firstChild.focus()
}
function resume(){
 paused=inspect=false;$('overlay').hidden=true;clear();update()
}
function retry(){room.retry();resume()}
function reset(){room.tracks=[];retry()}
function confirmReset(){dialog('Effacer les échos ?','Tous les trajets de la salle seront perdus.',[['Annuler',menu],['Réinitialiser',reset]])}
function undo(){room.undo();resume()}
function menu(){
 if(room.mode==='won'){
  dialog('Sas franchi','Salle 01 terminée avec '+room.tracks.length+' écho'+(room.tracks.length>1?'s':'')+' en '+(room.tick/60).toFixed(2).replace('.',',')+' s sur la dernière boucle.',[['Rejouer',reset]]);return
 }
 const full=room.mode==='full'
 const actions=full?[]:[['Reprendre',resume]]
 if(room.tracks.length)actions.push(['Examiner les échos',()=>{inspect=true;range.value=room.tick;$('overlay').hidden=true;update();range.focus()}],['Retirer le dernier écho',undo])
 actions.push(['Recommencer la boucle',retry],['Effacer la salle',confirmReset],[reduced?'Activer les animations':'Réduire les animations',()=>{reduced=!reduced;menu()}])
 dialog(full?'Trois échos en mémoire':'Pause',full?'Aucune piste remplacée. Libère une place ou réessaie avec ces échos.':'Flèches, Q/D ou A/D pour marcher. Clique sur le sol pour choisir une destination. Espace fixe ton écho jusqu’à la fin des 20 s. R relance la boucle. Retour arrière retire le dernier écho.',actions)
}
function changed(old){
 if(room.mode===old)return
 if(room.mode==='ready'){clear();fx=1;ping(800,180,.55)}
 if(room.mode==='won'||room.mode==='full'){ping(350,room.mode==='won'?1080:120,.65);menu()}
 update()
}
function record(){if(accessible()){let old=room.mode;room.record();changed(old);update()}}
function step(){
 if(!accessible())return
 let old=room.mode,on=room.contact()
 if(room.x===target)target=null
 let dir=target===null?held||queued:Math.sign(target-room.x)
 if(room.x%30===0)queued=0
 room.step(dir)
 if(room.contact()!==on)ping(room.contact()?230:440,room.contact()?880:180,.35)
 changed(old)
}
function move(d){if(accessible()){unlock();target=null;queued=held=d}}
for(const [id,d] of [['left',-1],['right',1]]){
 const btn=$(id)
 btn.onpointerdown=e=>{btn.setPointerCapture(e.pointerId);move(d)}
 btn.onlostpointercapture=()=>{if(held===d)held=0}
 btn.onclick=e=>{if(!e.detail&&accessible()){move(d);held=0;btn.blur()}}
}
canvas.onpointerdown=e=>{
 if(!accessible())return
 unlock();clear()
 let x=e.offsetX*1440/canvas.clientWidth
 target=Array.from({length:17},(_,i)=>30*(i-8)).reduce((a,b)=>Math.abs(pos(a)-x)<Math.abs(pos(b)-x)?a:b)
}
$('record').onclick=record;$('retry').onclick=retry;$('pause').onclick=menu;$('back').onclick=menu
range.oninput=update
$('sound').onclick=()=>{muted=!muted;$('waves').setAttribute('d',muted?'M16 9L22 15M16 15L22 9':'M16 8Q20 12 16 16M19 5Q26 12 19 19');unlock();ping(300,600)}
$('wide').hidden=!document.fullscreenEnabled
$('wide').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
const direction=k=>['arrowleft','a','q'].includes(k)?-1:['arrowright','d'].includes(k)?1:0
window.onkeydown=e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return
 const k=e.key.toLowerCase()
 if(k==='escape'||k==='p'){if(!e.repeat){if(inspect)menu();else if(!paused)menu();else if(room.mode!=='won'&&room.mode!=='full')resume()}return}
 if(!accessible())return
 if(!direction(k)&&![' ','r','backspace'].includes(k))return
 if(k===' '&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&e.target!==$('left')&&e.target!==$('right'))return
 e.preventDefault();if(e.repeat)return
 if(direction(k)){document.activeElement.blur();move(direction(k))}
 if(k===' ')record()
 if(k==='r')retry()
 if(k==='backspace'&&room.tracks.length)undo()
}
window.onkeyup=e=>{if(direction(e.key.toLowerCase())===held)held=0}
window.onblur=()=>{clear();if(!paused&&room.mode==='running')menu()}
document.onvisibilitychange=()=>{if(document.hidden)window.onblur()}
let last=0,acc=0
function frame(now){
 const dt=(now-last)/1000;last=now
 if(dt>.5&&room.mode==='running'&&!paused)menu()
 if(!paused){
  if(!reduced)ambient+=Math.min(dt,.1)
  fx=Math.max(0,fx-dt*2)
  acc+=Math.min(dt,.5)*60
  while(acc>=1){step();acc--}
 }
 update();draw();requestAnimationFrame(frame)
}
Promise.all(Object.entries(ASSETS).map(async ([k,v])=>{
 const img=images[k]=new Image();img.src=v;await img.decode()
})).then(()=>{update();requestAnimationFrame(frame)}).catch(()=>{$('hint').textContent='Chargement interrompu. Recharge la page.'})
