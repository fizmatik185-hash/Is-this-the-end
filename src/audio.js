export class Sound {
  constructor(settings){
    this.settings=settings;
    this.buffer=null;this.ctx=null;this.live=false;this.last={};this.musicLoading=false;
  }
  unlock(){
    if(this.settings.mute)return;
    if(!this.ctx){
      try{
        const ctx=this.ctx=new AudioContext({latencyHint:'interactive'});
        const gain=this.bus=ctx.createGain(),limiter=ctx.createDynamicsCompressor();
        gain.gain.value=.55;gain.connect(limiter);limiter.connect(ctx.destination);
        limiter.threshold.value=-17;limiter.ratio.value=6;limiter.attack.value=.003;limiter.release.value=.175;
        this.bg=ctx.createGain();this.bg.connect(ctx.destination);this.bg.gain.value=.001;
        this.noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
        const data=this.noise.getChannelData(0);
        for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1;
      }catch{this.ctx=null;return}
    }
    if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});
    this.sync();
  }
  sync(){
    const ctx=this.ctx;
    if(!ctx)return;
    const {mute,music}=this.settings,now=ctx.currentTime;
    this.bus.gain.setTargetAtTime(mute?0:.63,now,.019);
    const play=music&&!mute&&this.live&&!document.hidden;
    this.bg.gain.setTargetAtTime(play?.316:0,now,play?.354:.076);
    if(play&&!this.musicLoading&&!this.track){
      this.musicLoading=true;
      fetch(window.LOCAL_ASSETS?.['audio/line.ogg']||'audio/line.ogg')
        .then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(buffer=>{
          const node=this.track=ctx.createBufferSource();node.buffer=buffer;node.loop=true;
          node.connect(this.bg);node.start();
        }).catch(()=>{this.musicLoading=false});
    }
  }
  play(live){this.live=live;this.sync()}
  limit(id,sec){
    const t=this.ctx.currentTime;
    if(t-(this.last[id]??-10)<sec)return false;
    this.last[id]=t;return true;
  }
  noiseFX(freq,amount,duration,delay=0,mode='lowpass'){
    const c=this.ctx,n=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),start=c.currentTime+delay;
    n.buffer=this.noise;n.playbackRate.value=.85+Math.random()*.24;
    f.type=mode;f.frequency.setValueAtTime(freq,start);f.frequency.exponentialRampToValueAtTime(Math.max(120,freq*.22),start+duration);
    g.gain.setValueAtTime(amount,start);g.gain.exponentialRampToValueAtTime(.0001,start+duration);
    n.connect(f);f.connect(g);g.connect(this.bus);
    n.start(start,Math.random()*.18);n.stop(start+duration);
  }
  tone(a,b,d,v,type='sine',delay=0){
    const c=this.ctx,n=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay;
    n.type=type;n.frequency.setValueAtTime(a,t);n.frequency.exponentialRampToValueAtTime(b,t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.004);
    g.gain.exponentialRampToValueAtTime(.0001,t+d);
    n.connect(g);g.connect(this.bus);n.start(t);n.stop(t+d+.01);
  }
  click(){
    this.unlock();if(!this.ctx||this.settings.mute)return;
    this.noiseFX(3200,.28,.111);this.tone(417,198,.096,.112,'triangle');
  }
  vibrate(t){
    if(this.settings.vibrate&&navigator.vibrate&&navigator.userActivation?.hasBeenActive)navigator.vibrate(t);
  }
  event(e){
    if(e.t==='hurt')this.vibrate(46);if(e.t==='evolve')this.vibrate([16,31,22]);
    if(!this.ctx||this.settings.mute)return;
    const k=e.kind;
    switch(e.t){
      case 'fire':{
        if(!this.limit('fire',.047))break;
        if(k==='laser'||k==='beam'||k==='arc'){
          this.tone(k==='beam'?465:1130,k==='arc'?69:145,k==='beam'?.134:.17,.136,k==='arc'?'sawtooth':'triangle');
          this.noiseFX(3940,.115,.133,0,'bandpass');
        }else if(k==='flame'){
          this.noiseFX(1025,.623,.441);this.noiseFX(220,.985,.5);
        }else if(k==='cannon'||k==='rift'){
          this.tone(645,42,.337,.297,'triangle');this.noiseFX(2207,.887,.59);
          this.tone(154,24,.55,.679);
        }else if(k==='hive'||k==='bite'){
          this.noiseFX(896,.537,.249);this.tone(198,51,.284,.292,'sawtooth');
        }else{
          this.noiseFX(5760,.62,.093);this.tone(177+Math.random()*26,42,.164,.61);
          this.noiseFX(1278,k==='triple'?1.58:.95,.292);this.noiseFX(3723,.168,.086,.064,'bandpass');
          if(k==='triple')this.noiseFX(1710,.872,.225,.041);
        }
        break;
      }
      case 'ray':
        if((e.style==='ally'||e.style==='strafe')&&this.limit('soldier',.12)){
          this.noiseFX(1637,.193,.243);this.tone(106,59,.148,.079);
        }break;
      case 'blast':case 'tank':
        if(!this.limit('blast',.163))break;
        this.tone(121,25,.66,.86);this.noiseFX(1664,1.33,.64);this.noiseFX(463,.98,.857,.107);break;
      case 'kill':
        if(this.limit('kill',.119)){this.noiseFX(1911,.389,.245);this.tone(198,31,.351,.124,'triangle')}
        break;
      case 'spawn':
        if((e.giant||this.limit('creature',6))&&this.live){
          this.tone(e.giant?87:149,47,.75,e.giant?.22:.054,'sawtooth');this.noiseFX(570,.3,.638);
        }break;
      case 'jump':this.noiseFX(861,.57,.37);this.tone(92,262,.234,.118);break;
      case 'land':this.noiseFX(934,.37,.197);this.tone(109,43,.176,.28);break;
      case 'warning':this.tone(1580,282,.981,.13,'triangle');this.noiseFX(2688,.137,.828);break;
      case 'plane':this.noiseFX(683,.342,.821);this.tone(194,81,1.6,.035,'sawtooth');break;
      case 'hurt':this.noiseFX(787,.98,.392);this.tone(197,41,.378,.33,'triangle');break;
      case 'clear':case 'evolve':this.tone(226,996,.475,.13,'triangle');this.noiseFX(2892,.246,.619);break;
      case 'pickup':
        if(this.limit('pickup',.084)){
          this.tone(k==='bio'?882:482,k==='aid'?1343:1642,k==='bio'?.117:.261,k==='bio'?.068:.136);
          if(k==='gun')this.noiseFX(2277,.42,.122,.074);
        }break;
      case 'end':this.tone(106,28,1.553,.45);this.noiseFX(1907,.669,.753);break;
    }
  }
}
