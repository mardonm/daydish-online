// Общий мир: соединение с сервером, чужие машины, ники, карта, звуки и голос.
// Подключается к игре через window.NET32. Без адреса сервера игра остаётся одиночной.
window.NET32=(()=>{
const {sin,cos,abs,min,max,hypot,atan2,PI,round,random}=Math;
const wrap=a=>atan2(sin(a),cos(a)),clamp=(v,a,b)=>max(a,min(b,v)),now=()=>performance.now();
const NAME_KEY='tashkent-nick',DEAF_KEY='tashkent-voice';
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const raw=String(window.TASHKENT_SERVER||'').trim().replace(/\/+$/,'').replace(/\/(play|online)$/,'');
const base=raw&&(/^(https?|wss?):\/\//i.test(raw)?raw.replace(/^ws/i,'http'):'https://'+raw);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const ICON={mic:'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11.5a7 7 0 0 0 14 0M12 18.5V22',horn:'M3 10v4h4l7 5V5L7 10ZM17.5 9a4.5 4.5 0 0 1 0 6M20 6.5a8 8 0 0 1 0 11',beam:'M13 5c5 0 8 3 8 7s-3 7-8 7c-1.5-4-1.5-10 0-14ZM9 7H3M8 12H2M9 17H3',left:'M11 5 4 12l7 7v-4h9V9h-9Z',right:'m13 5 7 7-7 7v-4H4V9h9Z',ear:'M4 10v4h3l5 4V6L7 10ZM16 9a4 4 0 0 1 0 6',deaf:'M4 10v4h3l5 4V6L7 10ZM16 9.5l5 5m0-5-5 5'};
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICON[k]+'"/></svg>';
const F={brake:1,left:2,right:4,beam:8,horn:16,pause:32,back:128};

const others=new Map(),api={others:0,quiet:false,stall:1300};
let ws=null,me=null,want=false,tries=0,retryAt=0,joinedAt=0,away=null,lastHeard=0,sid=Array.from({length:4},()=>random().toString(36).slice(2,10)).join('');
let car=null,lastDraw=0,lastTick=0,lastSent=0,sentKey='',protectUntil=0,jump=null,stage='menu',view=0;
let horn=false,beam=false,blink=0,blinkYaw=0,blinkMoved=0;

// ───────── Соединение
function connect(){
 if(!base||ws||!want)return;
 let s;try{s=new WebSocket(base.replace(/^http/i,'ws')+'/play')}catch{status('Неверный адрес сервера','bad');want=false;return}
 ws=s;s.binaryType='arraybuffer';status('Подключаюсь…','wait');
 const slow=setTimeout(()=>{if(s.readyState===0)s.close()},9000);
 s.onopen=()=>{s.send(JSON.stringify({t:'j',n:nick(),s:sid,c:me?.c}))};
 s.onmessage=e=>{if(ws===s){lastHeard=now();typeof e.data==='string'?text(e.data):packet(e.data)}};
 s.onclose=e=>{clearTimeout(slow);if(ws!==s)return;ws=null;clear();
  if(!want)return;
  if(e.code===4000){away={x:car?.x,y:car?.s};want=false;status('Вы вышли: 10 минут без движения. Поезжайте, чтобы вернуться','wait');return}
  if(e.code===4002){want=false;status('Игра открыта в другой вкладке','bad');return}
  tries++;const wait=e.code===4001?20000:min(30000,900*1.7**min(tries,8))*(.8+.4*random());
  retryAt=now()+wait;status(e.code===4001?'Мир заполнен, жду место':tries>2?'Нет связи с миром. Езда продолжается':'Связь прервалась, подключаюсь снова',tries>2?'bad':'wait')};
}
function leave(){want=false;away=null;const s=ws;ws=null;if(s)try{s.close(1000)}catch{}clear();me=null;stopTalk();voice.close()}
function clear(){for(const r of others.values())drop(r);others.clear();api.others=0;me&&(me.id=0);list()}
function text(t){
 if(t==='q')return;let m;try{m=JSON.parse(t)}catch{return}
 if(m.t==='w'){me={id:m.me.id,n:m.me.n,c:m.me.c};tries=0;joinedAt=now();protectUntil=now()+5000;sentKey='';
  for(const r of others.values())drop(r);others.clear();m.all.forEach(add);status('','ok');list()}
 else if(m.t==='+'){const had=others.has(m.p.id);add(m.p);if(!had&&!m.back)say(m.p.n,m.p.c,'в городе');list()}
 else if(m.t==='-'){const r=others.get(m.id);if(r){others.delete(m.id);drop(r);say(r.n,r.c,'уехал из города');api.others=others.size;list()}}
}
function add(p){
 if(p.id===me?.id)return;let r=others.get(p.id);
 if(!r)others.set(p.id,r={id:p.id,buf:[],off:null,jit:20,at:now(),muted:false,ghost:true,budget:3.2,apart:0,wheel:0,flags:0,rpm:0,talk:0});
 r.n=String(p.n).slice(0,32);r.c=/^#[0-9a-f]{6}$/i.test(p.c)?p.c:'#ffffff';r.rgb=parseInt(r.c.slice(1),16);api.others=others.size;return r}
function drop(r){r.label?.kill();r.label=null;r.snd?.kill();r.snd=null;voice.forget(r.id)}

function packet(b){
 const v=new DataView(b),r=others.get(v.getUint8(1));if(!r)return;
 const type=v.getUint8(0);
 if(type===2){r.talk=now()+330;if(!r.muted&&!voice.deaf)voice.play(r.id,new Uint8Array(b,2));return}
 if(type!==1||b.byteLength!==29)return;
 const t=v.getUint32(2,true),s={t,x:v.getFloat32(6,true),y:v.getFloat32(10,true),z:v.getFloat32(14,true),a:v.getInt16(18,true)/1e4,p:v.getInt16(20,true)/1e4,r:v.getInt16(22,true)/1e4,u:v.getInt16(24,true)/100,d:v.getInt8(26)/100};
 r.flags=v.getUint8(27);r.rpm=v.getUint8(28)*30;
 // Разница часов: берём самые быстрые пакеты, медленно отпуская оценку.
 const o=now()-t,last=r.buf.at(-1);
 if(r.off==null||abs(o-r.off)>4000){r.off=o;r.buf.length=0}
 else{r.jit+=(clamp(o-r.off,0,260)-r.jit)*.08;r.off=min(r.off+.15,o)}
 if(last&&r.buf.length){if(t<=last.t)return;
  if(hypot(s.x-last.x,s.y-last.y)>45){r.buf.length=0;r.fresh=now()+5000;r.ghost=true}
  else if(t-last.t>260)last.t=t-120}
 else r.fresh=r.fresh||now()+5000;
 r.buf.push(s);if(r.buf.length>24)r.buf.shift();
}
const pose={};
function sample(r,at){
 const b=r.buf;if(!b.length)return null;
 const t=at-r.off-(95+min(190,r.jit*1.5));
 let i=b.length-1;while(i>0&&b[i].t>t)i--;
 const p=b[i],q=b[i+1];let o=r.pose||(r.pose={});
 if(!q||t<=p.t){
  const f=q?0:clamp((t-p.t)/1000,0,.28)*(abs(p.u)>.3&&!(r.flags&F.pause)?1:0);
  o.x=p.x+sin(p.a)*p.u*f;o.y=p.y+cos(p.a)*p.u*f;o.z=p.z;o.a=p.a;o.p=p.p;o.r=p.r;o.u=p.u;o.d=p.d;
 }else{
  const k=(t-p.t)/(q.t-p.t),m=(a,c)=>a+(c-a)*k;
  o.x=m(p.x,q.x);o.y=m(p.y,q.y);o.z=m(p.z,q.z);o.a=p.a+wrap(q.a-p.a)*k;o.p=m(p.p,q.p);o.r=m(p.r,q.r);o.u=m(p.u,q.u);o.d=m(p.d,q.d);
 }
 return o}

const out=new DataView(new ArrayBuffer(29));
function send(st,paused){
 if(!ws||ws.readyState!==1||!me?.id||!st)return;
 const t=now(),u=st.u||0;
 let f=(st.brake>.05?F.brake:0)|(blink<0?F.left:blink>0?F.right:0)|(beam?F.beam:0)|(horn?F.horn:0)|(paused?F.pause:0)|(u<-.4?F.back:0);
 const moving=!paused&&(abs(u)>.04||abs(st.v||0)>.04),key=f+'|'+(moving?'':round(st.x*50)+','+round(st.s*50)+','+round(st.body*200)+','+round((st.delta||0)*20)+','+(st.rpm>1100?1:0));
 if(t-lastSent<(moving?97:key===sentKey?1e9:97))return;
 lastSent=t;sentKey=key;
 out.setUint8(0,1);out.setUint32(2,t>>>0,true);out.setFloat32(6,st.x,true);out.setFloat32(10,st.s,true);out.setFloat32(14,st.roadY||0,true);
 out.setInt16(18,wrap(st.body)*1e4,true);out.setInt16(20,clamp((st.roadPitch||0)+(st.bodyPitch||0)*.44,-1,1)*1e4,true);out.setInt16(22,clamp((st.roadRoll||0)+(st.bodyRoll||0)*.52,-1,1)*1e4,true);
 out.setInt16(24,clamp(paused?0:u,-90,90)*100,true);out.setInt8(26,clamp(st.delta||0,-1.2,1.2)*100);out.setUint8(27,f);out.setUint8(28,clamp((st.rpm||0)/30,0,255));
 ws.send(out.buffer)}

// ───────── Лёгкий толчок. Каждый игрок двигает только свою машину.
api.push=(c,dt)=>{
 if(api.quiet)return;
 lastTick=now();car=c;
 if(jump&&hypot(c.x-jump[0],c.s-jump[1])>30)protectUntil=now()+5000;jump=[c.x,c.s];
 if(away&&hypot(c.x-away.x,c.s-away.y)>1){away=null;want=true;retryAt=0}
 if(blink){const d=abs(wrap(c.body-blinkYaw));blinkMoved=max(blinkMoved,d);if(blinkMoved>.75&&abs(c.delta||0)<.05)setBlink(0)}
 if(!others.size||!me?.id)return;
 const t=now(),dx=sin(c.body),dy=cos(c.body);
 for(const r of others.values()){
  const o=r.now;if(!o)continue;
  if(abs(c.x-o.x)>6||abs(c.s-o.y)>6||abs((c.roadY||0)-o.z)>1.3){r.ghost=false;r.budget=3.2;continue}
  const u=sin(o.a),v=cos(o.a);let deep=0,nx=0,ny=0;
  for(const i of [-1.32,0,1.32]){
   let x=c.x+i*dx-o.x,y=c.s+i*dy-o.y,h=clamp(x*u+y*v,-1.27,1.27);x-=u*h;y-=v*h;
   const d=hypot(x,y);if(d<1.814&&d>1e-4&&1.814-d>deep){deep=1.814-d;nx=x/d;ny=y/d}}
  if(!deep){r.apart+=dt;if(r.apart>.35){r.ghost=false;r.budget=3.2}continue}
  r.apart=0;
  // Только появился, на паузе или машины уже внутри друг друга: проезжаем насквозь.
  if(t<protectUntil||t<(r.fresh||0)||r.flags&F.pause||deep>1.25)r.ghost=true;
  if(r.ghost)continue;
  const f=dx*nx+dy*ny,g=dy*nx-dx*ny,close=c.u*f+c.v*g-(o.u*(u*nx+v*ny));
  if(close<0&&r.budget>0){const k=min(-close*.52,r.budget,34*dt+.35);r.budget-=k;c.u+=k*f;c.v+=k*g;c.yawRate*=.93;if(-close>1.2&&t>(r.thud||0)){r.thud=t+700;audio.thud(min(1,-close/9))}}
  const m=min(deep*.5,2.4*dt);c.x+=nx*m;c.s+=ny*m;
 }};

// ───────── Рисование
let G=null;
api.attach=({T,world,batch,vehicle,mat})=>{
 const look=new T.ShaderMaterial({side:T.DoubleSide,uniforms:mat.uniforms,fragmentShader:mat.fragmentShader,
  vertexShader:mat.vertexShader.replace('uniform vec2 wheel30;','attribute vec2 wheel31;').replace(/wheel30/g,'wheel31').replace('float row=C.w>10.5?','float row=C.w>9.5?')});
 const cars=batch(vehicle(0),40,look),spin=new T.InstancedBufferAttribute(new Float32Array(80),2);cars.mesh.geometry.setAttribute('wheel31',spin);
 // Блики фар и поворотники
 const N=260,quad=new T.InstancedBufferGeometry();
 quad.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));quad.setIndex([0,1,2,0,2,3]);
 const at=new T.InstancedBufferAttribute(new Float32Array(N*4),4),tint=new T.InstancedBufferAttribute(new Float32Array(N*3),3);
 quad.setAttribute('at',at);quad.setAttribute('tint',tint);quad.instanceCount=0;
 const glow=new T.Mesh(quad,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:'attribute vec4 at;attribute vec3 tint;varying vec2 q;varying vec3 c;void main(){q=position.xy;c=tint;vec4 p=viewMatrix*vec4(at.xyz,1.);p.xyz+=normalize(-p.xyz)*.12;p.xy+=position.xy*at.w;gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying vec2 q;varying vec3 c;void main(){float d=length(q);if(d>1.)discard;float g=pow(1.-d,2.4)+.9*smoothstep(.2,.0,d);gl_FragColor=vec4(c*g,g);}'}));
 glow.frustumCulled=false;glow.renderOrder=40;world.add(glow);
 G={T,world,cars,spin,glow,at,tint,n:0};
};
function flare(x,z,y,size,r,g,b){if(G.n>=G.at.count)return;G.at.setXYZW(G.n,x,z,-y,size);G.tint.setXYZ(G.n++,r,g,b)}
function lamps(o,f,wc,t,mine){
 const sa=sin(o.a),ca=cos(o.a),put=(lx,ly,fw,s,r,g,b)=>flare(o.x+lx*ca+fw*sa,o.z+ly+fw*(o.p||0),o.y+fw*ca-lx*sa,s,r,g,b);
 const ex=wc.position.x-o.x,ey=-wc.position.z-o.y,d=hypot(ex,ey)||1,face=(ex*sa+ey*ca)/d;
 if(face>.05&&!mine){const k=face*face*(f&F.beam?1:.16),s=(f&F.beam?.8:.3)*(1+min(d,90)*.022);for(const x of [-.55,.55])put(x,.62,2.45,s,1.5*k,1.4*k,1.15*k)}
 if(f&(F.left|F.right)&&t%760<410){const x=f&F.left?-.8:.8;for(const w of [2.3,-2.4])if((w>0)===(face>0)||abs(face)<.45)put(x,.64,w,.42,1.7,.62,.04)}
}
// Ник: табличка в самом мире, поэтому дома её закрывают.
function makeLabel(r){
 const {T,world}=G,c=document.createElement('canvas');c.width=512;c.height=96;const tex=new T.CanvasTexture(c);tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.anisotropy=4;
 const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:tex},size:{value:new T.Vector2(1,1)},fade:{value:1}},
  vertexShader:'uniform vec2 size;varying vec2 u;void main(){u=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*size;gl_Position=projectionMatrix*p;}',
  fragmentShader:'uniform sampler2D map;uniform float fade;varying vec2 u;void main(){vec4 t=texture2D(map,u);if(t.a*fade<.01)discard;gl_FragColor=vec4(t.rgb*t.rgb*2.1,t.a*fade);}'}));
 m.frustumCulled=false;m.renderOrder=50;world.add(m);
 const L={m,tex,key:'',kill(){world.remove(m);m.geometry.dispose();m.material.dispose();tex.dispose()},
  text(key,s,talk,pause){if(key===L.key)return;L.key=key;const q=c.getContext('2d');q.clearRect(0,0,512,96);
   let size=54;q.font='600 '+size+'px system-ui';const extra=talk?54:0;while(size>26&&q.measureText(s).width+extra>488)q.font='600 '+(size-=2)+'px system-ui';
   const w=q.measureText(s).width,x=256+extra/2;q.textAlign='center';q.textBaseline='middle';q.lineJoin='round';q.lineWidth=14;q.strokeStyle='rgba(6,9,14,.82)';q.strokeText(s,x,50);q.globalAlpha=pause?.6:1;q.fillStyle='#fff';q.fillText(s,x,50);q.globalAlpha=1;
   if(talk){const a=x-w/2-46;q.lineWidth=7;q.lineCap='round';for(const [k,h]of [[0,9],[13,19],[26,12]]){q.strokeStyle='rgba(6,9,14,.82)';q.lineWidth=13;q.beginPath();q.moveTo(a+k,50-h);q.lineTo(a+k,50+h);q.stroke()}for(const [k,h]of [[0,9],[13,19],[26,12]]){q.strokeStyle='#fff';q.lineWidth=7;q.beginPath();q.moveTo(a+k,50-h);q.lineTo(a+k,50+h);q.stroke()}}
   tex.needsUpdate=true}};
 return L}

api.draw=(st,wc,mode,exporting)=>{
 if(!G)return;
 const t=now();G.n=0;
 if(!window.isReady)return;
 if(exporting||api.quiet){G.cars.begin();G.cars.finish();G.glow.visible=false;for(const r of others.values())if(r.label)r.label.m.visible=false;return}
 if(st.titleShot){if(stage!=='menu'){stage='menu';leave();setBlink(0)}G.cars.begin();G.cars.finish();G.glow.visible=false;return}
 if(stage!=='drive'){stage='drive';jump=null;if(base){want=true;tries=0;retryAt=0;ask.value=nick();store.set(NAME_KEY,ask.value);status('Подключаюсь…','wait')}}
 const dt=clamp((t-lastDraw)/1000,0,.1);lastDraw=t;car=st;view=mode;
 if(want&&!ws&&t>=retryAt)connect();
 G.cars.begin();
 const fov=2*Math.tan(wc.fov*PI/360);
 for(const r of others.values()){
  const o=sample(r,t);r.now=o;if(!o){if(r.label)r.label.m.visible=false;continue}
  const d=hypot(o.x-wc.position.x,o.y+wc.position.z);r.dist=hypot(o.x-st.x,o.y-st.s);
  r.wheel=(r.wheel-(r.flags&F.pause?0:o.u)*dt/.332)%(2*PI);
  if(d<320){const i=G.cars.mesh.count;G.cars.add(o.x,o.y,o.z+.028,o.a,r.rgb,r.flags&F.brake?4.4:1.27,1,o.p,o.r);if(G.cars.mesh.count>i)G.spin.setXY(i,r.wheel,o.d||0);lamps(o,r.flags,wc,t)}
  const seen=d<150&&d>1.2;
  if(seen){const L=r.label||(r.label=makeLabel(r)),talk=r.talk>t;L.text(r.n+talk+(r.flags&F.pause),r.n,talk,r.flags&F.pause);
   const h=max(.34,d*fov*.043);L.m.position.set(o.x,o.z+1.72+h*.55,-o.y);L.m.material.uniforms.size.value.set(h*512/96,h);L.m.material.uniforms.fade.value=clamp((150-d)/40,0,1);L.m.visible=true}
  else if(r.label)r.label.m.visible=false;
 }
 if(mode===1||mode===2)lamps({x:st.x,y:st.s,z:st.roadY||0,a:st.body,p:st.roadPitch||0},blink<0?F.left:blink>0?F.right:0,wc,t,true);
 G.cars.finish();G.spin.needsUpdate=true;G.glow.visible=G.n>0;G.glow.geometry.instanceCount=G.n;G.at.needsUpdate=G.tint.needsUpdate=true;
 send(st,false);audio.update(st,t);
};
api.paint=(st,mode)=>me?.id&&(mode===1||mode===2)&&!api.quiet?parseInt(me.c.slice(1),16):0x536883;

// ───────── Точки на карте
api.map=(q,px,py,heading,wide,W,H,st,S)=>{
 if(api.quiet)return;
 const dots=[];for(const r of others.values()){const o=r.now||r.buf.at(-1);if(o)dots.push([r,o])}
 const taken=[],R=wide?12:9,spots=[];
 for(const [r,o]of dots){
  if(!wide){const X=(o.x-st.x)*S,Y=(st.s-o.y)*S,a=X*cos(heading)+Y*sin(heading),b=Y*cos(heading)-X*sin(heading);if(abs(a)>W/2-9||b<-H*.64+9||b>H*.36-9)continue}
  spots.push([r,px(o.x),py(o.y)])}
 for(const pass of [0,1])for(const [r,x,y]of spots){
  q.save();q.translate(x,y);q.rotate(heading);
  if(pass){q.beginPath();q.arc(0,0,R,0,7);q.fillStyle=r.c;q.fill();q.lineWidth=wide?4:3;q.strokeStyle='#08111b';q.stroke()}
  else{
   const f=wide?25:19,n=wide||r.n.length<13?r.n:r.n.slice(0,11)+'…';q.font='700 '+f+'px system-ui';q.textAlign='center';
   const w=q.measureText(n).width/2+8;let dy=-(R+f*.62);while(taken.some(([a,b,l])=>abs(a-x)<l+w&&abs(b-(y+dy))<f+5)&&dy>-170)dy-=f+5;taken.push([x,y+dy,w]);
   q.fillStyle='#0a131ee0';q.beginPath();q.roundRect?q.roundRect(-w,dy-f*.62,w*2,f*1.2,7):q.rect(-w,dy-f*.62,w*2,f*1.2);q.fill();q.fillStyle=r.c;q.fillText(n,0,dy+f*.33)}
  q.restore()}
};

// ───────── Звуки машин
const audio=(()=>{
 let ac=null,master=null,mine=null,noise=null;
 const silent=()=>document.getElementById('motor')?.getAttribute('aria-pressed')==='false';
 function wake(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C({latencyHint:'interactive'});master=ac.createGain();const lim=ac.createDynamicsCompressor();master.connect(lim);lim.connect(ac.destination);
   noise=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1}
  if(ac.state==='suspended')ac.resume().catch(()=>{});return ac}
 const node=(type,set)=>{const n=ac['create'+type]();for(const k in set)if(n[k] instanceof AudioParam)n[k].value=set[k];else n[k]=set[k];return n};
 function hornNode(to){const g=node('Gain',{gain:0}),f=node('BiquadFilter',{type:'lowpass',frequency:2300,Q:.8}),o=[405,508].map(h=>node('Oscillator',{type:'sawtooth',frequency:h}));for(const x of o){x.connect(f);x.start()}f.connect(g);g.connect(to);return {g,stop(){o.forEach(x=>x.stop());g.disconnect()}}}
 function build(){
  const pan=ac.createStereoPanner?node('StereoPanner',{}):node('Gain',{}),far=node('BiquadFilter',{type:'lowpass',frequency:2500}),eng=node('Gain',{gain:0});
  far.connect(pan);pan.connect(master);
  const tone=node('BiquadFilter',{type:'lowpass',frequency:420,Q:1.1}),a=node('Oscillator',{type:'sawtooth',frequency:45}),b=node('Oscillator',{type:'triangle',frequency:22});
  a.connect(tone);b.connect(tone);tone.connect(eng);eng.connect(far);a.start();b.start();const h=hornNode(far);
  return {pan,far,eng,tone,a,b,h,kill(){a.stop();b.stop();h.stop();pan.disconnect()}}}
 return {wake,silent,
  update(st,t){
   if(!ac||ac.state!=='running')return;const T0=ac.currentTime,off=silent()||document.hidden,inside=view===0||view===3;
   master.gain.setTargetAtTime(off?0:.75,T0,.05);
   if(horn&&!mine)mine=hornNode(master);if(mine)mine.g.gain.setTargetAtTime(horn?(inside?.13:.2):0,T0,.012);
   const near=[...others.values()].filter(r=>r.now&&!(r.flags&F.pause)&&r.dist<(r.flags&F.horn?170:75)).sort((a,b)=>a.dist-b.dist).slice(0,5);
   for(const r of others.values()){
    if(!near.includes(r)){if(r.snd){r.snd.kill();r.snd=null}continue}
    const s=r.snd||(r.snd=build()),o=r.now,d=r.dist,rel=atan2(o.x-st.x,o.y-st.s)-st.body,hz=max(750,r.rpm)/60*3;
    s.pan.pan?.setTargetAtTime(clamp(sin(rel)*min(1,d/6),-.85,.85),T0,.06);
    s.a.frequency.setTargetAtTime(hz,T0,.05);s.b.frequency.setTargetAtTime(hz/2,T0,.05);s.tone.frequency.setTargetAtTime(230+hz*3.2,T0,.06);
    const e=(1/(1+(d/7)**1.7))*clamp((75-d)/20,0,1),h=r.flags&F.horn?.62/(1+(d/22)**1.4):0;
    s.far.frequency.setTargetAtTime((inside?1100:3600)/(1+d/70),T0,.08);
    s.eng.gain.setTargetAtTime(e*.42,T0,.06);s.h.g.gain.setTargetAtTime(h,T0,.012)}
  },
  thud(k){if(!ac||silent())return;const s=node('BufferSource',{buffer:noise}),f=node('BiquadFilter',{type:'lowpass',frequency:240}),g=node('Gain',{gain:0}),t=ac.currentTime;g.gain.setValueAtTime(.55*k+.15,t);g.gain.exponentialRampToValueAtTime(.001,t+.28);s.connect(f);f.connect(g);g.connect(master);s.start();s.stop(t+.35)},
  quiet(){if(ac)master.gain.setTargetAtTime(0,ac.currentTime,.05)},
  stats:()=>({state:ac?.state,near:[...others.values()].filter(r=>r.snd).length,horn:[...others.values()].map(r=>r.snd?.h.g.gain.value||0)})};
})();

// ───────── Голос рядом: 16 кГц, μ-law, пересылает сервер. Напрямую игроки не соединяются.
const voice=(()=>{
 const code=`
const enc=s=>{s=Math.max(-1,Math.min(1,s))*32124|0;const g=s<0?128:0;if(g)s=-s;s+=132;let e=7;for(let m=16384;e>0&&!(s&m);m>>=1)e--;return ~(g|e<<4|s>>e+3&15)&255};
const dec=new Float32Array(256);for(let i=0;i<256;i++){const u=~i&255,e=u>>4&7,v=((u&15)<<3)+132<<e;dec[i]=(u&128?132-v:v-132)/32124}
registerProcessor('cap32',class extends AudioWorkletProcessor{constructor(){super();this.b=new Uint8Array(960);this.n=0;this.p=0;this.s=0;this.c=0;this.e=0}
process(i){const x=i[0][0];if(!x)return true;const st=16000/sampleRate;for(let k=0;k<x.length;k++){this.s+=x[k];this.c++;this.p+=st;if(this.p>=1){this.p-=1;const v=this.s/this.c;this.s=this.c=0;this.e+=v*v;this.b[this.n++]=enc(v);if(this.n===960){this.port.postMessage([this.b.slice(),Math.sqrt(this.e/960)]);this.n=0;this.e=0}}}return true}});
registerProcessor('play32',class extends AudioWorkletProcessor{constructor(){super();this.r=new Float32Array(16000);this.w=0;this.p=0;this.on=false;this.port.onmessage=e=>{if(this.w-this.p>9600)this.p=this.w-2400;for(const c of e.data)this.r[this.w++%16000]=dec[c]}}
process(i,o){const a=o[0][0],st=16000/sampleRate;if(!this.on&&this.w-this.p>=1900)this.on=true;for(let k=0;k<a.length;k++){if(!this.on){a[k]=0;continue}const f=Math.floor(this.p);if(f+1>=this.w){this.on=false;this.p=this.w;a[k]=0;continue}const t=this.p-f,u=this.r[f%16000],v=this.r[(f+1)%16000];a[k]=u+(v-u)*t;this.p+=st}return true}});`;
 let ready=null,mic=null,seq=0,hang=0,opening=null;const ears=new Map();
 const V={deaf:store.get(DEAF_KEY)==='off',held:false,open:false,level:0,sent:0,got:0,
  load(){const ac=audio.wake();if(!ac)return Promise.reject(Error('нет звука'));return ready||(ready=ac.audioWorklet?ac.audioWorklet.addModule(URL.createObjectURL(new Blob([code],{type:'text/javascript'}))).then(()=>ac):Promise.reject(Error('браузер не поддерживает голос')))},
  get live(){return !!mic&&(V.held||V.open)},
  async start(){
   if(mic)return true;if(opening)return opening;
   if(!navigator.mediaDevices?.getUserMedia){flash('Микрофон доступен только на сайте https');return false}
   return opening=(async()=>{try{
    const ac=await V.load(),stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    const src=ac.createMediaStreamSource(stream),f=ac.createBiquadFilter(),n=new AudioWorkletNode(ac,'cap32',{numberOfOutputs:0});f.type='lowpass';f.frequency.value=7000;src.connect(f);f.connect(n);
    n.port.onmessage=e=>{const [b,rms]=e.data;V.level=rms;if(!V.live)return;if(rms>.011)hang=9;else if(!V.held&&hang--<=0)return;
     if(ws?.readyState===1&&me?.id&&api.others){const p=new Uint8Array(962);p[0]=2;p.set(b,2);ws.send(p);V.sent++}};
    mic={stream,src,n};return true
   }catch(e){flash(e?.name==='NotAllowedError'?'Нет доступа к микрофону. Разрешите его в настройках браузера':'Микрофон не найден');return false}finally{opening=null}})()},
  close(){V.held=V.open=false;if(mic){mic.stream.getTracks().forEach(t=>t.stop());mic.src.disconnect();mic=null}for(const id of [...ears.keys()])V.forget(id);buttons()},
  play(id,b){V.got++;let e=ears.get(id);
   if(!e){ears.set(id,e={wait:true});V.load().then(ac=>{if(ears.get(id)!==e)return;e.n=new AudioWorkletNode(ac,'play32',{numberOfInputs:0,outputChannelCount:[1]});e.g=ac.createGain();e.p=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();e.n.connect(e.g);e.g.connect(e.p);e.p.connect(ac.destination);e.ac=ac}).catch(()=>{})}
   if(!e.n)return;const r=others.get(id);
   if(r?.now&&car){const d=r.dist??0,rel=atan2(r.now.x-car.x,r.now.y-car.s)-car.body;e.g.gain.setTargetAtTime(document.hidden?0:1.5*clamp((60-d)/46,0,1)**1.4,e.ac.currentTime,.05);e.p.pan?.setTargetAtTime(clamp(sin(rel)*min(1,d/8),-.7,.7),e.ac.currentTime,.05)}
   e.n.port.postMessage(b.slice())},
  forget(id){const e=ears.get(id);if(e){ears.delete(id);e.n?.disconnect();e.p?.disconnect()}}};
 return V})();
async function hold(on){if(!on){voice.held=false;buttons();return}if(stage!=='drive'||!me?.id)return;voice.held=true;buttons();if(!await voice.start())voice.held=false;buttons()}
async function toggleMic(){if(voice.open){voice.open=false;return buttons()}if(!me?.id)return flash('Сначала подключитесь к общему миру');if(await voice.start())voice.open=true;buttons()}
function stopTalk(){voice.held=voice.open=false}

// ───────── Интерфейс
const css=document.createElement('style');css.textContent=`
#nick32{pointer-events:auto;position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:12px;height:42px;padding:0 6px 0 16px;border-radius:12px;background:#131b26e0;border:1px solid #ffffff3d;color:#b7c4d2;font:500 12px system-ui;letter-spacing:0;text-transform:none;white-space:nowrap;z-index:9;box-sizing:border-box}
#nick32 input{width:168px;height:30px;border:0;outline:0;border-radius:8px;background:#ffffff14;color:#fff;font:600 14px system-ui;padding:0 10px;user-select:text;-webkit-user-select:text}
#nick32 input:focus{box-shadow:0 0 0 2px #76d8ef}
#nick32 em{font-style:normal;padding-right:10px;color:#9fe8bf}#nick32 em.off{color:#ffbf9a}
#net32{position:absolute;left:var(--gutter,22px);top:clamp(58px,10.5vh,92px);z-index:4;width:min(236px,46vw);font:500 13px/1.3 system-ui;letter-spacing:0;text-align:left;color:#fff;pointer-events:none;text-shadow:none}
#net32 button{pointer-events:auto}
#net32 .bar32{display:flex;gap:6px}
#net32 .bar32 button{height:32px;min-height:0;padding:0 11px;border-radius:16px;border:1px solid #ffffff30;background:#161f2ad9;font:600 12px system-ui;letter-spacing:0;color:#fff;gap:7px;display:flex;align-items:center}
#net32 .bar32 .mic32{width:auto;padding:0 10px}#net32 svg{width:16px;height:16px;position:static}
#net32 .mic32.on32{background:#d8433d;border-color:#ff9a8f}
#net32 .dot32{width:8px;height:8px;border-radius:50%;background:#58e08d;flex:none}#net32 .dot32.wait{background:#ffc35c}#net32 .dot32.bad{background:#ff6f61}
#net32 .note32{margin-top:6px;padding:7px 11px;border-radius:11px;background:#161f2ad9;color:#ffe0b8;font-size:12px}
#net32 ul{list-style:none;margin:6px 0 0;padding:5px;border-radius:13px;background:#131b25eb;border:1px solid #ffffff24;max-height:38vh;overflow:auto;pointer-events:auto}
#net32 li{display:flex;align-items:center;gap:8px;height:29px;padding:0 6px}#net32 li i{width:10px;height:10px;border-radius:50%;flex:none}
#net32 li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#net32 li small{color:#a9b8c7;font-size:11px;font-variant-numeric:tabular-nums}
#net32 li button{all:unset;pointer-events:auto;cursor:pointer;width:24px;height:24px;display:grid;place-items:center;color:#c6d3df;border-radius:7px}#net32 li button:hover{background:#ffffff1c}#net32 li button.off32{color:#ff8b7e}
#net32 .feed32 div{display:flex;align-items:center;gap:7px;margin-top:5px;width:fit-content;max-width:100%;padding:5px 10px;border-radius:11px;background:#131b25c9;font-size:12px;transition:opacity .5s;overflow:hidden;white-space:nowrap}
#net32 .feed32 b{font-weight:650;overflow:hidden;text-overflow:ellipsis}#net32 .feed32 span{color:#c3cfdb}
#hud:has(.wide) #net32{display:none}
#pad32{display:none;position:absolute;z-index:4;right:var(--gutter,14px);top:clamp(54px,15vh,90px);gap:7px;pointer-events:none}
#pad32 button{pointer-events:auto;touch-action:none;width:42px;height:42px;padding:0;border-radius:50%;background:#161f2ab8;border:1px solid #ffffff38;color:#fff}#pad32 svg{width:19px;height:19px}
#pad32 button.on32{background:#e3862b}#pad32 button[data-k=mic].on32{background:#d8433d}
.handheld #pad32{display:flex}.handheld #net32 .mic32{display:none}
@media(max-height:510px),(max-width:690px){#net32{left:12px;top:50px;font-size:12px;width:190px}#nick32{height:36px}#nick32 input{height:26px;width:128px}#net32 ul{max-height:30vh}}
`;document.head.append(css);

const box=el('label');box.id='nick32';const ask=document.createElement('input');ask.maxLength=16;ask.autocomplete='off';ask.spellcheck=false;ask.placeholder='Любое имя';ask.setAttribute('aria-label','Ник');
const count=el('em','off','');box.append('Ник',ask,count);ask.value=store.get(NAME_KEY)||'';
const guest='Гость '+(100+random()*900|0),nick=()=>ask.value.trim().slice(0,16)||guest;
for(const k of ['keydown','keyup','keypress'])ask.addEventListener(k,e=>{e.stopPropagation();if(k==='keydown'&&(e.key==='Enter'||e.key==='Escape'))ask.blur()});
for(const k of ['pointerdown','click','touchend'])box.addEventListener(k,e=>e.stopPropagation());
ask.onchange=()=>store.set(NAME_KEY,ask.value.trim());

const panel=el('div');panel.id='net32';
const bar=el('div','bar32'),chip=el('button'),dot=el('i','dot32 wait'),chipText=el('span','','Общий мир'),mic=el('button','mic32'),note=el('div','note32'),people=el('ul'),feed=el('div','feed32');
chip.type=mic.type='button';chip.title='Кто в городе';chip.append(dot,chipText);mic.innerHTML=svg('mic')+'<span>T</span>';mic.title='Голос: удерживайте T или нажмите, чтобы оставить микрофон включённым';
bar.append(chip,mic);panel.append(bar,note,people,feed);people.hidden=true;note.hidden=true;
chip.onclick=()=>{people.hidden=!people.hidden;list();chip.blur()};mic.onclick=()=>{toggleMic();mic.blur()};
const pad=el('div');pad.id='pad32';const keysPad={};
for(const [k,title]of [['mic','Говорить'],['horn','Сигнал'],['beam','Дальний свет'],['left','Левый поворотник'],['right','Правый поворотник']]){const b=el('button');b.type='button';b.dataset.k=k;b.innerHTML=svg(k);b.setAttribute('aria-label',title);keysPad[k]=b;pad.append(b);
 const set=on=>{audio.wake();if(k==='horn')horn=on;else if(k==='beam')beam=on;else if(on&&k==='mic')toggleMic();else if(on)setBlink(k==='left'?-1:1);buttons()};
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);set(true)};b.onpointerup=b.onpointercancel=()=>set(false)}
function buttons(){const on=voice.live;mic.classList.toggle('on32',on);mic.querySelector('span').textContent=voice.open?'Вкл.':'T';keysPad.mic.classList.toggle('on32',on);keysPad.horn.classList.toggle('on32',horn);keysPad.beam.classList.toggle('on32',beam);keysPad.left.classList.toggle('on32',blink<0);keysPad.right.classList.toggle('on32',blink>0)}
function setBlink(v){blink=blink===v?0:v;blinkYaw=car?.body||0;blinkMoved=0;buttons()}
function status(s,kind){dot.className='dot32 '+(kind==='ok'?'':kind);note.textContent=s;note.hidden=!s||kind==='ok';list()}
let flashAt=0;function flash(s){const old=note.textContent,hid=note.hidden;note.textContent=s;note.hidden=false;const k=++flashAt;setTimeout(()=>{if(k===flashAt&&note.textContent===s){note.textContent=old;note.hidden=hid}},4200)}
function say(n,c,what){const d=el('div'),i=el('i','dot32'),b=el('b','',n);i.style.background=c;d.append(i,b,el('span','',what));feed.append(d);while(feed.children.length>3)feed.firstChild.remove();setTimeout(()=>d.style.opacity=0,4300);setTimeout(()=>d.remove(),4900)}
function list(){
 chipText.textContent=me?.id?'В городе: '+(others.size+1):'Общий мир';
 if(people.hidden)return;
 const row=(r,self)=>{const li=el('li'),i=el('i');i.style.background=r.c;li.append(i,el('span','',r.n+(self?' (вы)':'')));
  if(!self){const s=el('small','',r.flags&F.pause?'пауза':r.dist==null?'':r.dist<1000?round(r.dist/10)*10+' м':(r.dist/1000).toFixed(1)+' км'),b=el('button',r.muted?'off32':'');b.type='button';b.innerHTML=svg(r.muted?'deaf':'ear');b.title=r.muted?'Слышать голос':'Заглушить голос';b.setAttribute('aria-label',b.title+' · '+r.n);b.onclick=()=>{r.muted=!r.muted;if(r.muted)voice.forget(r.id);list()};li.append(s,b)}return li};
 people.replaceChildren(...(me?.id?[row(me,true)]:[]),...[...others.values()].sort((a,b)=>(a.dist??1e9)-(b.dist??1e9)).map(r=>row(r)));
 if(!people.children.length)people.append(el('li','','Нет соединения'));
 if(me?.id){const li=el('li'),b=el('button',voice.deaf?'off32':'');b.type='button';b.innerHTML=svg(voice.deaf?'deaf':'ear');b.setAttribute('aria-label','Голоса игроков');b.onclick=()=>{voice.deaf=!voice.deaf;store.set(DEAF_KEY,voice.deaf?'off':'on');list()};const s=el('span','',voice.deaf?'Голоса выключены':'Голоса включены');s.style.color='#a9b8c7';li.append(s,b);people.append(li)}
}
async function peek(){
 if(!base){count.textContent='одиночная игра';return}
 try{const r=await fetch(base+'/online',{signal:AbortSignal.timeout?.(8000)}),n=(await r.json()).online;count.className='';count.textContent=n?'сейчас в городе: '+n:'город пока пуст'}
 catch{count.className='off';count.textContent='сервер недоступен'}}

function mount(){
 const intro=document.getElementById('intro'),hud=document.getElementById('hud');if(!intro||!hud)return;
 intro.append(box);if(base)hud.append(panel);if(base)hud.append(pad);
 const place=()=>{const s=document.getElementById('spawnTashkent');if(!s||!intro.offsetParent&&intro.hidden)return;const a=s.getBoundingClientRect(),i=intro.getBoundingClientRect();if(a.height)box.style.bottom=round(i.bottom-a.top+10)+'px'};
 addEventListener('resize',place);setInterval(()=>{if(stage==='menu')place()},700);place();
 peek();setInterval(()=>{if(stage==='menu'&&!document.hidden)peek()},60000);
}
document.readyState==='loading'?addEventListener('DOMContentLoaded',mount):mount();

const typing=e=>e.target.closest?.('input:not([type=range]),textarea,select,dialog');
addEventListener('keydown',e=>{
 audio.wake();
 if(!base||stage!=='drive'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||typing(e)||document.getElementById('hud').hidden&&!document.getElementById('pause').hidden)return;
 if(e.code==='KeyX')horn=true;else if(e.code==='KeyQ')beam=true;else if(e.code==='KeyT')hold(true);else if(e.code==='Comma')setBlink(-1);else if(e.code==='Period')setBlink(1);else return;
 e.preventDefault();buttons()});
addEventListener('keyup',e=>{if(e.code==='KeyX')horn=false;else if(e.code==='KeyQ')beam=false;else if(e.code==='KeyT')hold(false);else return;buttons()});
addEventListener('blur',()=>{horn=beam=false;voice.held=false;buttons()});
addEventListener('pointerdown',()=>audio.wake(),{passive:true});
// Раз в полсекунды: пауза, список, проверка связи.
setInterval(()=>{
 if(stage!=='drive'||!base)return;const t=now();
 if(t-lastDraw>api.stall){horn=beam=false;audio.quiet();send(car,true)}
 if(want&&!ws&&t>=retryAt)connect();
 if(!people.hidden)list();
},500);
setInterval(()=>{if(ws?.readyState===1){if(now()-lastHeard>75000&&!document.hidden){ws.close();return}try{ws.send('p')}catch{}}},20000);
addEventListener('pagehide',()=>{if(ws)try{ws.close(1000)}catch{}});
addEventListener('online',()=>{retryAt=0});
api.debug=()=>({stage,want,me,ws:ws?.readyState,others:[...others.values()].map(r=>({id:r.id,n:r.n,c:r.c,now:r.now&&{...r.now},flags:r.flags,dist:r.dist,ghost:r.ghost,jit:r.jit,buf:r.buf.length,talk:r.talk>now()})),voice:{sent:voice.sent,got:voice.got,live:voice.live,level:voice.level},audio:audio.stats(),note:note.hidden?'':note.textContent});
return api})();
