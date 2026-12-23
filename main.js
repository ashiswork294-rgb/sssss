import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { gsap } from 'gsap';
import './style.css';

const canvas = document.querySelector('#scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x090908);
scene.fog = new THREE.FogExp2(0x090908, 0.035);
const camera = new THREE.PerspectiveCamera(43, innerWidth/innerHeight, 0.1, 100);
camera.position.set(0, 4.8, 10.8);
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:false});
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.dampingFactor=.055;
controls.minDistance=5.2; controls.maxDistance=15;
controls.maxPolarAngle=Math.PI*.49; controls.target.set(0,1.35,0);

const mat=(color,roughness=.8,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const wood=mat(0x39251a), wood2=mat(0x513724), dark=mat(0x171615), metal=mat(0x55504a,.32,.78), brass=mat(0x987341,.32,.7), paperMat=mat(0xe5d4ad,.96), leather=mat(0x29211b), green=mat(0x26342b);
const room=new THREE.Group(); scene.add(room);
function box(parent,x,y,z,sx,sy,sz,material,cast=true){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),material);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;parent.add(m);return m;}
function cylinder(parent,x,y,z,r1,r2,h,material,rot=0){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,24),material);m.position.set(x,y,z);m.rotation.z=rot;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function pointLight(x,y,z,color,intensity,distance,angle){const l=new THREE.SpotLight(color,intensity,distance,angle,.5,1.4);l.position.set(x,y,z);l.castShadow=true;l.shadow.mapSize.set(1024,1024);scene.add(l);return l;}

// Room shell and floor
box(room,0,-.25,0,15,.5,15,mat(0x211b16));
box(room,0,4.4,-7.2,15,9,.35,mat(0x191817),false);
box(room,-7.2,4.4,0,.35,9,15,mat(0x171615),false);
box(room,7.2,4.4,0,.35,9,15,mat(0x171615),false);
for(let i=0;i<18;i++){box(room,-6.7+i*.78,4.4,-7.0,.035,8.8,.05,mat(0x29221c),false);}
for(let i=0;i<13;i++){box(room,-6.7+i*1.1,.012,-6.6,1,.018,13,mat(i%2?0x292019:0x241b15),false);}

// Table
const table=new THREE.Group(); scene.add(table);
box(table,0,1.45,0,5.8,.25,3.5,wood2);
for(const x of [-2.55,2.55]) for(const z of [-1.35,1.35]) box(table,x,.72,z,.22,1.45,.22,wood);
box(table,0,1.28,0,5.6,.08,3.35,wood);

// Filing cabinets, drawers, handles
for(let side of [-1,1]){
 const x=side*5.25;
 box(room,x,1.55,-3.7,2.25,3.1,1.6,mat(0x34312c));
 for(let i=0;i<4;i++){box(room,x,0.45+i*.72,-2.86,2.05,.57,.08,mat(0x49433a));box(room,x,0.45+i*.72,-2.78,.3,.055,.07,brass);}
}
for(let i=0;i<6;i++){box(room,-5.2+i*.32,3.8,-6.92,.26,.7,.04,mat(i%2?0x5b4933:0x3c3026));}

// Survey map with pins
const map=box(room,0,3.35,-6.95,3.7,2.2,.08,mat(0x9a8967));
map.rotation.z=-.06;
for(let i=0;i<12;i++){const pin=new THREE.Mesh(new THREE.SphereGeometry(.055,12,10),mat(i%3?0x9b3025:0x293f54));pin.position.set(-1.45+(i*0.61)%3,3.0+(i%4)*.22,-6.83);scene.add(pin);}

// Hanging lamp
const cord=cylinder(room,0,5.7,-.2,.025,.025,1.2,metal);
const shade=new THREE.Mesh(new THREE.ConeGeometry(.72,.55,32,1,true),brass);shade.position.set(0,5.02,-.2);shade.rotation.x=Math.PI;shade.castShadow=true;room.add(shade);
const lamp=new THREE.PointLight(0xffc77c,105,9,2);lamp.position.set(0,4.8,-.2);lamp.castShadow=true;lamp.shadow.mapSize.set(1024,1024);scene.add(lamp);

// Typewriter body
const machine=new THREE.Group(); machine.position.set(0,1.63,-.05); table.add(machine);
box(machine,0,.22,0,2.55,.38,1.45,dark);
box(machine,0,.44,-.18,2.35,.12,.72,metal);
const hood=box(machine,0,.61,-.55,2.3,.28,.45,leather); hood.rotation.x=-.12;
for(let r=0;r<3;r++) for(let c=0;c<11;c++){
 const key=cylinder(machine,-1.03+c*.206,.53,.38+r*.19,.075,.075,.07,mat((r+c)%4===0?0x25211d:0x403a33),Math.PI/2);
 key.rotation.x=Math.PI/2;
 const cap=new THREE.Mesh(new THREE.CylinderGeometry(.065,.065,.018,20),mat(0xaaa18e,.55));cap.position.set(key.position.x,.585,key.position.z);machine.add(cap);
}
const roller=cylinder(machine,0,.82,-.57,.12,.12,2.15,mat(0x171717),Math.PI/2);
const platen=cylinder(machine,0,.83,-.57,.16,.16,2.25,metal,Math.PI/2);
for(const x of [-1.22,1.22]) cylinder(machine,x,.82,-.57,.09,.09,.16,brass,Math.PI/2);
const carriage=new THREE.Group(); machine.add(carriage);
box(carriage,0,.91,-.58,2.6,.07,.22,metal);
const paper=new THREE.Mesh(new THREE.PlaneGeometry(2.05,2.55,1,20),paperMat);
paper.rotation.x=-.12; paper.position.set(0,1.08,-.67);paper.castShadow=true;paper.receiveShadow=true;machine.add(paper);
const paperTextureCanvas=document.createElement('canvas');paperTextureCanvas.width=256;paperTextureCanvas.height=256;
const pctx=paperTextureCanvas.getContext('2d');pctx.fillStyle='#e7d7b6';pctx.fillRect(0,0,256,256);
for(let i=0;i<3500;i++){pctx.fillStyle=`rgba(90,65,35,${Math.random()*.07})`;pctx.fillRect(Math.random()*256,Math.random()*256,1,1);}
const tex=new THREE.CanvasTexture(paperTextureCanvas);tex.colorSpace=THREE.SRGBColorSpace;paper.material=new THREE.MeshStandardMaterial({map:tex,roughness:1,side:THREE.DoubleSide});

// Blank and filed paper piles
const blankPile=new THREE.Group();blankPile.position.set(-2.05,1.62,.05);table.add(blankPile);
for(let i=0;i<5;i++){const p=box(blankPile,0,.025*i,0,1.05,.018,1.35,paperMat,false);p.rotation.y=(i-2)*.025;}
const filedPile=new THREE.Group();filedPile.position.set(2.05,1.62,.05);table.add(filedPile);
for(let i=0;i<4;i++){const p=box(filedPile,0,.035*i,0,1.05,.025,1.3,mat(0xb69d73),false);p.rotation.y=(i-1)*.04;}
const mug=cylinder(table,2.35,1.95,-1.1,.23,.23,.42,mat(0x282724));cylinder(table,2.35,2.17,-1.1,.18,.18,.02,mat(0x141312));
const phone=new THREE.Group();phone.position.set(-2.35,1.65,-1.1);table.add(phone);box(phone,0,.16,0,.8,.3,.62,mat(0x171717));cylinder(phone,0,.48,0,.24,.24,.16,mat(0x222222));box(phone,0,.67,-.22,.85,.12,.18,mat(0x24211e));

// Clock
const clockFace=new THREE.Mesh(new THREE.CircleGeometry(.62,48),mat(0xc6b58e));clockFace.position.set(3.8,3.8,-6.94);scene.add(clockFace);
const rim=new THREE.Mesh(new THREE.TorusGeometry(.66,.055,10,48),brass);rim.position.copy(clockFace.position);scene.add(rim);
const hands=new THREE.Group();hands.position.set(3.8,3.8,-6.87);scene.add(hands);
const hour=new THREE.Mesh(new THREE.BoxGeometry(.035,.32,.02),dark);hour.position.y=.14;hands.add(hour);
const minute=new THREE.Mesh(new THREE.BoxGeometry(.025,.46,.02),dark);minute.position.y=.21;hands.add(minute);
const second=new THREE.Mesh(new THREE.BoxGeometry(.012,.52,.02),mat(0x8c3025));second.position.y=.24;hands.add(second);

// Cursor torch and typing bar
const torch=new THREE.SpotLight(0xffd08a,0,3,Math.PI/5,.65,1.8);torch.position.set(0,3.2,2);torch.target.position.set(0,2.2,0);scene.add(torch,torch.target);
const typebar=new THREE.Group();machine.add(typebar);
const arm=box(typebar,-.95,.7,.65,.5,.045,.045,metal);arm.rotation.z=-.45;
const tip=new THREE.Mesh(new THREE.SphereGeometry(.045,12,10),brass);tip.position.set(-.72,.7,.65);typebar.add(tip);

// Lighting
scene.add(new THREE.AmbientLight(0x9b8b76,.34));
const fill=new THREE.DirectionalLight(0x536071,.42);fill.position.set(-4,6,5);fill.castShadow=true;scene.add(fill);
pointLight(-5,3,3,0x9d6338,22,8,.8);
const mouseLight=new THREE.PointLight(0xffc77c,0,5);scene.add(mouseLight);

// Interactions and app state
const editor=document.querySelector('#editor'), paperText=document.querySelector('#paperText');
const newBtn=document.querySelector('#newBtn'), closeBtn=document.querySelector('#closeBtn'), muteBtn=document.querySelector('#muteBtn');
const toast=document.querySelector('#toast'), hint=document.querySelector('#hint');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let active=false, muted=false, currentId=null, docs=JSON.parse(localStorage.getItem('room14-docs')||'[]'), charCount=0, page=1, lastKey=0;
let audioCtx=null;
function sound(type='key'){
 if(muted)return;
 try{
  audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==='suspended')audioCtx.resume();
  const now=audioCtx.currentTime, osc=audioCtx.createOscillator(), gain=audioCtx.createGain();
  const filter=audioCtx.createBiquadFilter();filter.type='highpass';filter.frequency.value=type==='bell'?900:500;
  osc.type=type==='bell'?'sine':'triangle';
  const f=type==='key'?900+Math.random()*500:type==='space'?260:type==='return'?130:type==='bell'?1450:type==='paper'?320:500;
  osc.frequency.setValueAtTime(f,now);osc.frequency.exponentialRampToValueAtTime(Math.max(60,f*.42),now+.045);
  gain.gain.setValueAtTime(type==='key'?.055:.09,now);gain.gain.exponentialRampToValueAtTime(.001,now+(type==='return'?.35:.12));
  osc.connect(filter);filter.connect(gain);gain.connect(audioCtx.destination);osc.start(now);osc.stop(now+.38);
  if(type==='key'){const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='square';o.frequency.value=65+Math.random()*35;g.gain.setValueAtTime(.018,now);g.gain.exponentialRampToValueAtTime(.001,now+.025);o.connect(g);g.connect(audioCtx.destination);o.start(now);o.stop(now+.03);}
 }catch(e){}
}
function notify(s){toast.textContent=s;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1800);}
function saveDoc(){if(!currentId)return;const d=docs.find(x=>x.id===currentId);if(d){d.text=paperText.innerText;d.updated=new Date().toISOString();}else{docs.push({id:currentId,text:paperText.innerText,created:new Date().toISOString()});}localStorage.setItem('room14-docs',JSON.stringify(docs));}
function updateCount(){const t=paperText.innerText.trim();document.querySelector('#wordCount').textContent=(t?t.split(/\\s+/).length:0)+' WORDS';document.querySelector('#pageCount').textContent='PAGE '+page;}
function openDoc(doc=null){
 active=true;currentId=doc?.id||('R14-'+Date.now());paperText.innerText=doc?.text||'';page=1;charCount=paperText.innerText.length;
 document.querySelector('#fileNo').textContent=currentId;document.querySelector('#paperDate').textContent=new Date().toLocaleDateString();
 editor.classList.remove('hidden');hint.classList.add('hidden');controls.enabled=false;
 if(reduced){camera.position.set(0,3.1,4.5);controls.target.set(0,2.3,0);}
 else gsap.to(camera.position,{x:0,y:3.15,z:4.5,duration:1.35,ease:'power3.inOut'});
 gsap.to(controls.target,{x:0,y:2.25,z:0,duration:1.2,ease:'power2.inOut'});
 gsap.fromTo(paper.scale,{x:.1,y:.1,z:.1},{x:1,y:1,z:1,duration:reduced?0:.9,ease:'back.out(1.5)'});
 setTimeout(()=>paperText.focus(),350);updateCount();sound('paper');
}
function closeDoc(){
 if(!active)return;
 saveDoc();active=false;editor.classList.add('hidden');hint.classList.remove('hidden');controls.enabled=true;
 if(!paperText.innerText.trim()){docs=docs.filter(d=>d.id!==currentId);localStorage.setItem('room14-docs',JSON.stringify(docs));}
 sound('return');
 if(!reduced){gsap.to(camera.position,{x:0,y:4.8,z:10.8,duration:1.15,ease:'power2.inOut'});gsap.to(controls.target,{x:0,y:1.35,z:0,duration:1.15});}
 else {camera.position.set(0,4.8,10.8);controls.target.set(0,1.35,0);}
 notify('FILED IN THE ARCHIVE');
}
newBtn.addEventListener('click',()=>openDoc());
closeBtn.addEventListener('click',closeDoc);
muteBtn.addEventListener('click',()=>{muted=!muted;muteBtn.innerHTML=muted?'♫ <span>Sound off</span>':'♫ <span>Sound on</span>';});
document.querySelector('#saveBtn').addEventListener('click',()=>{saveDoc();notify('DOCUMENT SAVED');});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active){e.preventDefault();closeDoc();}});
paperText.addEventListener('beforeinput',e=>{
 if(e.inputType==='insertText'&&e.data){sound('key');typebar.position.x=Math.max(-.9,Math.min(.9,(paperText.selectionStart%65)*.025-.8));gsap.fromTo(typebar.rotation,{z:-.15},{z:.12,duration:.045,yoyo:true,repeat:1});torch.intensity=7;setTimeout(()=>torch.intensity=0,75);if(e.data===' ' )sound('space');}
 else if(e.inputType==='insertLineBreak'){sound('return');page=Math.max(1,Math.ceil((paperText.innerText.length+1)/1600));}
 else if(e.inputType==='deleteContentBackward'){sound('release');}
});
paperText.addEventListener('input',()=>{updateCount();saveDoc();if(paperText.innerText.length>1600){page=Math.ceil(paperText.innerText.length/1600);updateCount();}});
paperText.addEventListener('keydown',e=>{if(e.key==='Enter'){sound('bell');setTimeout(()=>sound('return'),70);}if(e.key===' '){sound('space');}});
paperText.addEventListener('paste',()=>sound('paper'));
document.querySelector('#paperDate').textContent=new Date().toLocaleDateString();

// clickable paper piles and machine
const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
function pick(ev){pointer.x=(ev.clientX/innerWidth)*2-1;pointer.y=-(ev.clientY/innerHeight)*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects([blankPile,filedPile,paper],true);if(hits.length&&!active)openDoc();}
canvas.addEventListener('click',pick);
canvas.addEventListener('pointermove',e=>{const x=(e.clientX/innerWidth)*2-1,y=-(e.clientY/innerHeight)*2+1;mouseLight.position.set(x*5,3+y*2,4);mouseLight.intensity=1.4;});
canvas.addEventListener('pointerleave',()=>mouseLight.intensity=0);

// animation
const clock3=new THREE.Clock();
function tick(){
 requestAnimationFrame(tick);const t=clock3.getElapsedTime();controls.update();
 lamp.intensity=102+Math.sin(t*1.7)*2.2;
 const d=new Date();hour.rotation.z=-(d.getHours()%12+d.getMinutes()/60)*Math.PI/6;minute.rotation.z=-(d.getMinutes()+d.getSeconds()/60)*Math.PI/30;second.rotation.z=-d.getSeconds()*Math.PI/30;
 torch.position.set(typebar.position.x*.7,2.8,1.3);torch.target.position.set(typebar.position.x*.7,2.0,.1);
 renderer.render(scene,camera);
}
tick();
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);}
addEventListener('resize',resize);
setInterval(()=>document.querySelector('#clock').textContent=new Date().toLocaleTimeString(),1000);
