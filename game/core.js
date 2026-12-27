const END=1200, PAD=-240, EXIT=240, LOCK=120
class Room {
  constructor(){this.tracks=[]; this.retry()}
  retry(){
    this.tick=0; this.x=0; this.face=1; this.motion=0; this.pending=false
    this.mode='ready'; this.path=[this.pose()]; this.gate=0
  }
  pose(){return {x:this.x,face:this.face,walk:!!this.motion}}
  contact(t=this.tick){return this.path[t]?.x===PAD||this.tracks.some(track=>track[t].x===PAD)}
  undo(){this.tracks.pop();this.retry()}
  record(){
    if(this.mode!=='running')return
    if(this.x%30){this.pending=true;return}
    if(this.tracks.length>=3){this.mode='full';return}
    const tail={...this.pose(),walk:false}
    this.path[this.tick]=tail
    while(this.path.length<=END)this.path.push(tail)
    this.tracks.push(this.path);this.retry()
  }
  step(dir){
    if(this.mode==='ready'&&dir)this.mode='running'
    if(this.mode!=='running')return
    if(this.x%30===0){
      this.motion=dir
      if(dir)this.face=dir
      if((this.x===PAD&&dir<0)||(this.x===LOCK&&dir>0&&!this.contact()))this.motion=0
    }
    this.x+=this.motion;this.path[++this.tick]=this.pose()
    const open=this.contact()||this.x>LOCK
    this.gate=Math.max(0,Math.min(30,this.gate+(open?1:-1)))
    if(this.x===EXIT)this.mode='won'
    else if(this.tick===END||this.pending)this.record()
  }
}
if(typeof module!=='undefined')module.exports=Room
