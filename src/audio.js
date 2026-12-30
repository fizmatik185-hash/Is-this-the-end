// One small mono Ogg sheet, with quiet gaps. The short synthesised attacks
// remain available during loading or when a decoder is missing.
const cue={
  breech:[.08,.31],bolt:[1.58,.291],tank:[3.58,1.871],flyover:[6.948,2.421],
  clicks:[10.661,.481],insect:[10.666,1.574],howl:[13.822,1.868],
  jaws:[17.538,.312],molt:[17.535,1.619],incoming:[20.373,.933],boom:[21.392,1.964]
};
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
    this.bus.gain.setTargetAtTime(mute||document.hidden?0:.63,now,.019);
    if(this.live&&!mute&&!this.loadingFX&&!this.foley){
      this.loadingFX=true;
      fetch(window.LOCAL_ASSETS?.['audio/front.ogg']||'audio/front.ogg')
        .then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(buffer=>{this.foley=buffer})
        .catch(()=>{this.loadingFX=false});
    }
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
  sample(key,gain,speed=1,pan=0,to=pan){
    if(!this.foley)return false;
    const c=this.ctx,[from,span]=cue[key],d=span/speed,t=c.currentTime;
    const src=c.createBufferSource(),amp=c.createGain();
    src.buffer=this.foley;src.playbackRate.value=speed;
    amp.gain.setValueAtTime(gain,t);
    amp.gain.setValueAtTime(gain,t+d*.718);
    amp.gain.exponentialRampToValueAtTime(.0001,t+d);
    src.connect(amp);
    if((pan||to)&&c.createStereoPanner){
      const node=c.createStereoPanner();node.pan.setValueAtTime(pan,t);
      node.pan.linearRampToValueAtTime(to,t+d*.91);amp.connect(node);node.connect(this.bus);
    }else amp.connect(this.bus);
    src.start(t,from);src.stop(t+d);return true;
  }
  play(live){this.live=live;this.sync();if(!live)this.weather(0)}
  // A single filtered noise source crossfades between rain and glacial wind.
  // It uses the effects bus, including mute, app suspension and radio pauses.
  weather(lane){
    const c=this.ctx;
    if(!c||lane===this.biome)return;
    this.biome=lane;
    if(!lane&&!this.wind)return;
    if(!this.wind){
      const src=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();
      src.buffer=this.noise;src.loop=true;filter.type='bandpass';
      gain.gain.value=0;src.connect(filter);filter.connect(gain);gain.connect(this.bus);
      src.start();this.wind={filter,gain,src};
    }
    const {filter,gain,src}=this.wind,t=c.currentTime;
    gain.gain.setTargetAtTime(!lane?0:lane>0?.159:.052,t,lane?.35:.058);
    filter.frequency.setTargetAtTime(lane>0?462:3640,t,.37);
    filter.Q.setTargetAtTime(lane>0?2.91:.76,t,.27);
    src.playbackRate.setTargetAtTime(lane>0?.71:1.14,t,.37);
  }
  limit(id,sec){
    const t=this.ctx.currentTime;
    if(t-(this.last[id]??-10)<sec)return false;
    this.last[id]=t;return true;
  }
  noiseFX(freq,amount,duration,delay=0,mode='lowpass'){
    const c=this.ctx,n=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),start=c.currentTime+delay;
    n.buffer=this.noise;n.loop=true;n.playbackRate.value=.85+Math.random()*.24;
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
  event(e,player){
    if(e.t==='hurt')this.vibrate(46);if(e.t==='evolve')this.vibrate([16,31,22]);
    if(!this.ctx||this.settings.mute)return;
    const k=e.kind;
    const pan=player&&e.x!=null?Math.max(-.72,Math.min(.72,(e.x-player.x)*.079)):0;
    switch(e.t){
      case 'hatch':
        // Two wet clicks precede the rising hiss at the actual mouth.
        this.sample('clicks',.66,.72,pan);this.noiseFX(1550,.32,.53,.036,'bandpass');
        this.tone(92,245,.33,.22,'triangle');this.tone(148,53,.36,.24,'triangle',.32);
        break;
      case 'tell':
        if(this.limit('tell',.23)){
          if(['breaker','kite','burrow'].includes(k))this.noiseFX(6250,.31,.54,.02,'bandpass');
          this.tone(266,68,.36,.17,'sawtooth');this.sample('jaws',.42,.86,pan);
        }
        break;
      case 'snip':
        this.sample('bolt',.6,e.done?.83:1.16,pan);
        this.noiseFX(3570,.44,.144,.01,'highpass');
        this.tone(e.done?1490:750,255,e.done?.339:.141,.137,'triangle',.015);
        if(e.done){this.vibrate(24);this.noiseFX(628,.38,.55,.1)}
        break;
      case 'silence':
        this.sample('molt',.56,.69,pan);this.tone(109,33,.73,.39,'triangle');break;
      case 'fire':{
        if(!this.limit('fire',.047))break;
        if((k==='rifle'||k==='triple')&&this.limit('reload',.116)){
          this.sample(Math.random()<.5?'bolt':'breech',.636,.92+Math.random()*.21);
        }
        if(k==='cannon')this.sample('tank',.538,1.28);
        if(k==='bile')this.sample('jaws',.548,.879);
        if(k==='laser'||k==='beam'||k==='arc'){
          this.tone(k==='beam'?465:1130,k==='arc'?69:145,k==='beam'?.134:.17,.136,k==='arc'?'sawtooth':'triangle');
          this.noiseFX(3940,.115,.133,0,'bandpass');
        }else if(k==='saw'||k==='harpoon'){
          this.noiseFX(1212,.48,.271);
          this.tone(k==='saw'?262:183,58,k==='saw'?.603:.294,.132,'sawtooth');
          this.noiseFX(3320,.173,.252,.11,'bandpass');
        }else if(k==='frost'||k==='watch'){
          this.tone(k==='frost'?1743:813,329,.182,.121,'triangle');
          this.noiseFX(k==='frost'?6220:2456,.177,.201,.013,'bandpass');
        }else if(k==='bile'||k==='mortar'){
          this.noiseFX(467,.994,.419);this.tone(222,37,.314,.314);
          this.tone(k==='bile'?648:157,105,.3,.107,'triangle',.034);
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
      case 'bite':if(this.limit('bite',.227))this.sample('jaws',.744,.81+Math.random()*.293);break;
      case 'blast':case 'tank':
        if(e.style==='spore'||e.style==='shock'||e.style==='blade'||!this.limit('blast',.186))break;
        if(e.t==='tank')this.sample('tank',.968,.884+Math.random()*.181,pan);
        if(e.style==='air'||e.style==='enemy')this.sample('boom',.631,1+Math.random()*.178,pan);
        this.tone(121,25,.66,.86);this.noiseFX(1664,1.33,.64);this.noiseFX(463,.98,.857,.107);break;
      case 'kill':
        if(this.limit('kill',.119)){this.noiseFX(1911,.389,.245);this.tone(198,31,.351,.124,'triangle')}
        break;
      case 'spawn':
        if((e.giant||this.limit('creature',6))&&this.live){
          if(!e.giant)this.sample(this.limit('swarm',16)?'insect':'clicks',.229,.873+Math.random()*.171,pan);
          this.tone(e.giant?87:149,47,.75,e.giant?.22:.054,'sawtooth');this.noiseFX(570,.3,.638);
        }break;
      case 'jump':this.noiseFX(861,.57,.37);this.tone(92,262,.234,.118);break;
      case 'land':this.noiseFX(934,.37,.197);this.tone(109,43,.176,.28);break;
      case 'warning':
        if(e.incoming&&this.sample('incoming',.241,.918/e.incoming,pan))break;
        this.tone(1580,282,.981,.13,'triangle');this.noiseFX(2688,.137,.828);break;
      case 'chief':
        this.vibrate([54,71,54]);this.sample('howl',.75,e.kind==='herald'?1.37:e.kind==='queen'?1.08:.817,pan);this.noiseFX(258,1.17,1.98);
        this.tone(84,27,1.94,.57,'triangle');this.tone(73,31,1.36,.16,'sawtooth',.16);
        break;
      case 'pulse':this.tone(927,211,.52,.152,'triangle');this.noiseFX(2555,.307,.38);break;
      case 'burst':this.tone(343,81,.246,.12,'sawtooth');break;
      case 'medal':this.tone(838,1507,.25,.11,'triangle');this.noiseFX(1710,.21,.28);break;
      case 'comms':
        if(this.limit('receive',2.2)){this.noiseFX(2850,.117,.31,0,'bandpass');this.tone(835,762,.11,.07,'square')}
        break;
      case 'radio':
        this.noiseFX(3820,.25,.52,0,'bandpass');
        this.tone(1245,1190,.097,.121,'square',.048);
        this.tone(1245,1180,.184,.106,'square',.19);
        this.noiseFX(2270,.317,.48,.347,'bandpass');break;
      case 'plane':
        if(this.limit('flyover',1.3)){
          const d=(e.dir||1)*.846;
          this.sample('flyover',1.64,.895,-d,d);
        }
        this.noiseFX(683,.342,.821);this.tone(194,81,1.6,.035,'sawtooth');
        this.tone(139,67,1.45,.068,'sawtooth',.66);
        this.noiseFX(942,.38,1.42,.675);break;
      case 'hurt':this.noiseFX(787,.98,.392);this.tone(197,41,.378,.33,'triangle');break;
      case 'clear':case 'evolve':
        if(e.t==='evolve')this.sample('molt',.942,1.183);
        this.tone(226,996,.475,.13,'triangle');this.noiseFX(2892,.246,.619);break;
      case 'pickup':
        if(this.limit('pickup',.084)){
          this.tone(k==='bio'?882:482,k==='aid'?1343:1642,k==='bio'?.117:.261,k==='bio'?.068:.136);
          if(k==='gun')this.noiseFX(2277,.42,.122,.074);
        }break;
      case 'end':this.tone(106,28,1.553,.45);this.noiseFX(1907,.669,.753);break;
    }
  }
}
