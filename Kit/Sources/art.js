const colors={Abysse:'#07131F',Acier:'#20394B',Présent:'#F4F4E9',Écho:'#56E8E1',Circuit:'#FFBF59',Danger:'#FF675F'}
const [N,S,W,C,A,R]=Object.values(colors),K='#030917',B='#395c77',L='#7698a6',D='#11253b',T='#008ab3',O='#ad561e'
let files={},meta={},art={},c,seed=38
function rand(n){seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
function canvas(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;c=a.getContext('2d');c.imageSmoothingEnabled=false;return a}
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)}
function dot(x,y,f){box(x,y,1,1,f)}
function line(x,y,u,v,f){let n=Math.max(Math.abs(x-u),Math.abs(y-v),1);for(let i=0;i<=n;i++)dot(x+(u-x)*i/n,y+(v-y)*i/n,f)}
function rim(x,y,w,h,f,b=K){box(x+1,y,w-2,h,b);box(x,y+1,w,h-2,b);box(x+1,y+1,w-2,h-2,f)}
function light(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f+'77');g.addColorStop(1,f+'00');box(x-r,y-r,r*2,r*2,g)}
function save(name,a){art[name]=a;files[name+'.png']=a.toDataURL()}
function sheet(name,w,h,n,fps,paint,loop=true){
 let frames=[]
 for(let i=0;i<n;i++){let a=canvas(w,h);paint(i);frames.push(a)}
 let a=canvas(w*n,h);frames.forEach((f,i)=>c.drawImage(f,i*w,0));save('Sprites/'+name,a)
 meta[name]={width:w,height:h,frames:n,fps,loop,anchor:[w/2,h-2]}
}
function diver(i,face,echo,move){
 let side=face==='est'||face==='ouest',back=face==='nord',step=move?[0,2,3,2,0,-2,-3,-2][i]:0
 if(face==='ouest'){c.translate(32,0);c.scale(-1,1)}
 for(let j of [-1,1]){
 let x=13+j*4+(side?j*step:0),y=23-(j*step>0?2:0)
 rim(x,y,6,7,B);box(x+1,y+1,4,2,W);box(x+1,y+3,4,1,A);box(x,y+5,7,2,K);box(x+1,y+5,5,1,L)}
 c.translate(0,move?-(i%4===2):+(i===2))
 if(side){rim(4,14,7,11,B);box(5,16,2,7,L);box(5,18,4,2,A)}
 rim(9,13,14,12,L);box(11,16,10,6,W);box(10,22,12,2,S);box(15,22,3,2,A)
 for(let j of side?[0]:[-1,1]){
 let x=side?12-step:13+8*j,y=16+(side?0:Math.sign(step)*j)
 rim(x,y,6,8,L);box(x+1,y+1,4,3,W);box(x+1,y+4,4,1,O);box(x+1,y+5,4,1,A);box(x+2,y+6,2,1,S)}
 if(back){rim(10,15,12,9,B);box(12,17,8,4,S);box(13,18,6,1,C)}
 for(let y=0;y<15;y++){
 let d=[5,3,2,1,1,0,0,0,0,0,1,1,2,3,5][y],x=6+d
 box(x,y+2,20-d*2,1,K);if(y&&y<14){box(x+1,y+2,18-d*2,1,y<10?W:L);box(x+1,y+2,2,1,y<6?'#c7d7d6':B)}}
 if(!back){
 let x=side?14:9,w=side?12:14
 rim(x,5,w,10,O);rim(x+1,6,w-2,8,K,A);box(x+3,7,w-6,3,S);box(x+4,7,w-7,1,T);box(x+3,8,3,1,C);dot(x+3,9,W);box(x+w-5,12,2,1,B)}
 if(side){rim(6,7,6,6,B);box(7,8,4,4,A);box(8,9,2,2,W)}
 else if(back){box(11,8,10,3,L);box(12,9,8,1,B)}
 if(echo){
 let p=c.getImageData(0,0,32,32),d=p.data
 for(let k=0;k<d.length;k+=4)if(d[k+3]){let row=k>>7,bright=d[k]>180,edge=d[k]<9
 d.set(edge?[92,255,251,238]:bright?[45,223,240,165]:[0,113,154,178],k)
 if((row+i)%4===0)d[k+3]=105}
 c.putImageData(p,0,0);for(let k=0;k<6;k++)dot(2+(k*3+i)%4,27-(k*7+i)%23,C)
 }}
for(let who of ['pilote','echo'])for(let dir of ['est','ouest','nord','sud'])for(let m of [0,1])
 sheet([who,dir,m?'marche':'repos'].join('-'),32,32,m?8:4,m?10:3,i=>diver(i,dir,who==='echo',m))
sheet('sas',64,64,9,16,i=>{
 for(let j of [0,52]){
 rim(j,0,12,64,S);box(j+2,2,8,60,B)
 for(let y=3;y<60;y++)for(let x=2;x<10;x++)dot(j+x,y,(x+y)%12<6?K:A)
 for(let y of [1,53]){rim(j,y,12,10,S);box(j+3,y+3,6,3,i?A:R);box(j+3,y+3,6,1,W)}}
 for(let j of [0,1]){c.save();if(j){c.translate(64,0);c.scale(-1,1)}
 let w=20-i*2;box(12,0,w,64,K);box(12,1,w-1,62,B);box(12,2,w-2,60,D)
 for(let y=5;y<60;y+=10)box(12,y,w-2,8,S);box(10+w,4,1,56,i?C:R);c.restore()}
},false)
sheet('plaque',32,16,2,6,i=>{rim(0,0,32,16,K);rim(2,1+i,28,12,i?A:S,i?W:B)
 for(let y=0;y<5;y++)for(let x=0;x<5;x++)if(['01110','10001','11111','10001','10001'][y][x]==1)box(11+2*x,3+y*2+i,2,2,i?N:W)},false)
sheet('retour',48,48,12,18,i=>{for(let j=0;j<56;j++){let t=j*Math.PI/28,r=(12-i)*(1.3+j%3*.22);box(23+Math.cos(t)*r,23+Math.sin(t)*r,2,1,j%4?C:W)}},false)
sheet('raie',240,64,16,6,i=>{
 let t=i*Math.PI/8
 for(let j=0;j<5;j++)for(let x=0;x<140;x++){
 let y=31+(j-2)*(4+Math.sin(x*.044+t)*3)+Math.sin(x*.068+t+j)*7
 if(x>10*j){box(x,y,2,2,'#073550');if(j%2===0)dot(x,y,T)}}
 for(let x=0;x<124;x++){
 let s=x/124,b=Math.sin(s*Math.PI),h=b*11+Math.pow(b,14)*(13+5*Math.sin(t)),y=32-6*s+Math.sin(t+s*4)*2
 for(let j=-Math.floor(h);j<=h;j++){let u=x+104-Math.abs(j)*1.42
 dot(u,y+j,j<-h+1?C:j>h-2?'#105373':j>h*.4?'#062239':'#041a30')
 if((x*7+j*13)%23===0&&Math.abs(j)>3)dot(u,y+j,T)}
 if(x%3===0)dot(104+x,y+Math.sin(s*12)*b*6,C)}
 box(212,27+Math.sin(t+3.5)*2,3,1,C)
})
function tile(i){
 box(0,0,32,32,N);box(1,1,31,30,B);box(1,2,30,29,S)
 for(let k=0;k<60;k++)box(1+rand(28),3+rand(27),rand(3),1,rand(2)?'#234360':'#1c3048')
 for(let x of [2,28])for(let y of [3,28]){box(x,y,2,2,D);dot(x,y,L)}
 if(i===1){rim(3,4,26,24,K,B);for(let y=6;y<27;y+=3)box(5,y,22,1,B)}
 if(i===2){for(let y=9;y<24;y++)for(let x=1;x<31;x++)dot(x,y,(x+y)%14<7?A:K)}
 if(i===3){box(5,14,20,4,C);for(let j=0;j<9;j++)box(24-j,15-j,4,2*j+2,C)}
 if(i>=4){let f=i%2?A:L
 box(0,13,i<6?32:19,6,N);box(0,15,i<6?32:17,2,f)
 if(i>=6){box(13,0,6,16,N);box(15,0,2,17,f)}}
}
let tiles=canvas(256,32)
for(let i=0;i<8;i++){c.save();c.translate(32*i,0);tile(i);c.restore()}save('Decors/dalles',tiles)
function frame(name,i,x,y){let a=art['Sprites/'+name],{width:w,height:h}=meta[name];c.drawImage(a,w*i,0,w,h,x,y,w,h)}
function steel(x,y,w,h){
 rim(x,y,w,h,D);box(x+2,y+1,w-4,1,B);box(x+2,y+h-3,w-4,2,N)
 for(let k=0;k<w*h/15;k++)dot(x+1+rand(w-2),y+1+rand(h-2),rand(6)?S:'#593a32')
 for(let j of [x+2,x+w-4])for(let l of [y+2,y+h-5]){box(j,l,2,2,K);dot(j,l,B)}}
function pipes(y){
 for(let j=0;j<15;j++){
 let x=j*32;steel(x,y,32,32)
 if(j%3===0)c.drawImage(tiles,32,0,32,32,x,y,32,32)
 else {for(let k of [6,16]){box(x,y+k,32,9,K);box(x,y+k+1,32,6,S);box(x,y+k+2,32,1,B);steel(x+rand(24),y+k-1,7,10)}}
 if(j%4===1){rim(x+5,y+9,22,10,K,B);box(x+9,y+12,14,4,A);box(x+10,y+13,12,2,W);light(x+16,y+14,26,A)}}}
for(let [idx,name,tint] of [[0,'sas','#0575a1'],[1,'serre','#09847e'],[2,'faille','#4d4995']]){
 let sea=canvas(480,270),g=c.createLinearGradient(0,12,0,94);g.addColorStop(0,tint);g.addColorStop(1,N);box(0,0,480,270,g)
 for(let k=0;k<48;k++){let x=rand(490),w=rand(21);for(let y=0;y<105;y++)box(x-y*.47,y,w,1,'#73faff09')}
 for(let k=0;k<800;k++)dot(rand(480),rand(98),rand(3)?'#66ffff45':'#010c2844')
 for(let j=0;j<480;j++){let h=rand(4)+9+Math.sin(j*.055)*5+Math.cos(j*.024)*6;box(j,101-h,1,34,N)
 if(rand(10)<2)for(let k=0;k<(idx===1?40:15)+rand(10);k++){let x=j+Math.sin(k*.4+j)*2;dot(x,100-h-k,S);if(k%3===0)box(x-1,100-h-k,3,1,idx===1?'#36988c':'#11678a')}}
 for(let i=0;i<23;i++){let x=rand(460),y=30+rand(41);box(x,y,4,2,D);box(x-2,y-1,1,3,D);dot(x+3,y,L)}
 save('Decors/'+name+'-eau',sea)
 let a=canvas(480,270)
 for(let j=0;j<=5;j++){let x=j*96-6;steel(x,8,12,93);box(x+3,12,5,82,N)
 for(let k=0;k<12;k++){box(x-k,12+k,12+2*k,1,D);box(x-k,95-k,12+2*k,1,D)}}
 for(let y of [0,95])for(let j=0;j<480;j+=60)steel(j,y,60,10)
 pipes(104);pipes(199);pipes(231)
 for(let j=0;j<15;j++)for(let y of [135,167])c.drawImage(tiles,32*(j===13&&y===167?3:idx===1&&j%4===1?1:idx===2&&j%5===0?2:0),0,32,32,j*32,y,32,32)
 for(let y of [135,196])box(0,y,480,3,K)
 for(let x of [48,176,304,432]){light(x,136,42,A);for(let i=0;i<45;i++)box(x-9+rand(15),136+rand(50),rand(7),1,'#ffbf5922')}
 box(0,263,480,7,N)
 save('Decors/'+name+'-structure',a)
 let bg=canvas(480,270);c.drawImage(sea,0,0);frame('raie',3,100+idx*30,20);c.drawImage(a,0,0);save('Decors/'+name,bg)
}
let gl={E:[31,16,16,30,16,16,31],C:[15,16,16,16,16,16,15],H:[17,17,17,31,17,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],R:[30,17,17,30,20,18,17],T:[31,4,4,4,4,4,4],L:[16,16,16,16,16,16,31]}
function glyphs(word,x,y,s,gap,f){
 let p=''
 for(let l of word){gl[l].forEach((v,j)=>{for(let k=0;k<5;k++)if(v&(16>>k))p+='M'+(x+k*s)+' '+(y+j*s)+'h'+s+'v'+s+'h-'+s+'Z'});x+=5*s+gap}
 return '<path fill="'+f+'" d="'+p+'"/>'}
for(let variant of ['nuit','clair','mono','icone','symbole']){
 let ink=variant==='clair'?N:W,accent=variant==='clair'?'#006f79':variant==='mono'?W:C,small=['icone','symbole'].includes(variant),w=small?40:144
 let body=variant==='icone'?'<rect width="40" height="40" fill="'+N+'"/>':''
 body+='<path fill="'+accent+'" d="M16 3H28V6H33V10H36V14H31V11H27V8H16V11H12V15H9V25H12V29H16V32H27V29H31V26H36V30H33V34H28V37H16V34H11V31H7V26H4V14H7V9H11V6H16Z"/>'
 body+='<path fill="'+ink+'" d="M15 13H26V16H19V18H25V22H19V24H26V27H15Z"/><path fill="'+(variant==='mono'?W:variant==='clair'?O:A)+'" d="M30 17H36V23H30Z"/>'
 if(!small)body+=glyphs('ECHO',46,2,3,9,ink)+glyphs('PROTOCOL',46,28,1.5,4,accent)
 files['Logo/'+variant+'.svg']='<svg xmlns="http://www.w3.org/2000/svg" width="'+w*10+'" height="400" viewBox="0 0 '+w+' 40" shape-rendering="crispEdges">'+body+'</svg>'
}
function scene(t){
 let a=canvas(480,270)
 c.drawImage(art['Decors/sas-eau'],0,0);frame('raie',Math.floor(t*6)%16,110+Math.round(12*Math.sin(t*.7)),19)
 c.drawImage(art['Decors/sas-structure'],0,0)
 let on=t>=4,f=on?A:L
 for(let [x,y,w,h] of [[67,110,3,68],[67,110,304,3],[368,110,3,30]]){box(x-1,y-1,w+2,h+2,N);box(x,y,w,h,f)}
 for(let x=70;x<370;x+=12)dot(x,111,on?W:N)
 frame('sas',Math.min(8,Math.max(0,Math.floor((t-4)*16))),346,135)
 frame('plaque',+on,52,174)
 if(on){light(68,180,28,A);light(378,160,34,C)}
 for(let e of [1,0]){
 let x=Math.round(e?236-Math.min(t,4)*42:236+Math.min(t,2)*42+Math.max(0,t-6)*56),walk=e?!on:t<2||t>=6
 let id=(e?'echo-'+(on?'est':'ouest'):'pilote-est')+(walk?'-marche':'-repos')
 box(x-10,176,20,3,'#00071488');frame(id,Math.floor(t*meta[id].fps)%meta[id].frames,x-16,148)
 if(e){light(x,164,24,C);c.fillStyle=C;c.font='bold 10px monospace';c.fillText('01',x-6,146)}
 else for(let i=0;i<4;i++)box(x-4+i,142+i,8-i*2,1,W)}
 box(0,0,480,15,N);box(0,222,480,48,N)
 function label(txt,x,y,f){c.fillStyle=f;c.font='bold 10px monospace';c.fillText(txt,x,y)}
 label('01  /  LE SAS',9,11,W);label('00:'+String(20-Math.floor(t)).padStart(2,'0'),440,11,A)
 for(let j=0;j<2;j++){let y=237+j*17;label(j?'ÉCHO 01':'TOI',9,y+3,j?C:W);box(68,y,400,1,B);box(68,y,Math.round(t*20),2,j?C:W);for(let x=68;x<=468;x+=40)box(x,y-2,1,5,L)}
 box(68+t*20,229,2,33,W);return a
}
save('Decors/sas-actif',scene(4.55))
