const ball=document.getElementById('ball'), area=document.querySelector('.ball-area');
const info={
'P':['P · PROJECTS','Selected work','Website concepts for hospitality, restaurants, real estate, corporate teams and schools.'],
'O':['O · ORIGIN','Hi, I’m Allan Kerry','A web designer and developer who enjoys turning ideas into clear, useful digital experiences.'],
'R':['R · RESPONSIVE','Built for every screen','Responsive layouts designed to work smoothly across phones, tablets and desktops.'],
'T':['T · TOOLKIT','Tools I work with','HTML, CSS, JavaScript, React and Figma — combining design thinking with frontend development.'],
'F':['F · FEATURED','The Key Ball','An interactive CSS 3D portfolio built with keyboard-inspired elements and vanilla JavaScript.'],
'L':['L · LAYOUT','UI & UX design','Thoughtful page structure, clear hierarchy and user-friendly interfaces.'],
'I':['I · IMPLEMENT','Frontend development','Turning interface designs into responsive, accessible and maintainable websites.'],
'@':['@ · CONTACT','Let’s build something','Have a website idea or project in mind? Get in touch and let’s talk.'],
'✓':['STATUS','Available for projects','Open to discussing website design and frontend development projects.'],
'UI':['DESIGN SKILL','User interface design','Creating clean visual systems and interfaces that make information easy to use.'],
'UX':['DESIGN SKILL','User experience','Organising content and interactions around real user needs.'],
'HTML':['FRONTEND','HTML','Building semantic, accessible structure for the web.'],
'CSS':['FRONTEND','CSS','Styling responsive interfaces, interactions and visual details.'],
'JS':['FRONTEND','JavaScript','Adding useful interactions and behaviour to websites.'],
'React':['FRONTEND','React','Building component-based interfaces with reusable UI patterns.'],
'Figma':['DESIGN TOOL','Figma','Planning layouts, components and interface ideas visually.'],
'3D':['EXPERIMENT','Creative development','Exploring playful interactions and dimensional web experiences.'],
'⚙':['PROCESS','How I work','Discover the goal, plan the structure, design the interface, develop and refine.'],
'Hotel':['PROJECT CONCEPT','Hotel website','A hospitality website concept focused on clear information and booking journeys.'],
'Restaurant':['PROJECT CONCEPT','Restaurant website','A restaurant concept with an inviting presentation of its menu and experience.'],
'Real Estate':['PROJECT CONCEPT','Real estate website','A property-focused concept for presenting listings and helping visitors explore.'],
'Corporate':['PROJECT CONCEPT','Corporate website','A professional business website concept with clear services and company information.'],
'School':['PROJECT CONCEPT','School website','An education website concept for communicating programmes and school information.']
};
const palette=[['#ff4fa3','#fff','#ad2d6b'],['#ff7a2e','#fff','#b84b18'],['#ffd23f','#17171f','#b68d16'],['#3fe0a8','#073d2b','#169568'],['#38b6ff','#fff','#1875b0'],['#a77bff','#fff','#6541b5'],['#ff4646','#fff','#b51e25'],['#c8f03c','#17171f','#829c1c'],['#f4f2f8','#17171f','#a9a5b4'],['#17171f','#fff','#050508']];
const letters=[['P',-45,21,0],['O',-15,21,1],['R',15,21,2],['T',45,21,3],['F',-60,0,4],['O',-30,0,5],['L',0,0,0],['I',30,0,8],['O',60,0,1]];
const ringSpecs=[[-82,3],[-63,7],[-42,12],[-21,15],[0,16],[21,15],[42,12],[63,7],[82,3]];
let keys=[],used=new Set();
function addKey(label,lat,lon,colorIndex,extra={}){const k=document.createElement('button');k.className='key'+(extra.special?' special':'')+(extra.glass?' glass':'');k.type='button';k.setAttribute('aria-label',extra.aria||label);k.dataset.label=label;k.style.setProperty('--lat',`${lat}deg`);k.style.setProperty('--lon',`${lon}deg`);const [c,l,s]=palette[colorIndex%palette.length];k.style.setProperty('--key',c);k.style.setProperty('--legend',l);k.style.setProperty('--shade',s);k.style.setProperty('--kw','58px');k.style.setProperty('--kh','54px');k.style.setProperty('--depth','185px');k.style.setProperty('--thick','10px');k.style.setProperty('--pop','22px');k.innerHTML=`<span class="side"></span><span class="top">${label}</span>`;ball.append(k);keys.push(k);k.addEventListener('mouseenter',()=>selectKey(k,false));k.addEventListener('focus',()=>selectKey(k,false));k.addEventListener('click',()=>{selectKey(k,true);aimAt(k)});return k;}
// Explicit front-facing letters: the word remains legible at the default orientation.
letters.forEach(([l,lon,lat,col])=>{addKey(l,lat,lon,col,{aria:`${l} — ${info[l]?.[1]||'Portfolio key'}`});used.add(`${lat}:${lon}`)});
const labels=['UI','UX','Figma','React','CSS','HTML','JS','Motion','3D','AI','</>','{ }','@','⚙','⌕','✦','Hotel','Restaurant','Real Estate','Corporate','School','✓','P','O','R','T','F','L','I'];
let li=0;
ringSpecs.forEach(([lat,count],ri)=>{for(let i=0;i<count;i++){let lon=-180+i*360/count+(ri%2?360/count/2:0);lon=((lon+180)%360+360)%360-180;const key=`${lat}:${Math.round(lon)}`;if(used.has(key)|| (Math.abs(lat)===21 && letters.some(x=>x[2]===lat&&Math.abs(x[1]-lon)<8)) || (lat===0&&letters.some(x=>x[2]===0&&Math.abs(x[1]-lon)<8)))continue;let label=labels[li%labels.length];li++;let color=(ri*3+i)%palette.length;addKey(label,lat,lon,color,{special:label.length>2,glass:label==='AI'&&i%4===0});}});
// Re-size keycaps relative to the sphere so the cluster scales responsively.
function sizeKeys(){const r=Math.min(area.clientWidth,area.clientHeight)*.34;const kw=Math.max(34,r*.36);keys.forEach(k=>{k.style.setProperty('--kw',`${kw}px`);k.style.setProperty('--kh',`${kw*.92}px`);k.style.setProperty('--depth',`${r}px`);k.style.setProperty('--thick',`${kw*.19}px`);k.style.setProperty('--pop',`${kw*.38}px`);});}
const tilt=document.getElementById('ballTilt');let rx=0,ry=0,targetX=0,targetY=0,drag=false,lastX=0,lastY=0,velocityX=0,velocityY=0,selected=null,raf=0,auto=true;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function animate(){if(!drag){if(auto&&!reduced){targetY=Math.sin(Date.now()/2400)*18;targetX=-12;}else{ry+=velocityX;rx+=velocityY;velocityX*=.94;velocityY*=.94;}}rx+=(targetX-rx)*.08;ry+=(targetY-ry)*.08;ball.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;raf=requestAnimationFrame(animate)}animate();
function selectKey(k,sticky){if(selected&&selected!==k)selected.classList.remove('selected');selected=k;k.classList.add('selected');if(sticky)keys.forEach(x=>x.classList.toggle('selected',x===k));const label=k.dataset.label;const d=info[label]||['KEY · EXPLORE',label,'A part of my design and development toolkit.'];document.getElementById('miniKey').textContent=label;document.getElementById('miniKey').style.setProperty('--key',getComputedStyle(k).getPropertyValue('--key'));document.getElementById('miniKey').style.setProperty('--legend',getComputedStyle(k).getPropertyValue('--legend'));document.getElementById('miniKey').style.setProperty('--shade',getComputedStyle(k).getPropertyValue('--shade'));document.getElementById('cardKicker').textContent=d[0];document.getElementById('cardTitle').textContent=d[1];document.getElementById('cardText').textContent=d[2];document.getElementById('cardLink').href=label==='@'||label==='✓'?'mailto:allankerry100@gmail.com':'#projects';document.querySelectorAll('.chips button').forEach(b=>b.classList.toggle('active',b.dataset.target===label));}
function aimAt(k){auto=false;const m=k.style.getPropertyValue('--lon');targetY=-parseFloat(m||0);targetX=-parseFloat(k.style.getPropertyValue('--lat')||0);}
function find(label){return keys.find(k=>k.dataset.label===label)}
function spinTo(label){const k=find(label)||find('P');if(!k)return;selectKey(k,true);aimAt(k);}
area.addEventListener('pointerdown',e=>{drag=true;auto=false;lastX=e.clientX;lastY=e.clientY;velocityX=velocityY=0;area.setPointerCapture(e.pointerId);ball.classList.add('dragging')});area.addEventListener('pointermove',e=>{if(!drag)return;let dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;targetY+=dx*.35;targetX=Math.max(-55,Math.min(55,targetX+dy*.3));velocityX=dx*.35;velocityY=dy*.3});function release(){if(!drag)return;drag=false;ball.classList.remove('dragging');setTimeout(()=>{if(!drag)auto=true},3500)}area.addEventListener('pointerup',release);area.addEventListener('pointercancel',release);
// Nav and tag chips bring the relevant key to the front.
document.querySelectorAll('[data-target]').forEach(b=>b.addEventListener('click',()=>spinTo(b.dataset.target)));
document.getElementById('seeWork').addEventListener('click',()=>spinTo('P'));
document.getElementById('spellAgain').addEventListener('click',()=>{selected?.classList.remove('selected');selected=null;auto=true;targetX=-12;targetY=0;selectKey(find('P'),true)});
window.addEventListener('resize',sizeKeys);sizeKeys();selectKey(find('P'),true);
