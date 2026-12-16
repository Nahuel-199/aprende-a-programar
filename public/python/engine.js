/*
 * Motor del curso de Python (clases 0 a 15).
 * Se carga desde src/components/PythonCourse.tsx después de Three.js, cuando la sesión
 * y la sincronización con la nube ya terminaron. Todo el progreso se guarda en
 * localStorage (claves "curso-py-*"); src/lib/sync.ts lo sube a Firestore.
 */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let store={};
try{store=JSON.parse(localStorage.getItem('curso-py-c1')||'{}')||{}}catch(e){store={}}
const save=()=>{try{localStorage.setItem('curso-py-c1',JSON.stringify(store))}catch(e){}};
const LESS={
  'clase-1':{n:1,ck:['r1','r2','r3','mate','e1','e2','e3'],nav:[['robot','Robot'],['programar','¿Qué es programar?'],['algoritmo','Algoritmos'],['decisiones','Decisiones'],['python','Python'],['ejercicios','Ejercicios'],['ia','Usar la IA'],['temario','Temario']]},
  'clase-2':{n:2,ck:['v_caja','v_traza','v_tipos','v_e1','v_e2','v_e3'],nav:[['v-cajas','Cajas'],['v-reglas','Nombres'],['v-asignar','Paso a paso'],['v-tipos','Tipos'],['v-ops','Operaciones'],['v-python','Probalo'],['v-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-3':{n:3,ck:['i_maq','i_conv','i_eps','i_e1','i_e2','i_e3'],nav:[['i-maquina','Máquina'],['i-input','input()'],['i-texto','La trampa'],['i-eps','Entrada y salida'],['i-python','Probalo'],['i-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-4':{n:4,ck:['d_cam','d_cmp','d_elif','d_e1','d_e2','d_e3'],nav:[['d-camino','Caminos'],['d-comparar','Comparar'],['d-elif','elif'],['d-python','Probalo'],['d-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-5':{n:5,ck:['b_torre','b_range','b_traza','b_e1','b_e2','b_e3'],nav:[['b-torre','Torre'],['b-range','for y range'],['b-while','while'],['b-acum','Acumuladores'],['b-python','Probalo'],['b-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-6':{n:6,ck:['l_tren','l_idx','l_for','l_e1','l_e2','l_e3'],nav:[['l-estante','Estante'],['l-indices','Índices'],['l-recorrer','Recorrer'],['l-python','Probalo'],['l-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-7':{n:7,ck:['f_llam','f_ret','f_e1','f_e2','f_e3'],nav:[['f-fabrica','Fábrica'],['f-anatomia','Cómo se escribe'],['f-return','print vs return'],['f-python','Probalo'],['f-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-8':{n:8,ck:['t_txt','t_dic','t_e1','t_e2','t_e3'],nav:[['t-letras','Letras'],['t-metodos','Métodos'],['t-dic','Diccionarios'],['t-python','Probalo'],['t-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-9':{n:9,ck:['e_red','e_tipos','e_bug','e_e1','e_e2','e_e3'],nav:[['e-red','Red'],['e-tipos','Tipos de error'],['e-try','try / except'],['e-detective','Detective'],['e-python','Probalo'],['e-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-10':{n:10,ck:['a_disco','a_mod','a_e1','a_e2','a_e3'],nav:[['a-disco','Archivo'],['a-modos','Modos'],['a-csv','CSV'],['a-libs','Librerías'],['a-python','Probalo'],['a-archivos','Tus archivos'],['a-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-11':{n:11,ck:['p_jugar','p_plan','p_e1','p_e2','p_e3','p_e4'],nav:[['p-juego','Jugar'],['p-plan','El plan'],['p-construir','Construirlo'],['temario','Temario']]},
  'clase-12':{n:12,ck:['o_fab','o_ana','o_e1','o_e2','o_e3'],nav:[['o-fabrica','Fábrica'],['o-porque','¿Para qué?'],['o-anatomia','Cómo se escribe'],['o-python','Probalo'],['o-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-13':{n:13,ck:['m_cuenta','m_priv','m_e1','m_e2','m_e3'],nav:[['m-cuenta','Cuenta'],['m-metodos','Métodos'],['m-encapsular','Encapsular'],['m-python','Probalo'],['m-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-14':{n:14,ck:['h_arbol','h_poli','h_e1','h_e2','h_e3'],nav:[['h-arbol','Árbol'],['h-herencia','Herencia'],['h-poli','Polimorfismo'],['h-ejercicios','Ejercicios'],['temario','Temario']]},
  'clase-15':{n:15,ck:['z_demo','z_plan','z_e1','z_e2','z_e3'],nav:[['z-biblio','Biblioteca'],['z-plan','Diseño'],['z-construir','Construirlo'],['p-final','¿Y ahora?'],['temario','Temario']]},
  'clase-0':{n:0,ck:['x_vscode','x_term','x_estr','x_check'],nav:[['x-vscode','Simulador'],['x-instalar','Instalar'],['x-terminal','Terminal'],['x-estructura','Proyecto'],['x-config','Configuración'],['x-git','Git'],['x-check','En tu compu'],['temario','Temario']]}
};
let cur='clase-1';
function updProg(){
  renderLangs();
  const ck=(LESS[cur]||{ck:[]}).ck,n=ck.filter(k=>store[k]).length;
  $('#pnum').textContent=n+'/'+ck.length;$('#pbar').style.width=(ck.length?n/ck.length*100:0)+'%';
  $$('[data-ck]').forEach(el=>el.classList.toggle('ok',!!store[el.dataset.ck]));
  renderLv();renderTl();
  const all=Object.values(LESS).flatMap(L=>L.ck),done=all.filter(k=>store[k]).length,te=document.getElementById('tot');
  if(te){te.textContent=done+' de '+all.length;document.getElementById('totp').textContent=done===all.length?'actividades. ¡Terminaste el curso completo! 🎉':'actividades del curso. Podés volver a cualquier clase desde el Temario.'}
}
function mark(k){if(!store[k]){store[k]=1;save()}updProg()}

/* ---------- Robot ---------- */
const LV=[
  {s:[0,4,0],g:[0,1],r:[],t:'La estrella está justo adelante. ¿Cuántas veces tiene que avanzar el robot?'},
  {s:[0,4,0],g:[3,1],r:[[0,1],[1,1],[2,1],[1,3]],t:'Ahora hay rocas en el camino: vas a necesitar girar. Ojo, girar no mueve al robot, solo lo hace mirar hacia otro lado.'},
  {s:[2,4,0],g:[2,0],r:[[1,2],[2,2],[2,1]],t:'Último desafío: rodeá las rocas. Hay más de un camino posible.'}
];
const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
const LABEL={F:'Avanzar',L:'Girar izq.',R:'Girar der.'};
let lvl=0,prog=[],busy=false,rx,rz,dir,ang;
const stage=$('#stage');
const has3D=typeof THREE!=='undefined';
/* Un solo WebGL para todo el curso: el lienzo se mueve a la escena de la clase visible */
let GL=null;try{if(has3D){GL=new THREE.WebGLRenderer({antialias:true,alpha:true});GL.setPixelRatio(Math.min(window.devicePixelRatio||1,2))}}catch(e){GL=null}
class VRen{
  constructor(){if(!GL)throw new Error('sin WebGL');this.domElement=document.createElement('div');this.domElement.style.width='100%';this.w=320;this.h=240}
  setPixelRatio(){}
  setSize(w,h){this.w=w;this.h=h;this.domElement.style.height=h+'px';if(GL.domElement.parentElement===this.domElement)GL.setSize(w,h)}
  render(sc,cm){if(GL.domElement.parentElement!==this.domElement){this.domElement.appendChild(GL.domElement);GL.setSize(this.w,this.h)}GL.render(sc,cm)}
}
let scene,cam,ren,robot,star,lvGroup,parts=[];

function setMsg(t,c){const m=$('#msg');m.textContent=t;m.className='msg'+(c?' '+c:'')}

if(has3D){
  try{
  scene=new THREE.Scene();
  cam=new THREE.PerspectiveCamera(42,1.4,0.1,100);cam.position.set(0,7.2,6.6);cam.lookAt(0,0,0.35);
  ren=new VRen();ren.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  stage.textContent='';stage.appendChild(ren.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff,0x3a2347,0.85));
  const dl=new THREE.DirectionalLight(0xffffff,0.75);dl.position.set(3,8,5);scene.add(dl);
  const tg=new THREE.BoxGeometry(0.94,0.2,0.94);
  const tm=[new THREE.MeshLambertMaterial({color:0x3b2648}),new THREE.MeshLambertMaterial({color:0x31203d})];
  for(let x=0;x<5;x++)for(let z=0;z<5;z++){const t=new THREE.Mesh(tg,tm[(x+z)%2]);t.position.set(x-2,-0.1,z-2);scene.add(t)}
  robot=new THREE.Group();
  const white=new THREE.MeshLambertMaterial({color:0xf4eefa}),rose=new THREE.MeshLambertMaterial({color:0xff8fa3,emissive:0x5a1f2c}),dark=new THREE.MeshLambertMaterial({color:0x2a1830});
  const add=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);robot.add(o);return o};
  add(new THREE.BoxGeometry(0.5,0.4,0.42),white,0,0.32,0);
  add(new THREE.BoxGeometry(0.42,0.28,0.38),white,0,0.68,0);
  add(new THREE.BoxGeometry(0.34,0.09,0.03),rose,0,0.7,-0.2);
  add(new THREE.CylinderGeometry(0.02,0.02,0.18),dark,0,0.9,0);
  add(new THREE.SphereGeometry(0.06,12,12),rose,0,1.0,0);
  const wg=new THREE.CylinderGeometry(0.13,0.13,0.08,16);
  [-0.29,0.29].forEach(x=>{const w=add(wg,dark,x,0.14,0);w.rotation.z=Math.PI/2});
  add(new THREE.BoxGeometry(0.12,0.08,0.06),rose,0,0.36,-0.23);
  scene.add(robot);
  const sh=new THREE.Shape();
  for(let i=0;i<10;i++){const r=i%2?0.15:0.36,a=i*Math.PI/5+Math.PI/2;const px=Math.cos(a)*r,py=Math.sin(a)*r;i?sh.lineTo(px,py):sh.moveTo(px,py)}
  const sg=new THREE.ExtrudeGeometry(sh,{depth:0.1,bevelEnabled:false});sg.center();
  star=new THREE.Mesh(sg,new THREE.MeshLambertMaterial({color:0xff8fa3,emissive:0x8a2c40}));
  scene.add(star);
  lvGroup=new THREE.Group();scene.add(lvGroup);
  const size=()=>{const w=stage.clientWidth||320;const h=Math.round(Math.max(250,Math.min(w*0.7,470)));ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(size);ro.observe(stage);size();
  const loop=t=>{star.rotation.y=t/600;star.position.y=0.55+Math.sin(t/400)*0.06;
    parts=parts.filter(p=>{p.life-=1;p.m.position.add(p.v);p.v.y-=0.004;p.m.rotation.x+=0.2;p.m.rotation.y+=0.15;if(p.life<=0){scene.remove(p.m);return false}return true});
    if(cur==='clase-1')ren.render(scene,cam);requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
  }catch(e){stage.textContent='Tu navegador no pudo mostrar el 3D, pero podés seguir con el resto de la clase.'}
}else{stage.textContent='No se pudo cargar el mundo 3D. Revisá tu conexión y recargá la página.'}

function buildLevel(){
  const L=LV[lvl];[rx,rz,dir]=L.s;ang=-dir*Math.PI/2;
  $('#mission').textContent=L.t;
  if(!robot)return;
  while(lvGroup.children.length)lvGroup.remove(lvGroup.children[0]);
  const rg=new THREE.DodecahedronGeometry(0.32),rm=new THREE.MeshLambertMaterial({color:0x8f7aa8,flatShading:true});
  L.r.forEach(([x,z])=>{const r=new THREE.Mesh(rg,rm);r.position.set(x-2,0.25,z-2);r.rotation.set(x,z,0);lvGroup.add(r)});
  star.position.set(L.g[0]-2,0.55,L.g[1]-2);
  placeRobot();
}
function placeRobot(){if(!robot)return;robot.position.set(rx-2,0,rz-2);robot.rotation.y=ang}
function resetRobot(){const L=LV[lvl];[rx,rz,dir]=L.s;ang=-dir*Math.PI/2;placeRobot()}
function renderLv(){
  $('#lv').innerHTML=LV.map((_,i)=>`<button data-l="${i}" aria-pressed="${i===lvl}">Nivel ${i+1}${store['r'+(i+1)]?' ✓':''}</button>`).join('');
}
function renderProg(){
  $('#plist').innerHTML=prog.map((c,i)=>`<li data-i="${i}"><small>${i+1}</small>${LABEL[c]}<button data-x="${i}" aria-label="Quitar paso ${i+1}">×</button></li>`).join('');
}
const ease=k=>k<0.5?2*k*k:1-((-2*k+2)**2)/2;
const tween=(ms,f)=>new Promise(res=>{const t0=performance.now();const st=now=>{const k=Math.min(1,(now-t0)/ms);f(ease(k));k<1?requestAnimationFrame(st):res()};requestAnimationFrame(st)});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function confetti(){
  if(!robot)return;const cols=[0xff8fa3,0xffffff,0x8f7aa8,0xffd0da];
  for(let i=0;i<46;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.09,0.05),new THREE.MeshBasicMaterial({color:cols[i%4],side:THREE.DoubleSide}));
    m.position.copy(star.position);scene.add(m);parts.push({m,life:90,v:new THREE.Vector3((Math.random()-0.5)*0.09,0.06+Math.random()*0.07,(Math.random()-0.5)*0.09)})}
}
async function run(){
  if(busy)return;
  if(!prog.length){setMsg('Tu programa está vacío: agregá instrucciones primero.','err');return}
  busy=true;$('#run').disabled=true;resetRobot();setMsg('Ejecutando paso a paso…');
  const L=LV[lvl];const items=$$('#plist li');
  for(let i=0;i<prog.length;i++){
    items.forEach(li=>li.classList.remove('on'));items[i]&&items[i].classList.add('on');
    const c=prog[i];
    if(c==='F'){
      const d=DIRS[dir],nx=rx+d[0],nz=rz+d[1];
      const out=nx<0||nx>4||nz<0||nz>4,rock=L.r.some(r=>r[0]===nx&&r[1]===nz);
      if(out||rock){
        if(robot){const ox=robot.position.x,oz=robot.position.z;await tween(160,k=>{robot.position.x=ox+d[0]*0.25*k;robot.position.z=oz+d[1]*0.25*k});await tween(220,k=>{robot.position.x=ox+d[0]*0.25*(1-k);robot.position.z=oz+d[1]*0.25*(1-k)})}
        items[i]&&items[i].classList.add('bad');
        setMsg(`¡Pum! En el paso ${i+1} el robot ${out?'iba a salirse del tablero':'chocó con una roca'}. Hizo justo lo que le dijiste: revisá ese paso.`,'err');
        busy=false;$('#run').disabled=false;return;
      }
      if(robot){const ox=rx-2,oz=rz-2;await tween(360,k=>{robot.position.x=ox+d[0]*k;robot.position.z=oz+d[1]*k;robot.position.y=Math.sin(k*Math.PI)*0.08})}else await wait(200);
      rx=nx;rz=nz;
    }else{
      const s=c==='L'?1:-1,a0=ang;dir=(dir+(c==='L'?3:1))%4;ang=a0+s*Math.PI/2;
      if(robot)await tween(300,k=>{robot.rotation.y=a0+s*Math.PI/2*k});else await wait(200);
    }
  }
  items.forEach(li=>li.classList.remove('on'));
  if(rx===L.g[0]&&rz===L.g[1]){
    confetti();mark('r'+(lvl+1));
    setMsg(lvl<LV.length-1?`¡Llegaste en ${prog.length} pasos! Pasá al nivel ${lvl+2}.`:'¡Completaste los 3 niveles! Acabás de escribir tus primeros programas.','win');
  }else setMsg('El robot terminó en otro lugar. Seguí los pasos con el dedo y buscá cuál falta o sobra.','err');
  busy=false;$('#run').disabled=false;
}
$$('.cmds button').forEach(b=>b.addEventListener('click',()=>{if(busy)return;if(prog.length>=24){setMsg('Máximo 24 pasos.','err');return}prog.push(b.dataset.c);renderProg();resetRobot();setMsg('')}));
$('#plist').addEventListener('click',e=>{const x=e.target.closest('[data-x]');if(!x||busy)return;prog.splice(+x.dataset.x,1);renderProg();resetRobot();setMsg('')});
$('#clear').addEventListener('click',()=>{if(busy)return;prog=[];renderProg();resetRobot();setMsg('')});
$('#run').addEventListener('click',run);
$('#lv').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b||busy)return;lvl=+b.dataset.l;prog=[];renderProg();buildLevel();renderLv();setMsg('')});

/* ---------- Mate ---------- */
const STEPS=['Calentar el agua (¡sin que hierva!)','Poner yerba en el mate','Poner la bombilla','Cebar con agua caliente','Tomar el mate'];
let ord=[3,1,4,0,2];
function renderOrd(res){
  $('#order').innerHTML=ord.map((s,i)=>`<li class="${res?(s===i?'good':'nope'):''}"><em>${i+1}</em><span>${STEPS[s]}</span><button data-u="${i}" aria-label="Subir" ${i?'':'disabled'}>↑</button><button data-d="${i}" aria-label="Bajar" ${i<ord.length-1?'':'disabled'}>↓</button></li>`).join('');
}
$('#order').addEventListener('click',e=>{const u=e.target.closest('[data-u]'),d=e.target.closest('[data-d]');
  if(u){const i=+u.dataset.u;[ord[i-1],ord[i]]=[ord[i],ord[i-1]]}else if(d){const i=+d.dataset.d;[ord[i+1],ord[i]]=[ord[i],ord[i+1]]}else return;
  renderOrd();$('#ofb').textContent='';});
$('#chk').addEventListener('click',()=>{renderOrd(true);const ok=ord.every((s,i)=>s===i);const f=$('#ofb');
  if(ok){f.textContent='¡Perfecto! Ese es un algoritmo: pasos claros, en el orden correcto.';f.className='fb win';mark('mate')}
  else{const n=ord.filter((s,i)=>s===i).length;f.textContent=`Tenés ${n} de 5 en su lugar (los marcados en rojo están fuera de orden). Seguí moviendo.`;f.className='fb err'}});
if(store.mate)ord=[0,1,2,3,4];
renderOrd();

/* ---------- Decisión ---------- */
$$('.q button').forEach(b=>b.addEventListener('click',()=>{const si=b.dataset.a==='si';
  $$('.q button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  $('#bSi').classList.toggle('on',si);$('#bNo').classList.toggle('on',!si)}));

/* ---------- Ejercicio 1 ---------- */
$('#b1').addEventListener('click',()=>{
  const t=$('#t1').value;const lines=t.split('\n').map(s=>s.trim()).filter(Boolean);
  const dec=/(^|[^a-záéíóúñ])si([^a-záéíóúñ]|$)/i.test(t);
  const c=[[lines.length>=5,`Tiene al menos 5 pasos (tenés ${lines.length})`],[dec,'Incluye una decisión con "si…"']];
  $('#c1').innerHTML=c.map(([ok,txt])=>`<li class="${ok?'y':''}">${txt}</li>`).join('');
  if(c.every(x=>x[0]))mark('e1');
});
try{const d=localStorage.getItem('curso-py-c1-t1');if(d)$('#t1').value=d}catch(e){}
$('#t1').addEventListener('input',()=>{try{localStorage.setItem('curso-py-c1-t1',$('#t1').value)}catch(e){}});

/* ---------- Python (Pyodide) ---------- */
/* Skulpt: Python que corre 100% en JavaScript (sin descargas extra ni WebAssembly) */
const SK='https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/';
let pyP=null;
const loadJs=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('red'));document.body.appendChild(s)});
function ensurePy(){
  if(pyP)return pyP;
  const st=$('#pystat');st.textContent='Cargando Python… (solo la primera vez)';
  const load=(typeof Sk!=='undefined'?Promise.resolve():loadJs(SK+'skulpt.min.js')).then(()=>typeof Sk!=='undefined'&&Sk.builtinFiles?0:loadJs(SK+'skulpt-stdlib.js'));
  const limit=new Promise((_,rej)=>setTimeout(()=>rej(new Error('tiempo')),25000));
  pyP=Promise.race([load,limit]).then(()=>{if(typeof Sk==='undefined')throw new Error('sin Sk');st.textContent='Python listo ✓';return Sk});
  pyP.catch(()=>{pyP=null;st.textContent='No se pudo cargar Python. Revisá tu conexión y volvé a intentar.'});
  return pyP;
}
/* Disco virtual: los archivos que crean los programas se guardan en este navegador */
let vfs={};try{vfs=JSON.parse(localStorage.getItem('curso-py-vfs')||'{}')||{}}catch(e){vfs={}}
const vfsBox=document.createElement('div');vfsBox.hidden=true;document.body.appendChild(vfsBox);
function vfsEl(n){let e=document.getElementById(n);if(e)return e.parentElement===vfsBox?e:null;e=document.createElement('textarea');e.id=n;vfsBox.appendChild(e);return e}
Object.keys(vfs).forEach(n=>{const e=vfsEl(n);if(e)e.value=vfs[n]});
function vfsSave(){try{localStorage.setItem('curso-py-vfs',JSON.stringify(vfs))}catch(e){}document.dispatchEvent(new Event('vfs'))}
function vfsSet(n,v){const e=vfsEl(n);if(!e)return;e.value=v;vfs[n]=v;vfsSave()}
function vfsDel(n){const e=document.getElementById(n);if(e&&e.parentElement===vfsBox)e.remove();delete vfs[n];vfsSave()}
function vfsOpen(f){const m=String(Sk.ffi.remapToJs(f.mode)),n=f.name;if(/w/.test(m))vfsSet(n,'');else if(/a/.test(m)&&!(n in vfs))vfsSet(n,'')}
function vfsWrite(f,s){const n=f.name;if(!vfsEl(n))return;vfsSet(n,(vfs[n]||'')+Sk.ffi.remapToJs(s))}
/* Skulpt falla con super() sin argumentos si la clase madre define __str__: lo pasamos a super(Clase, self) sin cambiar líneas */
function superFix(code){const out=[],st=[];
  for(let line of code.split('\n')){const t=line.trim(),ind=line.length-line.trimStart().length;
    if(t&&!t.startsWith('#'))while(st.length&&ind<=st[st.length-1][0])st.pop();
    const m=line.match(/^(\s*)class\s+(\w+)/);
    if(st.length)line=line.replace(/\bsuper\(\s*\)/g,`super(${st[st.length-1][1]}, self)`);
    if(m)st.push([m[1].length,m[2]]);out.push(line)}
  return out.join('\n')}
function friendly(msg){
  const lines=String(msg).trim().split('\n').filter(Boolean);const last=lines[lines.length-1]||'Error';
  let tip='Hubo un error en tu programa.';let m;
  if(/No such file or directory/i.test(msg))tip='Ese archivo no existe todavía. ¿Lo creaste antes con open(nombre, "w")? ¿El nombre está bien escrito, con la extensión (.txt, .csv)?';
  else if(/File not open for writing/i.test(msg))tip='Abriste el archivo para leer. Para escribir usá open(nombre, "w") o "a".';
  else if(/TimeLimitError|time limit/i.test(msg))tip='El programa tardó demasiado. ¿Quedó repitiéndose para siempre?';
  else if(/ValueError/.test(last)&&/invalid literal|could not convert/i.test(last))tip='Lo que escribiste no se puede convertir a número. int() solo acepta enteros como 25 (no "veinte" ni 2.5); float() acepta decimales con punto, como 36.5.';
  else if(/TypeError/.test(last)&&/'str' and 'int'|'int' and 'str'|'str' and 'float'|'float' and 'str'/.test(last))tip='Estás mezclando texto con números. Si el dato viene de input(), convertilo con int( ) o float( ) antes de hacer cuentas, o usá str( ) para pegarlo a un texto.';
  else if(/unterminated string|EOL while scanning|EOF in multi-line string/.test(msg))tip='Falta cerrar unas comillas " ".';
  else if(/was never closed|unexpected EOF/.test(msg))tip='Falta cerrar un paréntesis ).';
  else if((m=last.match(/NameError: name '([^']+)'/)))tip=`Python no conoce la palabra "${m[1]}". ¿Escribiste bien print? ¿Te faltaron las comillas alrededor del texto?`;
  else if(/TypeError/.test(last)&&/concat|unsupported operand|must be str|can only/i.test(last))tip='Estás pegando texto con un número con +. Convertí el número con str( ), usá comas en print o una f-string.';
  else if(/expected an indented block/i.test(msg))tip='Falta código con sangría (4 espacios) debajo de una línea que termina en ":". Si todavía no escribiste nada ahí, completalo.';
  else if((m=last.match(/AttributeError: '(\w+)' object has no attribute '(\w+)'/)))tip=`El objeto de tipo ${m[1]} no tiene "${m[2]}". ¿Lo guardaste con self.${m[2]} en __init__? ¿Está bien escrito?`;
  else if(/TypeError/.test(last)&&/positional argument|required positional|arguments? \(/i.test(last))tip='Le pasaste una cantidad de datos distinta a la que espera la función o el método. Recordá: self no se pasa al llamar, Python lo pone solo.';
  else if(/TypeError/.test(last)&&/NoneType/.test(last))tip='Algo dio None: probablemente una función no tiene return, o le falta devolver el valor.';
  else if(/IndentationError/.test(last))tip='Hay espacios de más al principio de una línea. Borralos.';
  else if(/SyntaxError/.test(last))tip='Python no entiende cómo está escrita una línea. Revisá paréntesis y comillas.';
  else if(/RuntimeError: input/.test(last))tip='input() lo vemos en la Clase 3. Por ahora usá solo print.';
  return '⚠ '+tip+'\n\n('+last+')';
}
const CHECK={
  e2(code,out,ok,fb){
    if(!ok){fb('Primero hacé que el programa funcione sin errores.',0);return}
    if(!/print\s*\(/.test(code)){fb('Usá print( ) para mostrar el texto.',0);return}
    const o=out.trim();
    if(!o){fb('El programa no mostró nada. ¿Pusiste el texto dentro de print( )?',0);return}
    if(o==='Hola, mundo'){fb('Todavía dice "Hola, mundo". Cambiá el texto entre comillas por tu nombre.',0);return}
    fb(`¡Bien! Tu programa muestra: ${o.split('\n')[0]}`,1);mark('e2');
  },
  e3(code,out,ok,fb){
    if(!ok){fb('Primero hacé que el programa funcione sin errores.',0);return}
    const n=out.trim()?out.trim().split('\n').length:0;
    if(n<3){fb(`Tu programa mostró ${n} línea${n===1?'':'s'}. Necesitás 3: usá print tres veces, una por línea.`,0);return}
    fb('¡Excelente! Tres instrucciones, tres líneas. La computadora las ejecutó en orden, de arriba hacia abajo.',1);mark('e3');
  },
  v_e1(code,out,ok,fb){
    if(!ok){fb('Hay un error. ¿Completaste las tres variables? El texto va entre comillas, la edad sin comillas.',0);return}
    if(!/^\s*nombre\s*=\s*["']/m.test(code)||!/^\s*ciudad\s*=\s*["']/m.test(code)){fb('nombre y ciudad son texto: van entre comillas, por ejemplo nombre = "Ana".',0);return}
    if(!/^\s*edad\s*=\s*\d+\s*(#.*)?$/m.test(code)){fb('La edad tiene que ser un número entero, sin comillas: edad = 20.',0);return}
    if(!/print\s*\(/.test(code)||!out.trim()){fb('Te falta mostrar la frase con print( ).',0);return}
    const pl=code.split('\n').filter(l=>/print\s*\(/.test(l)).join('\n');
    if(!/\b(nombre|edad|ciudad)\b/.test(pl)){fb('Usá las variables dentro de print, no escribas los datos de nuevo.',0);return}
    fb('¡Muy bien! Guardaste datos en variables y los usaste para armar una frase.',1);mark('v_e1');
  },
  v_e2(code,out,ok,fb){
    if(!ok){fb('Hay un error. Revisá el mensaje de arriba.',0);return}
    if(!/3000/.test(out)){fb('Todavía no aparece el resultado correcto. Pista: dividí precio_pizza por personas con /.',0);return}
    if(/3000/.test(code)){fb('Da bien, pero escribiste 3000 a mano. Hacé que Python lo calcule: precio_pizza / personas.',0);return}
    fb('¡Exacto! Cada uno paga 3000. Si cambiás el precio o las personas, el resultado se recalcula solo. El .0 aparece porque / siempre da un decimal; con // obtenés un entero.',1);mark('v_e2');
  },
  v_e3(code,out,ok,fb){
    if(!ok){fb('Sigue el error: estás pegando texto con un número. Mirá las tres soluciones de la sección Operaciones.',0);return}
    if(!/Tengo 20 años/.test(out)){fb('Ya no hay error, pero tiene que mostrar exactamente: Tengo 20 años.',0);return}
    if(!/\bedad\b/.test(code.split('\n').slice(1).join('\n'))){fb('Muestra bien, pero usá la variable edad en vez de escribir 20 a mano.',0);return}
    fb('¡Arreglado! Leer el error y entender qué pasó es la mitad del trabajo de programar.',1);mark('v_e3');
  },
  i_e1(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Leé el mensaje de arriba.',0);return}
    if((code.match(/input\s*\(/g)||[]).length<2){fb('Necesitás dos input( ): uno para el nombre y otro para la ciudad.',0);return}
    if(ans.length<2||!ans[0].trim()||!ans[1].trim()){fb('Ejecutalo de nuevo y respondé las dos preguntas.',0);return}
    if(!tail.includes(ans[0].trim())||!tail.includes(ans[1].trim())){fb(`El saludo final tiene que incluir lo que respondiste (${ans[0].trim()} y ${ans[1].trim()}). Usá las variables en el print.`,0);return}
    fb('¡Genial! Tu programa ya conversa: pregunta, guarda y responde con esos datos.',1);mark('i_e1');
  },
  i_e2(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Si dice algo de str e int, te faltó convertir lo que llega de input() con int( ).',0);return}
    if(!/input\s*\(/.test(code)){fb('Usá input( ) para pedir el año de nacimiento.',0);return}
    if(!/int\s*\(/.test(code)){fb('Convertí la respuesta con int( ) para poder restar.',0);return}
    const y=parseInt(ans[0],10);
    if(!(y>1900&&y<=2026)){fb('Ejecutalo de nuevo y escribí un año de nacimiento real, por ejemplo 2005.',0);return}
    if(!tail.includes(String(2026-y))){fb(`Si naciste en ${y}, este año cumplís ${2026-y}. Tu programa no muestra ese número: revisá la resta (anio_actual - nacimiento).`,0);return}
    fb(`¡Correcto! ${2026-y} años. Pediste un dato, lo convertiste y lo usaste en una cuenta: entrada, proceso y salida.`,1);mark('i_e2');
  },
  i_e3(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Revisá que conviertas la respuesta con float( ).',0);return}
    if(!/(float|int)\s*\(/.test(code)){fb('Convertí la respuesta con float( ) antes de hacer la cuenta.',0);return}
    const c=parseFloat(String(ans[0]||'').replace(',','.'));
    if(isNaN(c)){fb('Ejecutalo de nuevo y escribí una temperatura, por ejemplo 25.',0);return}
    const f=c*9/5+32,nums=(tail.match(/-?\d+(\.\d+)?/g)||[]).map(Number);
    if(!nums.some(n=>Math.abs(n-f)<0.01)){fb(`${c} °C son ${+f.toFixed(2)} °F, y ese número no aparece. Revisá la fórmula: c * 9 / 5 + 32.`,0);return}
    fb(`¡Exacto! ${c} °C son ${+f.toFixed(2)} °F. Con float() tu conversor acepta también decimales como 36.5.`,1);mark('i_e3');
  },
  d_e1(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Revisá los dos puntos (:) al final del if y del else, y los 4 espacios de sangría.',0);return}
    if(!/\bif\b/.test(code)){fb('Usá un if para decidir.',0);return}
    if(!/%/.test(code)){fb('Pista: usá el resto de la división, numero % 2, y compará con 0.',0);return}
    const n=parseInt(ans[0],10);if(isNaN(n)){fb('Ejecutalo y escribí un número entero.',0);return}
    const t=tail.toLowerCase(),even=n%2===0,sImp=/impar/.test(t),sPar=/\bpar\b/.test(t.replace(/impar/g,''));
    if(even?(sPar&&!sImp):(sImp&&!sPar)){fb(`¡Bien! ${n} es ${even?'par':'impar'}. Ejecutalo con otro número para pasar por la otra rama.`,1);mark('d_e1')}
    else fb(`${n} es ${even?'par':'impar'}, pero tu programa no lo dice así. Revisá la condición.`,0);
  },
  d_e2(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. ¿Convertiste los dos números con int( ) o float( )?',0);return}
    if((code.match(/input\s*\(/g)||[]).length<2){fb('Pedí los dos números con dos input( ).',0);return}
    if(!/\bif\b/.test(code)){fb('Usá if para comparar los números.',0);return}
    const a=parseFloat(ans[0]),b=parseFloat(ans[1]);if(isNaN(a)||isNaN(b)){fb('Ejecutalo y escribí dos números.',0);return}
    if(a===b){/igual/i.test(tail)?(fb('¡Bien! Detectaste que son iguales. Probá también con dos números distintos.',1),mark('d_e2')):fb('Los dos números son iguales y tu programa no lo dice. Agregá un caso con ==.',0);return}
    const mx=Math.max(a,b),nums=(tail.match(/-?\d+(\.\d+)?/g)||[]).map(Number);
    if(nums.some(n=>n===mx)){fb(`¡Correcto! El mayor es ${mx}. Probá también con dos números iguales.`,1);mark('d_e2')}else fb(`El mayor es ${mx} y tu programa no lo muestra. Revisá la comparación.`,0);
  },
  d_e3(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Revisá los : y la sangría de cada rama.',0);return}
    if(!/\belif\b/.test(code)||!/\belse\b/.test(code)){fb('Usá if, elif y else: hay tres precios posibles.',0);return}
    const e=parseInt(ans[0],10);if(isNaN(e)){fb('Ejecutalo y escribí una edad.',0);return}
    const p=e<12?2000:e>=65?2500:5000;
    if(tail.includes(String(p))){fb(`¡Exacto! Con ${e} años la entrada sale ${p}. Probá con 8, 30 y 70 para pasar por las tres ramas.`,1);mark('d_e3')}
    else fb(`Con ${e} años la entrada debería salir ${p}. Revisá el orden y los límites de tus condiciones (65 está incluido).`,0);
  },
  b_e1(code,out,ok,fb){
    if(!ok){fb('Hay un error. Revisá los : y la sangría.',0);return}
    if(!/\b(for|while)\b/.test(code)){fb('Usá un bucle for o while.',0);return}
    if((code.match(/print\s*\(/g)||[]).length>2){fb('Funciona, pero usá un solo print adentro del bucle.',0);return}
    const nums=(out.match(/-?\d+/g)||[]).map(Number);
    if(nums.join(',')==='1,2,3,4,5,6,7,8,9,10'){fb('¡Perfecto! Pista: range(1, 11) da del 1 al 10, porque el último no se incluye.',1);mark('b_e1')}
    else fb(`Salió: ${nums.slice(0,12).join(', ')||'nada'}. Tiene que ser del 1 al 10. ¿Probaste range(1, 11)?`,0);
  },
  b_e2(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Si el programa se cortó por tardar mucho, ¿te olvidaste de restar 1 a n en cada vuelta?',0);return}
    if(!/\bwhile\b/.test(code)){fb('Usá while para la cuenta regresiva.',0);return}
    const n=parseInt(ans[0],10);if(isNaN(n)||n<1){fb('Ejecutalo y escribí un número mayor que 0.',0);return}
    const nums=(tail.match(/-?\d+/g)||[]).map(Number),exp=[];for(let i=n;i>=1;i--)exp.push(i);
    if(nums.join(',')!==exp.join(',')){fb(`Desde ${n} tendría que mostrar ${exp.slice(0,6).join(', ')}${n>6?'…':''} hasta 1. Revisá la condición del while.`,0);return}
    if(!/despegue/i.test(tail)){fb('La cuenta está perfecta. Te falta mostrar ¡Despegue! al final (afuera del bucle).',0);return}
    fb('¡Despegue! 🚀 Tu while repite mientras n sea mayor que 0 y se detiene solo.',1);mark('b_e2');
  },
  b_e3(code,out,ok,fb){
    if(!ok){fb('Hay un error. Revisá los : y la sangría.',0);return}
    if(!/\b(for|while)\b/.test(code)){fb('Usá un bucle para ir sumando.',0);return}
    if(/5050/.test(code)){fb('No escribas el resultado a mano: dejá que el bucle lo calcule.',0);return}
    if(/5050/.test(out)){fb('¡5050! Dice la leyenda que el matemático Gauss lo resolvió de chico en segundos. Tu programa también.',1);mark('b_e3')}
    else fb('Todavía no da 5050. ¿Tu range llega hasta 100 incluido? range(1, 101).',0);
  },
  l_e1(code,out,ok,fb){
    if(!ok){fb('Hay un error. Una lista se escribe entre corchetes, con los textos entre comillas y separados por comas: ["pizza", "asado", "empanadas"].',0);return}
    if(!/\[/.test(code)){fb('Creá la lista con corchetes [ ].',0);return}
    if(!/\bfor\b[^\n]*\bin\b/.test(code)){fb('Mostralas con un for: for comida in comidas:',0);return}
    const n=out.trim()?out.trim().split('\n').length:0;
    if(n<3){fb('Tu lista necesita al menos 3 comidas, cada una en una línea.',0);return}
    fb(`¡Muy bien! Tu for pasó por ${n} comidas sin que tengas que escribir ${n} print.`,1);mark('l_e1');
  },
  l_e2(code,out,ok,fb){
    if(!ok){fb('Hay un error. Leé el mensaje de arriba.',0);return}
    if(/7\.2/.test(code)){fb('No escribas el resultado: calculalo con sum(notas) / len(notas).',0);return}
    if(/7\.2/.test(out)){fb('¡Correcto! Promedio 7.2. Si agregás una nota a la lista, se recalcula solo.',1);mark('l_e2')}
    else fb('Todavía no da 7.2. El promedio es sum(notas) dividido len(notas).',0);
  },
  l_e3(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Revisá los : y la sangría del bucle.',0);return}
    if(!/\.append\s*\(/.test(code)){fb('Agregá cada producto con compras.append(producto).',0);return}
    if(!/\b(for|while)\b/.test(code)){fb('Pedí los productos con un bucle, por ejemplo for i in range(3):',0);return}
    const a=ans.map(s=>s.trim()).filter(Boolean);
    if(a.length<3){fb('Ejecutalo y escribí 3 productos.',0);return}
    if(!a.every(x=>tail.includes(x))){fb('Al final tenés que mostrar la lista con los 3 productos. Usá print(compras) o un for.',0);return}
    fb('¡Excelente! Juntaste bucles, input y listas: así funcionan muchos programas de verdad.',1);mark('l_e3');
  },
  a_e1(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Leé el mensaje de arriba.',0);return}
    if(!/open\s*\(\s*["']diario\.txt["']\s*,\s*["']a["']/.test(code)){fb('Para agregar sin borrar, abrí el archivo así: open("diario.txt", "a")',0);return}
    const fr=(ans[0]||'').trim();if(!fr){fb('Ejecutalo y escribí una frase.',0);return}
    if(!(vfs['diario.txt']||'').includes(fr)){fb('La frase no llegó al archivo. ¿Usaste f.write(frase + "\\n") adentro del with?',0);return}
    if(!tail.includes(fr)){fb('Se guardó bien. Ahora mostrá el diario completo: abrilo para leer y usá print(f.read()).',0);return}
    const n=(vfs['diario.txt']||'').split('\n').filter(x=>x.trim()).length;
    fb(n>1?`¡Perfecto! Tu diario ya tiene ${n} líneas: el modo "a" no borra nada.`:'¡Funciona! Ejecutalo otra vez para ver que la primera frase sigue ahí.',1);mark('a_e1');
  },
  a_e2(code,out,ok,fb){
    if(!ok){fb('Hay un error. Si es ValueError, convertí la nota con int() después de usar strip().',0);return}
    const nc=code.replace(/#.*$/gm,'');
    if(/6\.75/.test(nc)){fb('No escribas el resultado: calculalo leyendo el archivo.',0);return}
    if((nc.match(/open\s*\(\s*["']notas\.csv/g)||[]).length<2){fb('Abrí notas.csv para leerlo: with open("notas.csv") as f:',0);return}
    if(!/split\s*\(\s*["'],["']\s*\)/.test(nc)){fb('Separá cada línea con split(",").',0);return}
    if(/6\.75/.test(out)){fb('¡Correcto! 6.75. Si agregás una línea al CSV, el promedio se recalcula solo.',1);mark('a_e2')}
    else fb('Todavía no da 6.75. Sumá las notas con un acumulador y dividí por la cantidad.',0);
  },
  a_e3(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. ¿Convertiste el radio con float( )?',0);return}
    if(!/math\.pi/.test(code)){fb('Usá math.pi para el número π.',0);return}
    const r=parseFloat(String(ans[0]||'').replace(',','.'));if(isNaN(r)){fb('Ejecutalo y escribí un radio, por ejemplo 3.',0);return}
    const A=Math.PI*r*r,nums=(tail.match(/-?\d+(\.\d+)?/g)||[]).map(Number);
    if(nums.some(n=>Math.abs(n-A)<0.01)){fb(`¡Exacto! Con radio ${r}, el área es ${A.toFixed(2)}.`,1);mark('a_e3')}
    else fb(`Con radio ${r} el área es ${A.toFixed(2)}. Revisá la fórmula: math.pi * radio ** 2.`,0);
  },
  o_e1(code,out,ok,fb){
    if(!ok){fb('Hay un error. Revisá que __init__ tenga self como primer parámetro y la sangría.',0);return}
    if(!/class\s+Libro\b/.test(code)||!/def\s+__init__\s*\(\s*self/.test(code)){fb('Definí class Libro: con def __init__(self, titulo, autor, paginas):',0);return}
    if(!/self\.titulo/.test(code)||!/self\.autor/.test(code)){fb('Guardá los datos como atributos: self.titulo = titulo, y así con los demás.',0);return}
    if((code.match(/Libro\s*\(/g)||[]).length<2){fb('Creá dos libros: Libro("Rayuela", "Cortázar", 600) y otro más.',0);return}
    if(out.trim().split('\n').filter(Boolean).length<2){fb('Mostrá el título y el autor de cada libro con print.',0);return}
    fb('¡Tu primera clase! Dos objetos, un solo molde.',1);mark('o_e1');
  },
  o_e2(code,out,ok,fb){
    if(!ok){fb('Hay un error. Leé el mensaje de arriba.',0);return}
    if((code.match(/Alumno\s*\(/g)||[]).length<3){fb('Creá los tres alumnos: Alumno("Ana", 8), Alumno("Luz", 6) y Alumno("Tomás", 10).',0);return}
    if(!/\bfor\b/.test(code)){fb('Recorré la lista con un for.',0);return}
    if(!/Ana/.test(out)||!/Luz/.test(out)||!/Tomás/.test(out)){fb('Mostrá el nombre de cada alumno (alumno.nombre).',0);return}
    const ls=out.trim().split('\n'),last=ls[ls.length-1];
    if(/\b8(\.0+)?\b/.test(last)&&!/7\.2/.test(code)){fb('¡Bien! Recorrer una lista de objetos y usar sus atributos es algo que vas a hacer todo el tiempo.',1);mark('o_e2')}
    else fb('Al final mostrá el promedio: tiene que dar 8.0. Sumá alumno.nota en el for y dividí por len(lista).',0);
  },
  o_e3(code,out,ok,fb){
    if(!ok){fb('Hay un error. Creá los objetos con Contador() (con paréntesis).',0);return}
    if((code.match(/Contador\s*\(\s*\)/g)||[]).length<2){fb('Creá dos objetos: a = Contador() y b = Contador().',0);return}
    const n=(out.match(/-?\d+/g)||[]).map(Number);
    if(n.length>=2&&n[n.length-2]===3&&n[n.length-1]===0){fb('¡Exacto! a vale 3 y b sigue en 0: cada objeto tiene sus propios atributos.',1);mark('o_e3')}
    else fb(`Salió ${n.join(', ')||'nada'}. Tiene que mostrar 3 (a) y después 0 (b).`,0);
  },
  m_e1(code,out,ok,fb){
    if(!ok){fb('Hay un error. Los métodos van adentro de la clase (con 4 espacios) y reciben self.',0);return}
    if(!/def\s+area\s*\(\s*self/.test(code)||!/def\s+perimetro\s*\(\s*self/.test(code)){fb('Definí def area(self): y def perimetro(self): adentro de la clase.',0);return}
    const ls=out.trim().split('\n').map(x=>x.trim());
    if(ls[0]==='12'&&ls[1]==='14'){fb('¡Bien! El rectángulo sabe calcular sus propias medidas con self.base y self.altura.',1);mark('m_e1')}
    else if(ls.includes('None'))fb('Sale None: los métodos tienen que devolver el resultado con return.',0);
    else fb(`Salió ${ls.slice(0,2).join(' y ')}. Área = base * altura; perímetro = 2 * (base + altura).`,0);
  },
  m_e2(code,out,ok,fb){
    if(!ok){fb('Hay un error. Revisá que cebar y __str__ estén adentro de la clase y reciban self.',0);return}
    if(!/def\s+__str__\s*\(\s*self/.test(code)){fb('Agregá def __str__(self): que devuelva el texto con return.',0);return}
    if(/object at/.test(out)){fb('print todavía muestra el objeto crudo: __str__ tiene que devolver (return) el texto.',0);return}
    if(/termo con 850 ml/i.test(out)){fb('¡Perfecto! El termo controla su propia agua y sabe mostrarse.',1);mark('m_e2')}
    else fb('Tiene que mostrar: Termo con 850 ml. Revisá que cebar() reste 50 de self.agua.',0);
  },
  m_e3(code,out,ok,fb){
    if(!ok){fb('Hay un error. Leé el mensaje de arriba.',0);return}
    if(!/def\s+retirar\s*\(\s*self/.test(code)){fb('Agregá def retirar(self, monto): adentro de la clase.',0);return}
    const ls=out.trim().split('\n').map(x=>x.trim());
    if(!/insuficiente/i.test(out)){fb('Cuando el monto es mayor que el saldo, mostrá "Saldo insuficiente".',0);return}
    if(ls[ls.length-1]==='700'){fb('¡Bien encapsulado! La cuenta nunca queda en negativo porque todo pasa por retirar().',1);mark('m_e3')}
    else fb(`El saldo final es ${ls[ls.length-1]} y tiene que ser 700. Si no alcanza, retirar no tiene que restar nada.`,0);
  },
  h_e1(code,out,ok,fb){
    if(!ok){fb('Hay un error. Si dice algo de argumentos, revisá que Gerente reciba nombre, sueldo_base y bono.',0);return}
    if(!/class\s+Gerente\s*\(\s*Empleado\s*\)/.test(code)){fb('Gerente tiene que heredar: class Gerente(Empleado):',0);return}
    if(!/super\s*\(/.test(code)){fb('Usá super().__init__(nombre, sueldo_base) para no repetir el constructor.',0);return}
    const ls=out.trim().split('\n').map(x=>x.trim());
    if(ls[0]==='500000'&&ls[1]==='1000000'){fb('¡Correcto! Gerente reutiliza todo lo de Empleado y solo cambia sueldo().',1);mark('h_e1')}
    else fb(`Salió ${ls.slice(0,2).join(' y ')}. El sueldo del gerente es self.sueldo_base + self.bono.`,0);
  },
  h_e2(code,out,ok,fb){
    if(!ok){fb('Hay un error. ¿Creaste las dos clases antes de usarlas en la lista?',0);return}
    if((code.match(/class\s+\w+\s*\(\s*Instrumento\s*\)/g)||[]).length<2){fb('Creá dos clases que hereden: class Guitarra(Instrumento): y class Bombo(Instrumento):',0);return}
    const ls=out.trim().split('\n');
    if(ls.length<2||ls.some(l=>/\.\.\./.test(l))){fb('Cada clase tiene que sobrescribir tocar() con su propio sonido (todavía sale "...").',0);return}
    fb('¡Suena la banda! El for llama a tocar() sin saber qué instrumento es: eso es polimorfismo.',1);mark('h_e2');
  },
  h_e3(code,out,ok,fb){
    if(!ok){fb('Hay un error. ¿Definiste las dos clases con su __init__ y su area()?',0);return}
    if(!/class\s+Cuadrado\s*\(\s*Figura\s*\)/.test(code)||!/class\s+Circulo\s*\(\s*Figura\s*\)/.test(code)){fb('Las dos clases tienen que heredar de Figura.',0);return}
    if(/16\.14/.test(out)){fb('¡16.14! El for suma áreas sin saber qué figura es cada una.',1);mark('h_e3')}
    else fb('Todavía no da 16.14. Cuadrado: lado ** 2. Círculo: math.pi * radio ** 2.',0);
  },
  z_e1(code,out,ok,fb){
    if(!ok){fb('Hay un error. Revisá que los métodos estén adentro de la clase y reciban self.',0);return}
    const ls=out.trim().split('\n').map(x=>x.trim());
    if(/object at/.test(out)){fb('Falta __str__: tiene que devolver el texto con el título, el autor y el estado.',0);return}
    if(!/^Rayuela - Cortázar \(disponible\)$/.test(ls[0]||'')){fb(`La primera línea tiene que ser "Rayuela - Cortázar (disponible)" y salió "${ls[0]||''}".`,0);return}
    if(ls[1]!=='True'||ls[2]!=='False'){fb('prestar() tiene que devolver True la primera vez y False la segunda.',0);return}
    if(!/\(prestado\)$/.test(ls[3]||'')||!/\(disponible\)$/.test(ls[4]||'')){fb('Después de prestar tiene que decir (prestado), y después de devolver, (disponible).',0);return}
    fb('¡Etapa 1 lista! El libro sabe su estado y cómo cambiarlo.',1);mark('z_e1');
  },
  z_e2(code,out,ok,fb){
    if(!ok){fb('Hay un error. Revisá que cada método reciba self y use self.libros.',0);return}
    const need=[[/Prestado: Rayuela/,'"Prestado: Rayuela"'],[/Rayuela no está disponible/i,'"Rayuela no está disponible"'],[/No tenemos El Aleph/i,'"No tenemos El Aleph"'],[/Rayuela - Cortázar \(prestado\)/,'el listado con "Rayuela - Cortázar (prestado)"'],[/Ficciones - Borges \(disponible\)/,'"Ficciones - Borges (disponible)"']];
    const miss=need.find(([r])=>!r.test(out));
    if(miss){fb('Falta que aparezca '+miss[1]+'.',0);return}
    fb('¡Etapa 2 lista! La Biblioteca coordina a los libros: cada clase hace su parte.',1);mark('z_e2');
  },
  z_e3(code,out,ok,fb){
    if(!ok){fb('Hay un error. Al cargar, cada línea tiene 3 partes: titulo, autor, prestado = linea.strip().split(",")',0);return}
    if(!/Rayuela/.test(vfs['biblioteca.csv']||'')){fb('biblioteca.csv no tiene los libros. guardar() tiene que escribir una línea por libro.',0);return}
    if(!/Rayuela - Cortázar \(prestado\)/.test(out)||!/Ficciones - Borges \(disponible\)/.test(out)){fb('La copia cargada no muestra bien los libros. Si Rayuela sale disponible, convertí el texto: libro.prestado = (prestado == "True").',0);return}
    fb('¡Terminaste el proyecto final! Clases que colaboran, objetos con estado y datos guardados en un archivo. Mirá biblioteca.csv en "Tus archivos" (Clase 10).',1);mark('z_e3');
  },
  p_e4(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Si es TypeError en write, convertí el número a texto con str(intentos). Si es otro, leé el mensaje.',0);return}
    if(!/open\s*\(/.test(code)||!/["']w["']/.test(code)){fb('guardar_record tiene que abrir record.txt en modo "w".',0);return}
    if(!/FileNotFoundError|except/.test(code)){fb('leer_record tiene que contemplar que el archivo todavía no exista (try / except FileNotFoundError).',0);return}
    const r=(vfs['record.txt']||'').trim();
    if(!/^\d+$/.test(r)){fb('record.txt no tiene un número. Guardalo con f.write(str(intentos)).',0);return}
    if(!/ganaste/i.test(tail)){fb('Jugalo hasta ganar.',0);return}
    fb(`¡Récord guardado: ${r} intentos! Ejecutalo de nuevo: el programa lo va a recordar aunque cierres la página. Lo podés ver en "Tus archivos" de la Clase 10.`,1);mark('p_e4');
  },
  f_e1(code,out,ok,fb){
    if(!ok){fb('Hay un error. Revisá la sangría del cuerpo de la función y que la llames después de definirla.',0);return}
    if(!/def\s+saludar\s*\(/.test(code)){fb('Definí la función con def saludar(nombre):',0);return}
    if((code.match(/saludar\s*\(/g)||[]).length<3){fb('Ahora llamala dos veces, por ejemplo saludar("Ana") y saludar("Luz").',0);return}
    const ls=out.trim()?out.trim().split('\n'):[];
    if(ls.length<2||!ls.every(l=>/hola/i.test(l))){fb('Cada llamada tiene que mostrar "Hola, " y el nombre.',0);return}
    fb('¡Bien! Escribiste el código una vez y lo usaste dos veces. Eso es lo que hacen las funciones.',1);mark('f_e1');
  },
  f_e2(code,out,ok,fb){
    if(!ok){fb('Hay un error. ¿Escribiste el cuerpo de la función con 4 espacios de sangría?',0);return}
    if(!/\breturn\b/.test(code)){fb('La función tiene que usar return, no print.',0);return}
    const ls=out.trim().split('\n').map(x=>x.trim());
    if(ls[0]==='True'&&ls[1]==='False'){fb('¡Perfecto! Tip: podés escribirla en una sola línea: return numero % 2 == 0',1);mark('f_e2')}
    else if(ls.includes('None'))fb('Sale None: a la función le falta devolver el resultado con return.',0);
    else fb(`Salió ${ls.slice(0,2).join(' y ')||'nada'}; tiene que salir True y False.`,0);
  },
  f_e3(code,out,ok,fb){
    if(!ok){fb('Hay un error. ¿Definiste la función promedio antes de los print?',0);return}
    const nc=code.replace(/#.*$/gm,'');
    if(!/def\s+promedio\s*\(/.test(nc)||!/\breturn\b/.test(nc)){fb('Definí def promedio(lista): y devolvé el resultado con return.',0);return}
    if(/7\.2|9\.0/.test(nc)){fb('No escribas los resultados: calculalos con sum(lista) / len(lista).',0);return}
    if(/7\.2/.test(out)&&/(^|\n)9(\.0)?\s*$/m.test(out)){fb('¡Excelente! Una función, dos listas distintas, cero código repetido.',1);mark('f_e3')}
    else fb('Todavía no da 7.2 y 9.0. El promedio es sum(lista) / len(lista).',0);
  },
  t_e1(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Revisá los : y la sangría del for y del if.',0);return}
    if(!/\bfor\b/.test(code)){fb('Recorré la palabra con un for.',0);return}
    const w=(ans[0]||'').toLowerCase();if(!w.trim()){fb('Ejecutalo y escribí una palabra.',0);return}
    const a=[...w].filter(c=>'aeiou'.includes(c)).length,b=[...w].filter(c=>'aeiouáéíóú'.includes(c)).length;
    const nums=(tail.match(/\d+/g)||[]).map(Number);
    if(nums.includes(a)||nums.includes(b)){fb(`¡Correcto! "${w}" tiene ${b} vocal${b===1?'':'es'}. Usaste un contador adentro de un for, como en la Clase 5.`,1);mark('t_e1')}
    else fb(`"${w}" tiene ${b} vocal${b===1?'':'es'} y tu programa no muestra ese número. ¿Empezaste el contador en 0 antes del for?`,0);
  },
  t_e2(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Leé el mensaje de arriba.',0);return}
    const w=(ans[0]||'').trim().toLowerCase();if(w.length<2){fb('Ejecutalo y escribí una palabra de al menos 2 letras.',0);return}
    const r=[...w].reverse().join(''),pal=w===r;
    if(!tail.toLowerCase().includes(r)){fb(`Tenés que mostrar la palabra invertida: "${r}". Pista: palabra[::-1].`,0);return}
    const no=/\bno\b/i.test(tail);
    if(pal?no:!no){fb(pal?`"${w}" sí es palíndromo, pero tu programa dice que no. Compará palabra == palabra[::-1].`:`"${w}" no es palíndromo y tu programa no lo dice. Agregá un else.`,0);return}
    fb(`¡Bien! "${w}" ${pal?'es':'no es'} palíndromo. Probá con "${pal?'mate':'reconocer'}" para ver el otro caso.`,1);mark('t_e2');
  },
  t_e3(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Si es KeyError, usá if producto in precios: antes de buscar.',0);return}
    if(!/\bin\s+precios\b/.test(code)){fb('Usá if producto in precios: para fijarte si existe.',0);return}
    const P={pan:1800,leche:1500,yerba:3500,queso:4200},p=(ans[0]||'').trim().toLowerCase();
    if(p in P){tail.includes(String(P[p]))?(fb(`¡Bien! ${p} cuesta ${P[p]}. Probalo ahora con un producto que no esté.`,1),mark('t_e3')):fb(`${p} cuesta ${P[p]} y tu programa no lo muestra. Usá precios[producto].`,0)}
    else{/no/i.test(tail)?(fb('¡Bien! Respondiste sin que el programa se rompa. Probalo también con "yerba".',1),mark('t_e3')):fb('Ese producto no está: tenés que mostrar "No tenemos ese producto".',0)}
  },
  e_e1(code,out,ok,fb,ans,tail){
    if(!/\btry\b/.test(code)||!/\bexcept\b/.test(code)){fb(ok?'Funciona con números, pero agregá try / except para cuando escriban letras.':'Se rompió: envolvé el código con try: y except ValueError:',0);return}
    if(!ok){fb('Hay un error. Revisá la sangría dentro del try y del except.',0);return}
    const v=(ans[0]||'').trim();
    if(/^-?\d+$/.test(v)){tail.includes(String(parseInt(v,10)*2))?fb('El doble está bien. Ahora ejecutalo de nuevo y escribí una palabra.',0):fb(`El doble de ${v} es ${parseInt(v,10)*2}, y no aparece.`,0);return}
    if(!tail.trim()){fb('No se rompió, pero mostrá un aviso en el except.',0);return}
    fb('¡Atajado! Escribiste una palabra y el programa avisó en lugar de romperse.',1);mark('e_e1');
  },
  e_e2(code,out,ok,fb,ans,tail){
    if(!ok){fb('Se rompió. Si fue al dividir por cero, atajalo con except ZeroDivisionError: o preguntá antes if b == 0.',0);return}
    if(!/ZeroDivisionError|==\s*0\b/.test(code)){fb('Agregá un caso para cuando el segundo número es 0.',0);return}
    const a=parseFloat(ans[0]),b=parseFloat(ans[1]);if(isNaN(a)||isNaN(b)){fb('Ejecutalo y escribí dos números.',0);return}
    if(b===0){/cero|0/i.test(tail)?(fb('¡Bien! Dividiste por cero y el programa avisó en lugar de romperse.',1),mark('e_e2')):fb('Mostrá "No se puede dividir por cero".',0);return}
    const nums=(tail.match(/-?\d+(\.\d+)?/g)||[]).map(Number);
    nums.some(n=>Math.abs(n-a/b)<0.01)?(fb('¡Correcto! Ejecutalo de nuevo con 0 como segundo número para probar la protección.',1),mark('e_e2')):fb(`${a} / ${b} da ${+(a/b).toFixed(4)}, y no aparece.`,0);
  },
  e_e3(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Si se cortó por tiempo, ¿pusiste break cuando el número es válido?',0);return}
    if(!/\bwhile\b/.test(code)||!/\btry\b/.test(code)||!/\bbreak\b/.test(code)){fb('Usá while True, try, except ValueError y break.',0);return}
    const bad=ans.some(x=>!/^\s*-?\d+\s*$/.test(x)),last=(ans[ans.length-1]||'').trim();
    if(!bad){fb('Funciona con un número. Ahora ejecutalo y escribí primero una palabra para ver que vuelve a preguntar.',0);return}
    if(!/^-?\d+$/.test(last)||!tail.includes(last)){fb('Después de un dato válido, mostrá la edad.',0);return}
    fb(`¡Perfecto! Volvió a preguntar hasta recibir un número (${ans.length} intentos). Así se validan los datos en programas reales.`,1);mark('e_e3');
  },
  p_e1(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Revisá los : y la sangría del if / elif / else.',0);return}
    if(!/\bif\b/.test(code)||!/\b(elif|else)\b/.test(code)){fb('Usá if, elif y else para los tres casos.',0);return}
    if(!tail.trim()){fb('El programa no dijo nada después del intento.',0);return}
    fb('¡Etapa 1 lista! Ya compara. Ahora hagamos que se pueda jugar hasta ganar.',1);mark('p_e1');
  },
  p_e2(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. ¿El input está adentro del while (con sangría)?',0);return}
    if(!/\bwhile\b/.test(code)){fb('Agregá un while intento != secreto:',0);return}
    if(!/intentos\s*(\+=\s*1|=\s*intentos\s*\+\s*1)/.test(code)){fb('Sumá 1 a intentos en cada vuelta: intentos = intentos + 1',0);return}
    if(!tail.includes(String(ans.length))){fb(`Ganaste en ${ans.length} intentos, pero tu mensaje final no muestra ese número.`,0);return}
    fb(`¡Ganaste en ${ans.length} intentos! El juego ya funciona completo.`,1);mark('p_e2');
  },
  p_e3(code,out,ok,fb,ans,tail){
    if(!ok){fb('Hay un error. Si dice None, a pedir_intento le falta el return con el número.',0);return}
    if(!/\btry\b/.test(code)||!/\bexcept\b/.test(code)){fb('pedir_intento() tiene que usar try / except ValueError.',0);return}
    if(!ans.some(x=>!/^\s*-?\d+\s*$/.test(x))){fb('Funciona. Jugalo otra vez y escribí una palabra en algún intento para probar la validación.',0);return}
    if(!/ganaste/i.test(tail)){fb('Jugalo hasta ganar.',0);return}
    fb('¡Etapa 3 lista! Tu juego usa random, input, while, if, listas, funciones y manejo de errores. Falta la última: guardar el récord.',1);mark('p_e3');
  }
};
$$('.ed').forEach(ed=>{
  const ta=ed.querySelector('textarea'),out=ed.querySelector('.out'),btn=ed.querySelector('.run'),k=ed.dataset.k;
  const fbEl=ed.parentElement.querySelector('.fb');
  try{const d=localStorage.getItem('curso-py-c1-'+k);if(d!==null)ta.value=d}catch(e){}
  ta.addEventListener('input',()=>{try{localStorage.setItem('curso-py-c1-'+k,ta.value)}catch(e){}});
  ta.addEventListener('keydown',e=>{if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();const s=ta.selectionStart;ta.setRangeText('    ',s,ta.selectionEnd,'end')}});
  btn.addEventListener('click',async()=>{
    const fixed=ta.value.replace(/[“”«»]/g,'"').replace(/[‘’]/g,"'");if(fixed!==ta.value)ta.value=fixed;
    btn.disabled=true;out.className='out';out.textContent='Preparando Python…';
    let py;
    try{py=await ensurePy()}catch(e){out.className='out err';out.textContent='No se pudo cargar Python. Revisá tu conexión y probá de nuevo.';btn.disabled=false;return}
    let txt='',ok=true,ans=[],cut=0;
    const show=()=>{out.textContent=txt};
    out.textContent='';
    py.configure({output:t=>{txt+=t;show()},__future__:py.python3,execLimit:8000,inputfunTakesPrompt:false,nonreadopen:true,fileopen:vfsOpen,filewrite:vfsWrite,
      read:f=>{const F=py.builtinFiles&&py.builtinFiles.files[f];if(F===undefined)throw "File not found: '"+f+"'";return F},
      inputfun:()=>new Promise(res=>{
        const row=document.createElement('div');row.className='inrow';
        row.innerHTML='<input aria-label="Tu respuesta" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Escribí tu respuesta…"><button class="main">Enviar</button>';
        ed.appendChild(row);const inp=row.querySelector('input');try{inp.focus({preventScroll:true})}catch(e){}
        const send=()=>{const v=qfix(inp.value);row.remove();txt+=v+'\n';cut=txt.length;ans.push(v);show();py.execStart=new Date();res(v)};
        row.querySelector('button').addEventListener('click',send);
        inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();send()}});
      })});
    try{await py.misceval.asyncToPromise(()=>(py.builtins.FileNotFoundError=py.builtin.IOError,py.importMainWithBody('<stdin>',false,superFix(ta.value),true)))}catch(e){ok=false;txt+=(txt&&!txt.endsWith('\n')?'\n':'')+friendly(String(e))}
    out.className='out'+(ok?'':' err');out.textContent=txt.replace(/\n$/,'')||(ok?'(El programa corrió, pero no mostró nada)':'');
    if(CHECK[k]&&fbEl)CHECK[k](ta.value,ok?txt:'',ok,(m,good)=>{fbEl.textContent=m;fbEl.className='fb '+(good?'win':'err')},ans,ok?txt.slice(cut):'');
    btn.disabled=false;
  });
});
const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){ensurePy().catch(()=>{});io.disconnect()}},{rootMargin:'300px'});
io.observe($('#python'));io.observe($('#v-python'));io.observe($('#i-python'));['#d-python','#b-python','#l-python'].forEach(s=>io.observe($(s)));['#f-python','#t-python','#e-python','#p-construir','#a-python','#o-python','#m-python','#h-poli','#z-construir'].forEach(s=>io.observe($(s)));

/* ---------- Temario ---------- */
function renderTl(){
  const TL=['Instalar Python y VS Code','¿Qué es programar?','Variables y tipos de datos','Pedir datos al usuario','Decisiones: if / else','Repeticiones: bucles','Listas','Funciones','Textos y diccionarios','Manejo de errores','Archivos y librerías','Proyecto integrador','Clases y objetos','Métodos y encapsulamiento','Herencia y polimorfismo','Proyecto final con objetos'];
  $('#tl').innerHTML=TL.map((t,i)=>{const id='clase-'+i,L=LESS[id];
    if(!L)return `<li><b>${i}</b><div>${t}<small>Próximamente</small></div></li>`;
    const d=L.ck.filter(k=>store[k]).length;
    const s=id===cur?'Estás acá':d===L.ck.length?'Completada ✓':d?`${d} de ${L.ck.length} actividades`:'Disponible';
    return `<li class="${id===cur?'now':'open'}"><a href="#${id}"><b>${i}</b></a><a href="#${id}">${t}<small>${s}</small></a></li>`}).join('');
}

/* ---------- Clase 2: cajas 3D ---------- */
const TYPE={str:{c:'#ff8fa3',h:0xff8fa3,t:'texto (str)'},int:{c:'#8f7aa8',h:0x8f7aa8,t:'entero (int)'},float:{c:'#b9a3d6',h:0xb9a3d6,t:'decimal (float)'},bool:{c:'#f4eefa',h:0xf4eefa,t:'booleano (bool)'}};
const KW=['False','None','True','and','as','assert','async','await','break','class','continue','def','del','elif','else','except','finally','for','from','global','if','import','in','is','lambda','nonlocal','not','or','pass','raise','return','try','while','with','yield','print','input','type','str','int','float','bool'];
const stage2=$('#stage2');let s2=null,c2,r2,boxes=[],lines=[];
const qfix=s=>s.replace(/[“”«»]/g,'"').replace(/[‘’]/g,"'");
function checkName(n){
  if(!n)return 'Poné un nombre para la caja.';
  if(/\s/.test(n))return 'Los nombres no pueden tener espacios. Usá guion bajo: mi_edad.';
  if(/^\d/.test(n))return 'Un nombre no puede empezar con un número.';
  if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(n))return 'Usá letras sin tildes ni ñ, números y guion bajo (_).';
  if(KW.includes(n))return `"${n}" ya lo usa Python. Elegí otro nombre.`;
  return '';
}
function parseVal(raw){
  const s=qfix(raw).trim();
  if(!s)return{err:'Escribí un valor.'};
  if(s.length>=2&&/^(["']).*\1$/.test(s))return{type:'str',v:s};
  if(/^-?\d+$/.test(s))return{type:'int',v:s};
  if(/^-?\d*\.\d+$/.test(s))return{type:'float',v:s};
  if(s==='True'||s==='False')return{type:'bool',v:s};
  if(/^(true|false|verdadero|falso)$/i.test(s))return{err:'Los booleanos van con mayúscula y en inglés: True o False.'};
  if(/^-?\d+,\d+$/.test(s))return{err:'En Python los decimales van con punto, no con coma: '+s.replace(',','.')};
  if(/^["']|["']$/.test(s))return{err:'Faltan cerrar o abrir comillas. El texto va entre dos comillas iguales.'};
  return{err:`Si es texto, va entre comillas: "${s}". Sin comillas, Python cree que es el nombre de otra variable.`};
}
function tex(name,val,type){
  const cv=document.createElement('canvas');cv.width=320;cv.height=256;const g=cv.getContext('2d');
  g.fillStyle=TYPE[type].c;g.fillRect(0,0,320,256);g.fillStyle='#1a0f1f';g.textAlign='center';
  g.font='600 32px Inter, sans-serif';g.fillText(name.length>16?name.slice(0,15)+'…':name,160,52);
  const v=val.length>14?val.slice(0,13)+'…':val;g.font='700 '+(v.length>8?36:56)+'px "JetBrains Mono", monospace';g.fillText(v,160,148);
  g.font='500 24px Inter, sans-serif';g.fillText(TYPE[type].t,160,224);
  g.fillRect(40,72,240,3);
  return new THREE.CanvasTexture(cv);
}
function boxMats(name,val,type){
  const side=new THREE.MeshLambertMaterial({color:TYPE[type].h}),dark=new THREE.MeshLambertMaterial({color:new THREE.Color(TYPE[type].h).multiplyScalar(0.7)});
  return [side,side,dark,dark,new THREE.MeshLambertMaterial({map:tex(name,val,type)}),side];
}
const slot=i=>[(i%3-1)*1.55,0.48,-Math.floor(i/3)*1.45];
if(has3D){try{
  s2=new THREE.Scene();c2=new THREE.PerspectiveCamera(40,1.4,0.1,100);c2.position.set(0,3.4,6.4);c2.lookAt(0,0.4,-0.6);
  r2=new VRen();r2.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  stage2.textContent='';stage2.appendChild(r2.domElement);
  s2.add(new THREE.HemisphereLight(0xffffff,0x3a2347,0.9));const d2=new THREE.DirectionalLight(0xffffff,0.6);d2.position.set(-3,6,5);s2.add(d2);
  const fl=new THREE.Mesh(new THREE.BoxGeometry(5.4,0.12,3.6),new THREE.MeshLambertMaterial({color:0x31203d}));fl.position.set(0,-0.06,-0.75);s2.add(fl);
  const sz=()=>{const w=stage2.clientWidth||320,h=Math.round(Math.max(250,Math.min(w*0.7,470)));r2.setSize(w,h);c2.aspect=w/h;c2.updateProjectionMatrix()};
  const ro2=new ResizeObserver(sz);ro2.observe(stage2);sz();
  const loop2=t=>{if(cur==='clase-2'){boxes.forEach((b,i)=>{b.m.rotation.y=Math.sin(t/1400+i)*0.06});r2.render(s2,c2)}requestAnimationFrame(loop2)};
  requestAnimationFrame(loop2);
}catch(e){s2=null;stage2.textContent='Tu navegador no pudo mostrar el 3D, pero el código de abajo funciona igual.'}}
else stage2.textContent='No se pudo cargar el mundo 3D. Revisá tu conexión y recargá.';
const vgeo=has3D&&s2?new THREE.BoxGeometry(1.25,0.96,0.9):null;
function vmsg(t,c){const m=$('#vmsg');m.textContent=t;m.className='msg'+(c?' '+c:'')}
function renderCode(){$('#vcode').textContent=lines.length?lines.slice(-10).join('\n'):'# Acá aparece tu código en Python'}
async function saveVar(name,val,type,user){
  let b=boxes.find(x=>x.name===name);lines.push(`${name} = ${val}`);renderCode();
  if(b){
    const old=b.val;b.val=val;b.type=type;
    if(b.m){b.m.material=boxMats(name,val,type);await tween(380,k=>{const s=1+Math.sin(k*Math.PI)*0.18;b.m.scale.set(s,s,s)})}
    if(user)vmsg(`La caja ${name} ya existía: se tiró ${old} y ahora guarda ${val}.`,'win');
  }else{
    if(boxes.length>=6){lines.pop();renderCode();vmsg('Ya hay 6 cajas. Tocá Vaciar para empezar de nuevo, o cambiá el valor de una que ya existe.','err');return}
    b={name,val,type,m:null};
    if(s2){b.m=new THREE.Mesh(vgeo,boxMats(name,val,type));const[x,y,z]=slot(boxes.length);b.m.position.set(x,3.2,z);s2.add(b.m);
      boxes.push(b);await tween(520,k=>{b.m.position.y=3.2-(3.2-y)*k})}else boxes.push(b);
    if(user)vmsg(`¡Listo! Creaste la caja ${name} con un valor de tipo ${TYPE[type].t}.`,'win');
  }
  if(user)mark('v_caja');
}
$('#vsave').addEventListener('click',()=>{
  const n=$('#vn').value.trim(),e=checkName(n);if(e){vmsg(e,'err');return}
  const p=parseVal($('#vv').value);if(p.err){vmsg(p.err,'err');return}
  $('#vv').value=p.v;saveVar(n,p.v,p.type,true);
});
['vn','vv'].forEach(id=>$('#'+id).addEventListener('keydown',e=>{if(e.key==='Enter')$('#vsave').click()}));
$('#vclear').addEventListener('click',()=>{boxes.forEach(b=>b.m&&s2.remove(b.m));boxes=[];lines=[];renderCode();vmsg('Cajas vacías. Creá una nueva.')});
const EXS=[['puntos','0'],['precio','99.9'],['activo','True'],['edad','21'],['nombre','"Luz"'],['ciudad','Rosario']];
$('#vchips').innerHTML=EXS.map(([n,v],i)=>`<button data-x="${i}">${n} = ${v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}</button>`).join('');
$('#vchips').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const[n,v]=EXS[+b.dataset.x];$('#vn').value=n;$('#vv').value=v;$('#vsave').click()});
saveVar('nombre','"Ana"','str',false);saveVar('edad','20','int',false);renderCode();

/* ---------- Clase 2: paso a paso ---------- */
const TCODE=['puntos = 0','puntos = puntos + 10','puntos = puntos + 5','print(puntos)'];
const TR=[{v:'0',n:'Se crea la caja puntos y se guarda un 0 adentro.'},
  {v:'10',n:'Primero Python resuelve la derecha: puntos + 10 → 0 + 10 → 10. Después guarda el 10 en puntos. El 0 se pierde.'},
  {v:'15',n:'Otra vez: 10 + 5 → 15, y lo guarda en la misma caja.'},
  {v:'15',o:'15',n:'print muestra en pantalla lo que hay en la caja. Así funcionan los puntajes de los juegos.'}];
let tstep=-1;
function renderTr(){
  $('#tlines').innerHTML=TCODE.map((l,i)=>`<div class="${i===tstep?'on':i<tstep?'past':''}">${l}</div>`).join('');
  const s=TR[tstep];
  $('#tmem').innerHTML=s?`<div class="var"><span>puntos</span><b class="pop">${s.v}</b></div>`:'<div class="var" style="opacity:.4"><span>(vacía)</span></div>';
  $('#tout').textContent=tstep>=3?'15':'';
  $('#tnote').textContent=s?s.n:'Todavía no se ejecutó ninguna línea.';
  $('#tnext').textContent=tstep>=TR.length-1?'Terminó ✓':'Siguiente paso ▶';$('#tnext').disabled=tstep>=TR.length-1;
}
$('#tnext').addEventListener('click',()=>{if(tstep<TR.length-1)tstep++;renderTr();if(tstep===TR.length-1)mark('v_traza')});
$('#treset').addEventListener('click',()=>{tstep=-1;renderTr()});
renderTr();

/* ---------- Clase 2: tipos ---------- */
const QZ=[['"Hola"','str',''],['42','int',''],['3.14','float',''],['True','bool',''],['"42"','str','Tiene comillas: es texto, aunque adentro haya un número.'],['-7','int','Los negativos también son enteros.'],['0.5','float',''],['"True"','str','Con comillas deja de ser booleano: es la palabra True como texto.'],['10.0','float','Tiene punto decimal, así que es float aunque valga lo mismo que 10.']];
const qok={};
function renderQz(){$('#quiz').innerHTML=QZ.map(([v],i)=>`<div class="qrow" id="q${i}"><code>${v.replace(/"/g,'&quot;')}</code>${['str','int','float','bool'].map(t=>`<button data-q="${i}" data-t="${t}">${t}</button>`).join('')}<small></small></div>`).join('')}
$('#quiz').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const i=+b.dataset.q,[v,t,why]=QZ[i],row=$('#q'+i),good=b.dataset.t===t;
  row.className='qrow '+(good?'good':'nope');row.querySelector('small').textContent=good?('✓ '+(why||'Correcto.')):'✗ No es '+b.dataset.t+'. Probá otra vez.';
  if(good)qok[i]=1;const n=Object.keys(qok).length,f=$('#qfb');
  if(n===QZ.length){f.textContent='¡Todos bien! Ya sabés reconocer los cuatro tipos básicos.';f.className='fb win';mark('v_tipos')}else{f.textContent=`${n} de ${QZ.length} correctas.`;f.className='fb'}});
renderQz();

/* ---------- Clase 2: operaciones ---------- */
const OPS=[['+','suma','7 + 2','9'],['-','resta','7 - 2','5'],['*','multiplicación','7 * 2','14'],['/','división','7 / 2','3.5'],['//','división entera','7 // 2','3'],['%','resto','7 % 2','1'],['**','potencia','7 ** 2','49']];
$('#ops').innerHTML=OPS.map(([o,n,e,r])=>`<div><b>${o}</b> ${n}<code>${e}</code>da ${r}</div>`).join('');

/* ---------- Clase 3: máquina 3D ---------- */
const PROGS=[
  {t:'Saludar',p:'¿Cómo te llamás? ',d:'Ana',code:['nombre = input("¿Cómo te llamás? ")','saludo = "Hola, " + nombre','print(saludo)'],
   f:v=>({out:'Hola, '+v,label:'Hola, '+v,type:'str'})},
  {t:'Doble',p:'Decime un número: ',d:'21',code:['texto = input("Decime un número: ")','numero = int(texto)','print(numero * 2)'],
   f:v=>/^\s*-?\d+\s*$/.test(v)?{out:String(parseInt(v,10)*2),label:String(parseInt(v,10)*2),type:'int'}:{err:`int() no puede convertir "${v}" en un número entero, así que el programa se corta con un error (ValueError). La máquina no adivina: necesita un número.`}},
  {t:'En 10 años',p:'¿Cuántos años tenés? ',d:'20',code:['edad = int(input("¿Cuántos años tenés? "))','futuro = edad + 10','print("En 10 años vas a tener", futuro)'],
   f:v=>/^\s*\d+\s*$/.test(v)?{out:'En 10 años vas a tener '+(parseInt(v,10)+10),label:String(parseInt(v,10)+10),type:'int'}:{err:`"${v}" no es un número entero, así que int() da error (ValueError).`}}
];
const stage3=$('#stage3');let s3=null,c3,r3,mach=null,lamp=null,mfront=null,cubes=[],mcur=0,mbusy=false;
function ctex(big,small,bg){
  const cv=document.createElement('canvas');cv.width=256;cv.height=256;const g=cv.getContext('2d');
  g.fillStyle=bg;g.fillRect(0,0,256,256);g.fillStyle='#1a0f1f';g.textAlign='center';
  const b=big.length>12?big.slice(0,11)+'…':big;g.font='700 '+(b.length>7?30:b.length>4?44:60)+'px "JetBrains Mono", monospace';g.fillText(b,128,138);
  g.font='500 24px Inter, sans-serif';g.fillText(small,128,214);return new THREE.CanvasTexture(cv);
}
function mkCube(big,small,hex,css){
  const side=new THREE.MeshLambertMaterial({color:hex});
  const m=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.72,0.72),[side,side,side,side,new THREE.MeshLambertMaterial({map:ctex(big,small,css)}),side]);
  s3.add(m);cubes.push(m);return m;
}
function machTex(title){
  const cv=document.createElement('canvas');cv.width=320;cv.height=280;const g=cv.getContext('2d');
  g.fillStyle='#8f7aa8';g.fillRect(0,0,320,280);g.fillStyle='#2c1b35';g.fillRect(24,60,272,150);
  g.fillStyle='#ff8fa3';g.font='700 40px "Inter Tight", Inter, sans-serif';g.textAlign='center';g.fillText(title,160,150);
  g.fillStyle='#1a0f1f';g.font='600 26px Inter, sans-serif';g.fillText('programa',160,42);return new THREE.CanvasTexture(cv);
}
if(has3D){try{
  s3=new THREE.Scene();c3=new THREE.PerspectiveCamera(40,1.4,0.1,100);c3.position.set(0,3.1,7.2);c3.lookAt(0,0.6,0);
  r3=new VRen();r3.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  stage3.textContent='';stage3.appendChild(r3.domElement);
  s3.add(new THREE.HemisphereLight(0xffffff,0x3a2347,0.9));const d3=new THREE.DirectionalLight(0xffffff,0.6);d3.position.set(2,6,5);s3.add(d3);
  const belt=new THREE.Mesh(new THREE.BoxGeometry(8,0.16,1),new THREE.MeshLambertMaterial({color:0x2a1a33}));belt.position.y=0.08;s3.add(belt);
  const rg=new THREE.CylinderGeometry(0.06,0.06,1.02,10),rm=new THREE.MeshLambertMaterial({color:0x4a3456});
  for(let x=-3.8;x<=3.8;x+=0.5){const r=new THREE.Mesh(rg,rm);r.rotation.x=Math.PI/2;r.position.set(x,0.17,0);s3.add(r)}
  const body=new THREE.MeshLambertMaterial({color:0x8f7aa8});
  mfront=new THREE.MeshLambertMaterial({map:machTex(PROGS[0].t)});
  mach=new THREE.Mesh(new THREE.BoxGeometry(1.9,1.7,1.4),[body,body,body,body,mfront,body]);mach.position.y=1.0;s3.add(mach);
  const hole=new THREE.MeshLambertMaterial({color:0x120a16});
  [-0.96,0.96].forEach(x=>{const h=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.86,0.9),hole);h.position.set(x,0.6,0);s3.add(h)});
  lamp=new THREE.Mesh(new THREE.SphereGeometry(0.16,16,16),new THREE.MeshLambertMaterial({color:0xff8fa3,emissive:0x000000}));lamp.position.set(0,2.0,0);s3.add(lamp);
  const sz=()=>{const w=stage3.clientWidth||320,h=Math.round(Math.max(240,Math.min(w*0.62,440)));r3.setSize(w,h);c3.aspect=w/h;c3.updateProjectionMatrix()};
  const ro3=new ResizeObserver(sz);ro3.observe(stage3);sz();
  const loop3=()=>{if(cur==='clase-3')r3.render(s3,c3);requestAnimationFrame(loop3)};requestAnimationFrame(loop3);
}catch(e){s3=null;stage3.textContent='Tu navegador no pudo mostrar el 3D, pero la máquina funciona igual con el panel.'}}
else stage3.textContent='No se pudo cargar el mundo 3D. Revisá tu conexión y recargá.';
function mmsg(t,c){const m=$('#mmsg');m.textContent=t;m.className='msg'+(c?' '+c:'')}
function setFlow(i){$$('#mflow div').forEach((d,j)=>d.classList.toggle('on',j===i))}
function hlCode(i){$('#mcode').innerHTML=PROGS[mcur].code.map((l,j)=>`<div class="${j===i?'on':''}">${l.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</div>`).join('')}
function clearCubes(){if(s3)cubes.forEach(c=>s3.remove(c));cubes=[]}
function pickProg(i){
  mcur=i;const P=PROGS[i];$('#mprompt').textContent='La máquina pregunta: '+P.p.trim();$('#min').value=P.d;
  $('#mtabs').innerHTML=PROGS.map((p,j)=>`<button data-m="${j}" aria-pressed="${j===i}">${p.t}${store['i_m'+j]?' ✓':''}</button>`).join('');
  hlCode(-1);setFlow(-1);clearCubes();mmsg('');
  if(mfront){mfront.map=machTex(P.t);mfront.needsUpdate=true}
}
async function msend(){
  if(mbusy)return;const P=PROGS[mcur],v=qfix($('#min').value);
  if(!v.trim()){mmsg('Escribí una respuesta para la máquina.','err');return}
  mbusy=true;$('#msend').disabled=true;clearCubes();
  setFlow(0);hlCode(0);mmsg(`Entrada: input() guarda "${v}" como texto (str).`);
  if(s3){const c=mkCube('"'+v+'"','texto',0xff8fa3,'#ff8fa3');c.position.set(-3.4,0.53,0);
    await tween(900,k=>{c.position.x=-3.4+2.5*k});await tween(280,k=>{c.position.x=-0.9+0.9*k;const s=1-0.8*k;c.scale.set(s,s,s)});s3.remove(c)}else await wait(700);
  const r=P.f(v);setFlow(1);hlCode(1);
  if(lamp)lamp.material.emissive.setHex(0xc2405a);
  if(mach)await tween(750,k=>{mach.position.x=Math.sin(k*50)*0.035*(1-k)});else await wait(600);
  if(lamp)lamp.material.emissive.setHex(0x000000);
  if(r.err){
    hlCode(1);setFlow(-1);
    if(s3){const c=mkCube('Error','ValueError',0xffb4a2,'#ffb4a2');c.position.set(0.9,0.53,0);c.scale.set(0.3,0.3,0.3);
      await tween(500,k=>{const s=0.3+0.7*k;c.scale.set(s,s,s);c.position.x=0.9+0.6*k;c.rotation.z=-k*0.5})}
    mmsg(r.err,'err');
  }else{
    setFlow(2);hlCode(2);
    if(s3){const T=TYPE[r.type];const c=mkCube(r.label,T.t.split(' ')[0],T.h,T.c);c.position.set(0.9,0.53,0);c.scale.set(0.2,0.2,0.2);
      await tween(300,k=>{const s=0.2+0.8*k;c.scale.set(s,s,s)});await tween(800,k=>{c.position.x=0.9+2.3*k})}
    mmsg('Salida: '+r.out,'win');
    if(!store['i_m'+mcur]){store['i_m'+mcur]=1;save()}
    pickTabsOnly();
    if(store.i_m0&&store.i_m1&&store.i_m2)mark('i_maq');
  }
  mbusy=false;$('#msend').disabled=false;
}
function pickTabsOnly(){$('#mtabs').innerHTML=PROGS.map((p,j)=>`<button data-m="${j}" aria-pressed="${j===mcur}">${p.t}${store['i_m'+j]?' ✓':''}</button>`).join('')}
$('#mtabs').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b||mbusy)return;pickProg(+b.dataset.m)});
$('#msend').addEventListener('click',msend);
$('#min').addEventListener('keydown',e=>{if(e.key==='Enter')msend()});
pickProg(0);

/* ---------- Clase 3: texto → número ---------- */
const cseen={};
function conv(user){
  const v=qfix($('#cin').value),isInt=/^\s*-?\d+\s*$/.test(v),n=parseInt(v,10);
  $('#cv0').textContent=v||'(nada)';$('#cv1').textContent='"'+v+'"';
  $('#cv2b').className='st '+(isInt?'good':'bad');$('#cv2').textContent=isInt?String(n):'ValueError';
  $('#cv2s').textContent=isInt?'Convertido · int':'int() no puede convertirlo';
  $('#s1q').textContent=`"${v}" + 1`;$('#s1').textContent='TypeError: texto + número no se puede';
  $('#s2q').textContent=isInt?`${n} + 1`:`int("${v}") + 1`;
  const s2=$('#s2');s2.textContent=isInt?String(n+1):'ValueError: no es un entero';s2.className=isInt?'k':'e';
  if(!user)return;if(v.trim())cseen[isInt?'n':'w']=1;
  const f=$('#cfb');
  if(cseen.n&&cseen.w){f.textContent='¡Eso es! Con un número, int() funciona; con una palabra, falla. Por eso conviene que el mensaje de input() diga qué tipo de dato esperás.';f.className='fb win';mark('i_conv')}
  else{f.textContent=cseen.n?'Bien. Ahora probá con una palabra, como veinte.':'Ahora probá con un número, como 35.';f.className='fb'}
}
$('#cin').addEventListener('input',()=>conv(true));conv(false);

/* ---------- Clase 3: entrada, proceso, salida ---------- */
const EPS=[['El precio del producto','E','Es un dato que hay que pedir: entrada.'],['El porcentaje de descuento','E','También lo escribe la persona: entrada.'],['Calcular cuánto se descuenta','P','Es una cuenta con los datos: proceso.'],['Restar el descuento al precio','P','Otra cuenta: proceso.'],['Mostrar el precio final','S','Es lo que se ve con print: salida.']];
const EN={E:'Entrada',P:'Proceso',S:'Salida'},eok={};
$('#epsq').innerHTML=EPS.map(([v],i)=>`<div class="qrow" id="ep${i}"><span style="flex:1 1 200px">${v}</span>${['E','P','S'].map(t=>`<button data-e="${i}" data-t="${t}" style="font-family:Inter,sans-serif">${EN[t]}</button>`).join('')}<small></small></div>`).join('');
$('#epsfb').insertAdjacentHTML('afterend','<pre class="code" id="epscode" hidden style="margin-top:16px"></pre>');
$('#epscode').textContent='# Entrada\nprecio = float(input("Precio: "))\ndescuento = float(input("Descuento (%): "))\n\n# Proceso\nrebaja = precio * descuento / 100\nfinal = precio - rebaja\n\n# Salida\nprint("Precio final:", final)';
$('#epsq').addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(!b)return;const i=+b.dataset.e,[,t,why]=EPS[i],row=$('#ep'+i),good=b.dataset.t===t;
  row.className='qrow '+(good?'good':'nope');row.querySelector('small').textContent=good?'✓ '+why:'✗ No es '+EN[b.dataset.t].toLowerCase()+'. Pensá: ¿se pide, se calcula o se muestra?';
  if(good)eok[i]=1;const n=Object.keys(eok).length,f=$('#epsfb');
  if(n===EPS.length){f.textContent='¡Perfecto! Así queda ese problema convertido en programa:';f.className='fb win';$('#epscode').hidden=false;mark('i_eps')}else{f.textContent=`${n} de ${EPS.length} correctas.`;f.className='fb'}});

/* ---------- Utilidades 3D compartidas ---------- */
function mk3D(el,lesson,pos,look,hf,fit){
  if(!has3D){el.textContent='No se pudo cargar el mundo 3D. Revisá tu conexión y recargá.';return null}
  try{
    const sc=new THREE.Scene(),cm=new THREE.PerspectiveCamera(40,1.4,0.1,100);cm.position.set(pos[0],pos[1],pos[2]);cm.lookAt(look[0],look[1],look[2]);
    const rn=new VRen();rn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    el.textContent='';el.appendChild(rn.domElement);
    sc.add(new THREE.HemisphereLight(0xffffff,0x3a2347,0.9));const dl=new THREE.DirectionalLight(0xffffff,0.6);dl.position.set(2,6,5);sc.add(dl);
    /* fit: media anchura de la escena que siempre tiene que entrar; en pantallas angostas la cámara se aleja */
    const L=new THREE.Vector3(look[0],look[1],look[2]),dir=new THREE.Vector3(pos[0],pos[1],pos[2]).sub(L),d0=dir.length();dir.normalize();
    const sz=()=>{const w=el.clientWidth||320,h=Math.round(Math.max(240,Math.min(w*hf,440)));rn.setSize(w,h);cm.aspect=w/h;
      if(fit){const d=Math.max(d0,fit/(Math.tan(cm.fov*Math.PI/360)*cm.aspect));cm.position.copy(L).addScaledVector(dir,d);cm.lookAt(L)}
      cm.updateProjectionMatrix()};
    const roX=new ResizeObserver(sz);roX.observe(el);sz();
    const W={sc,cm,rn,tick:null};
    const lp=t=>{if(cur===lesson){if(W.tick)W.tick(t);rn.render(sc,cm)}requestAnimationFrame(lp)};requestAnimationFrame(lp);
    return W;
  }catch(e){el.textContent='Tu navegador no pudo mostrar el 3D, pero todo lo demás funciona.';return null}
}
function wtex(text,bg,fg,w,h){
  w=w||512;h=h||128;const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');
  if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}g.fillStyle=fg||'#fff';g.textAlign='center';g.textBaseline='middle';
  let fs=Math.round(h*0.42);do{g.font='600 '+fs+'px "JetBrains Mono", monospace';fs-=2}while(g.measureText(text).width>w-24&&fs>12);
  g.fillText(text,w/2,h/2);return new THREE.CanvasTexture(cv);
}
function label(W,text,bg,fg,wd,ht,x,y,z){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(wd,ht),new THREE.MeshBasicMaterial({map:wtex(text,bg,fg,512,Math.round(512*ht/wd)),transparent:true}));
  m.position.set(x,y,z);W.sc.add(m);return m;
}
function relabel(m,text,bg,fg){const p=m.geometry.parameters;m.material.map=wtex(text,bg,fg,512,Math.round(512*p.height/p.width));m.material.needsUpdate=true}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function hlLines(el,code,i){el.innerHTML=code.map((l,j)=>`<div class="${j===i?'on':''}">${esc(l)}</div>`).join('')}
function setMsg2(el,t,c){el.textContent=t;el.className='msg'+(c?' '+c:'')}
function quizRows(el,rows,opts,onGood){
  const ok={};
  /* Si cada pregunta trae sus propias opciones, se mezclan para que la correcta no quede siempre en el mismo lugar */
  const fixedSet=rows.every(r=>Array.isArray(r[1])&&r[1].join('|')===(Array.isArray(rows[0][1])?rows[0][1].join('|'):''));
  if(!fixedSet)rows=rows.map(r=>{if(!Array.isArray(r[1]))return r;const o=r[1].slice();
    for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
    if(o.length>1&&o[0]===r[2]&&r[1][0]===r[2]){const j=1+Math.floor(Math.random()*(o.length-1));[o[0],o[j]]=[o[j],o[0]]}
    return [r[0],o,r[2],r[3]]});
  el.innerHTML=rows.map((r,i)=>`<div class="qrow" id="${el.id}-${i}"><code>${esc(r[0])}</code>${(Array.isArray(r[1])?r[1]:opts).map(o=>`<button data-i="${i}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}<small></small></div>`).join('');
  el.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;const i=+b.dataset.i,r=rows[i],good=b.dataset.o===r[2],row=document.getElementById(el.id+'-'+i);
    row.className='qrow '+(good?'good':'nope');row.querySelector('small').textContent=good?'✓ '+(r[3]||'Correcto.'):'✗ No. Probá otra vez.';
    if(good)ok[i]=1;onGood(Object.keys(ok).length,rows.length)});
}

/* ---------- Clase 4: decisiones ---------- */
const DP=[
  {t:'Mayor de edad',p:'¿Cuántos años tenés?',d:'20',k:'int',c:'edad >= 18',ev:v=>v>=18,y:'Podés entrar',n:'Todavía no podés entrar',
   code:['edad = int(input("¿Cuántos años tenés? "))','if edad >= 18:','    print("Podés entrar")','else:','    print("Todavía no podés entrar")']},
  {t:'Aprobado',p:'¿Qué nota sacaste?',d:'7',k:'float',c:'nota >= 6',ev:v=>v>=6,y:'Aprobaste',n:'Desaprobaste',
   code:['nota = float(input("¿Qué nota sacaste? "))','if nota >= 6:','    print("Aprobaste")','else:','    print("Desaprobaste")']},
  {t:'Contraseña',p:'Escribí la contraseña',d:'hola',k:'str',c:'clave == "python123"',ev:v=>v==='python123',y:'Acceso permitido',n:'Contraseña incorrecta',
   code:['clave = input("Contraseña: ")','if clave == "python123":','    print("Acceso permitido")','else:','    print("Contraseña incorrecta")']}
];
function signTex(top,msg,col){
  const cv=document.createElement('canvas');cv.width=512;cv.height=200;const g=cv.getContext('2d');
  g.fillStyle='#1a0f1f';g.fillRect(0,0,512,200);g.strokeStyle=col;g.lineWidth=10;g.strokeRect(5,5,502,190);
  g.textAlign='center';g.textBaseline='middle';
  g.fillStyle=col;g.font='700 46px "JetBrains Mono", monospace';g.fillText(top,256,msg?62:100);
  if(msg){let fs=40;do{g.font='600 '+fs+'px Inter, sans-serif';fs-=2}while(g.measureText(msg).width>470&&fs>16);g.fillStyle='#ffffff';g.fillText(msg,256,138)}
  return new THREE.CanvasTexture(cv);
}
const W4=mk3D($('#stage4'),'clase-4',[0,2.3,7.2],[0,1.35,0],0.68,3.6);
let dcur=0,dbusy=false,ball=null,diam=null,cLab=null,yLab=null,nLab=null;const dseen={};
if(W4){
  const padG=new THREE.BoxGeometry(2,0.3,1.3);
  const pY=new THREE.Mesh(padG,new THREE.MeshLambertMaterial({color:0x9be7c4}));pY.position.set(-2.3,0.15,0);W4.sc.add(pY);
  const pN=new THREE.Mesh(padG,new THREE.MeshLambertMaterial({color:0xffb4a2}));pN.position.set(2.3,0.15,0);W4.sc.add(pN);
  diam=new THREE.Mesh(new THREE.OctahedronGeometry(0.75),new THREE.MeshLambertMaterial({color:0x8f7aa8,emissive:0x000000}));diam.scale.set(1.9,1,0.45);diam.position.set(0,2.0,0);W4.sc.add(diam);
  cLab=label(W4,'edad >= 18',null,'#ffffff',2.4,0.42,0,2.0,0.4);
  yLab=new THREE.Mesh(new THREE.PlaneGeometry(2.3,0.9),new THREE.MeshBasicMaterial({map:signTex('True → if','',  '#9be7c4')}));yLab.position.set(-2.3,1.05,-0.62);W4.sc.add(yLab);
  nLab=new THREE.Mesh(new THREE.PlaneGeometry(2.3,0.9),new THREE.MeshBasicMaterial({map:signTex('False → else','','#ffb4a2')}));nLab.position.set(2.3,1.05,-0.62);W4.sc.add(nLab);
  [-2.3,2.3].forEach(x=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.7),new THREE.MeshLambertMaterial({color:0x4a3456}));p.position.set(x,0.45,-0.64);W4.sc.add(p)});
  ball=new THREE.Mesh(new THREE.SphereGeometry(0.24,24,24),new THREE.MeshLambertMaterial({color:0xff8fa3,emissive:0x3a0f18}));ball.position.set(0,3.7,0);W4.sc.add(ball);
}
function dPick(i){
  dcur=i;const P=DP[i];$('#dtabs').innerHTML=DP.map((p,j)=>`<button data-d="${j}" aria-pressed="${j===i}">${p.t}</button>`).join('');
  hlLines($('#dcode'),P.code,-1);$('#dprompt').textContent='La pregunta: '+P.p;$('#din').value=P.d;setMsg2($('#dmsg'),'');
  if(W4){relabel(cLab,P.c,null,'#ffffff');yLab.material.map=signTex('True → if',P.y,'#9be7c4');yLab.material.needsUpdate=true;nLab.material.map=signTex('False → else',P.n,'#ffb4a2');nLab.material.needsUpdate=true;ball.position.set(0,3.7,0);ball.visible=true}
}
async function dRun(){
  if(dbusy)return;const P=DP[dcur],raw=qfix($('#din').value).trim();let v,shown;
  if(P.k==='str'){v=raw;shown='"'+raw+'"'}
  else{const s=raw.replace(',','.');if(P.k==='int'?!/^-?\d+$/.test(s):!/^-?\d+(\.\d+)?$/.test(s)){setMsg2($('#dmsg'),P.k==='int'?'Escribí un número entero, por ejemplo 16.':'Escribí un número, por ejemplo 7 o 5.5.','err');return}v=Number(s);shown=String(v)}
  dbusy=true;$('#dsend').disabled=true;const res=P.ev(v);
  hlLines($('#dcode'),P.code,0);setMsg2($('#dmsg'),'Se guarda el dato…');
  if(W4){relabel(cLab,P.c,null,'#ffffff');ball.position.set(0,3.7,0);await tween(450,k=>{ball.position.y=3.7-0.9*k})}else await wait(400);
  hlLines($('#dcode'),P.code,1);
  const cond=P.c.replace(/^\w+/,shown)+' → '+(res?'True':'False');
  setMsg2($('#dmsg'),'Se evalúa la condición: '+cond);
  if(W4){relabel(cLab,cond,null,res?'#9be7c4':'#ffb4a2');diam.material.emissive.setHex(res?0x2d5a48:0x6a2c22);await wait(700);diam.material.emissive.setHex(0)}else await wait(600);
  hlLines($('#dcode'),P.code,res?2:4);
  if(W4){const dx=res?-2.3:2.3;await tween(700,k=>{ball.position.x=dx*k;ball.position.y=2.8+(0.55-2.8)*k+Math.sin(k*Math.PI)*0.7})}
  setMsg2($('#dmsg'),`Fue por el ${res?'if (True)':'else (False)'} y mostró: ${res?P.y:P.n}`,'win');
  dseen[res]=1;
  if(dseen.true&&dseen.false)mark('d_cam');else $('#dmsg').textContent+='. Ahora probá un valor que vaya por el otro camino.';
  dbusy=false;$('#dsend').disabled=false;
}
$('#dtabs').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b||dbusy)return;dPick(+b.dataset.d)});
$('#dsend').addEventListener('click',dRun);$('#din').addEventListener('keydown',e=>{if(e.key==='Enter')dRun()});
dPick(0);

quizRows($('#cmpq'),[['5 > 3',0,'True',''],['2 == 2.0',0,'True','Para Python, 2 y 2.0 valen lo mismo.'],['"hola" == "Hola"',0,'False','Las mayúsculas importan: no es el mismo texto.'],['10 <= 9',0,'False','10 no es menor ni igual a 9.'],['7 != 7',0,'False','7 es igual a 7, así que "distinto" es falso.'],['18 >= 18',0,'True','>= incluye el igual.'],['"a" != "b"',0,'True','Son textos distintos.']],['True','False'],
  (n,t)=>{const f=$('#cmpfb');if(n===t){f.textContent='¡Todas bien! Ya sabés leer condiciones como Python.';f.className='fb win';mark('d_cmp')}else{f.textContent=`${n} de ${t} correctas.`;f.className='fb'}});

const LAD=[['if nota >= 9:','"Excelente"',9],['elif nota >= 6:','"Aprobado"',6],['elif nota >= 4:','"Recuperatorio"',4],['else:','"Desaprobado"',-1]];
const lseen={};
function ladder(user){
  const n=+$('#nrng').value,b=LAD.findIndex(r=>n>=r[2]);$('#nval').textContent=n;
  $('#ladder').innerHTML=LAD.map((r,i)=>`<div class="${i===b?'on':''}"><span>${esc(r[0])}</span><span>print(${esc(r[1])})</span></div>`).join('');
  if(user){lseen[b]=1;if(Object.keys(lseen).length===4)mark('d_elif')}
}
$('#nrng').addEventListener('input',()=>ladder(true));ladder(false);

/* ---------- Clase 5: bucles ---------- */
const W5=mk3D($('#stage5'),'clase-5',[0,3.2,10],[0,2.4,0],0.72,1.9);
let bmode=0,bbusy=false,blocks=[],bstar=null;const bseen={};
function blkTex(t,bg){const cv=document.createElement('canvas');cv.width=448;cv.height=144;const g=cv.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,448,144);g.fillStyle='#1a0f1f';g.font='700 64px "JetBrains Mono", monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(t,224,76);return new THREE.CanvasTexture(cv)}
if(W5){
  const base=new THREE.Mesh(new THREE.BoxGeometry(3,0.2,2),new THREE.MeshLambertMaterial({color:0x31203d}));base.position.y=-0.1;W5.sc.add(base);
  const sh=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?0.13:0.32,a=i*Math.PI/5+Math.PI/2;const px=Math.cos(a)*r,py=Math.sin(a)*r;i?sh.lineTo(px,py):sh.moveTo(px,py)}
  const sg5=new THREE.ExtrudeGeometry(sh,{depth:0.1,bevelEnabled:false});sg5.center();
  bstar=new THREE.Mesh(sg5,new THREE.MeshLambertMaterial({color:0xff8fa3,emissive:0x8a2c40}));bstar.visible=false;W5.sc.add(bstar);
  W5.tick=t=>{if(bstar.visible)bstar.rotation.y=t/600};
}
const bY=k=>0.24+k*0.47;
function bCode(){const N=+$('#brng').value;return bmode===0?[`for i in range(${N}):`,'    apilar_bloque(i)','print("Torre terminada")']:['altura = 0',`while altura < ${N}:`,'    apilar_bloque()','    altura = altura + 1','print("¡Llegué a la estrella!")']}
function bSetup(){
  const N=+$('#brng').value;$$('#btabs button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.b===bmode)));
  $('#blab').textContent=bmode===0?`Cantidad de vueltas: ${N}`:`Altura de la estrella: ${N} bloques`;
  $('#bvar').textContent=bmode===0?'i =':'altura =';$('#bcnt').textContent='–';$('#bcond').textContent='';
  hlLines($('#bcode'),bCode(),-1);
  if(bstar){bstar.visible=bmode===1;bstar.position.set(0,bY(N)+0.15,0)}
}
function bClear(){if(W5)blocks.forEach(b=>W5.sc.remove(b));blocks=[]}
async function bDrop(k,txt){
  if(!W5){await wait(250);return}
  const m=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.45,1),(()=>{const c=k%2?0x8f7aa8:0xff8fa3,s=new THREE.MeshLambertMaterial({color:c});return[s,s,s,s,new THREE.MeshLambertMaterial({map:blkTex(txt,k%2?'#8f7aa8':'#ff8fa3')}),s]})());
  m.position.set(0,bY(k)+2.5,0);m.rotation.y=(k%2?0.08:-0.08);W5.sc.add(m);blocks.push(m);
  await tween(320,q=>{m.position.y=bY(k)+2.5*(1-q)});
}
async function bRun(){
  if(bbusy)return;bbusy=true;$('#brun').disabled=true;bClear();const N=+$('#brng').value,code=bCode(),msg=$('#bmsg');
  if(bmode===0){
    for(let i=0;i<N;i++){hlLines($('#bcode'),code,0);$('#bcnt').textContent=i;setMsg2(msg,`Vuelta ${i+1} de ${N}: i vale ${i}`);await wait(260);hlLines($('#bcode'),code,1);await bDrop(i,'i = '+i)}
    hlLines($('#bcode'),code,2);setMsg2(msg,`El bucle dio ${N} vueltas: i fue de 0 a ${N-1}. range(${N}) nunca llega a ${N}.`,'win');
  }else{
    let h=0;hlLines($('#bcode'),code,0);$('#bcnt').textContent=0;await wait(300);
    while(true){
      hlLines($('#bcode'),code,1);const c=h<N;$('#bcond').textContent=`${h} < ${N} → ${c?'True':'False'}`;await wait(380);
      if(!c)break;hlLines($('#bcode'),code,2);await bDrop(h,'altura '+h);
      hlLines($('#bcode'),code,3);h++;$('#bcnt').textContent=h;await wait(200);
    }
    hlLines($('#bcode'),code,4);setMsg2(msg,`Cuando altura llegó a ${N}, la condición dio False y el bucle terminó.`,'win');
  }
  bseen[bmode]=1;if(bseen[0]&&bseen[1])mark('b_torre');else msg.textContent+=` Probá también el modo ${bmode===0?'while':'for'}.`;
  bbusy=false;$('#brun').disabled=false;
}
$('#btabs').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b||bbusy)return;bmode=+b.dataset.b;bClear();bSetup();setMsg2($('#bmsg'),'')});
$('#brng').addEventListener('input',()=>{if(bbusy)return;bClear();bSetup()});
$('#brun').addEventListener('click',bRun);bSetup();

function rangeX(user){
  const a=parseInt($('#ra').value,10),b=parseInt($('#rb').value,10),c=parseInt($('#rc').value,10),f=$('#rfb');
  if([a,b,c].some(isNaN)){$('#rcode').textContent='# completá los tres números';$('#rnums').innerHTML='';return}
  $('#rcode').textContent=`for i in range(${a}, ${b}, ${c}):\n    print(i)`;
  if(c===0){$('#rnums').innerHTML='';f.textContent='El paso no puede ser 0: el bucle nunca avanzaría (Python da ValueError).';f.className='fb err';return}
  const out=[];for(let x=a;c>0?x<b:x>b;x+=c){out.push(x);if(out.length>=40)break}
  $('#rnums').innerHTML=out.map(x=>`<span>${x}</span>`).join('')+(out.length>=40?'<span>…</span>':'');
  if(!out.length){f.textContent=c>0?'Vacío: si el paso es positivo, el inicio tiene que ser menor que el fin.':'Vacío: con paso negativo, el inicio tiene que ser mayor que el fin (cuenta hacia atrás).';f.className='fb err';return}
  f.textContent=`${out.length} vuelta${out.length>1?'s':''}. Fijate que ${b} no aparece: el fin nunca se incluye.`;f.className='fb';
  if(user&&c!==1){f.textContent+=' ¡Bien, probaste otro paso!';f.className='fb win';mark('b_range')}
}
['ra','rb','rc'].forEach(id=>$('#'+id).addEventListener('input',()=>rangeX(true)));rangeX(false);

const WCODE=['n = 3','while n > 0:','    print(n)','    n = n - 1','print("¡Despegue!")'];
const WS=[{l:0,n:3,t:'Se crea n con el valor 3.'}];
for(let n=3;n>=0;n--){WS.push({l:1,n,t:`¿n > 0? ${n} > 0 → ${n>0?'True: entra al bucle.':'False: sale del bucle.'}`});if(n>0){WS.push({l:2,n,o:String(n),t:`Muestra ${n}.`});WS.push({l:3,n:n-1,t:`n pasa de ${n} a ${n-1}. Vuelve arriba a preguntar.`})}}
WS.push({l:4,n:0,o:'¡Despegue!',t:'Ya afuera del bucle, se ejecuta la última línea.'});
let wst=-1;
function wRender(){
  hlLines($('#wlines'),WCODE,wst>=0?WS[wst].l:-1);
  $('#wmem').innerHTML=wst>=0?`<div class="var"><span>n</span><b class="pop">${WS[wst].n}</b></div>`:'<div class="var" style="opacity:.4"><span>(vacía)</span></div>';
  $('#wout').textContent=WS.slice(0,wst+1).filter(s=>s.o).map(s=>s.o).join('\n');
  $('#wnote').textContent=wst>=0?WS[wst].t:'Todavía no se ejecutó ninguna línea.';
  $('#wnext').disabled=wst>=WS.length-1;$('#wnext').textContent=wst>=WS.length-1?'Terminó ✓':'Siguiente paso ▶';
}
$('#wnext').addEventListener('click',()=>{if(wst<WS.length-1)wst++;wRender();if(wst===WS.length-1)mark('b_traza')});
$('#wreset').addEventListener('click',()=>{wst=-1;wRender()});wRender();

/* ---------- Clase 6: listas ---------- */
const W6=mk3D($('#stage6'),'clase-6',[0,1.9,9],[0,0.5,0],0.6,4.8);
let litems=[],lidxLabs=[],lcode=['frutas = ["manzana", "banana", "pera"]'],lbusy=false;const lused={};
if(W6){const sh6=new THREE.Mesh(new THREE.BoxGeometry(9.2,0.16,1.4),new THREE.MeshLambertMaterial({color:0x31203d}));sh6.position.y=0.02;W6.sc.add(sh6)}
const lx=(i,n)=>(i-(n-1)/2)*1.08;
function lMesh(v,i){
  if(!W6)return null;const css=i%2?'#b9a3d6':'#ff8fa3',hex=i%2?0xb9a3d6:0xff8fa3,s=new THREE.MeshLambertMaterial({color:hex});
  const m=new THREE.Mesh(new THREE.BoxGeometry(0.92,0.92,0.92),[s,s,s,s,new THREE.MeshLambertMaterial({map:ctex(v,'',css)}),s]);W6.sc.add(m);return m;
}
function lIdx(){
  if(!W6)return;lidxLabs.forEach(m=>W6.sc.remove(m));const n=litems.length;
  lidxLabs=litems.map((_,i)=>label(W6,`[${i}]  [${i-n}]`,null,'#cdbfd9',1.0,0.26,lx(i,n),-0.28,0.75));
}
async function lLayout(){
  const n=litems.length;lIdx();if(!W6)return;
  const from=litems.map(it=>it.m.position.x);await tween(350,k=>{litems.forEach((it,i)=>{it.m.position.x=from[i]+(lx(i,n)-from[i])*k})});
}
const q=s=>'"'+s.replace(/"/g,'\\"')+'"';
function lRender(note){
  $('#llen').textContent=litems.length;
  $('#lcode').textContent=lcode.slice(-8).join('\n')+'\n# frutas ahora: ['+litems.map(it=>q(it.v)).join(', ')+']';
  $('#lcode').scrollTop=1e5;
}
async function lAdd(v,anim){
  const it={v,m:lMesh(v,litems.length)};litems.push(it);
  if(it.m){it.m.position.set(lx(litems.length-1,litems.length),anim?3:0.56,0);await lLayout();if(anim)await tween(350,k=>{it.m.position.y=3-2.44*k})}else lIdx();
}
async function lOp(op){
  if(lbusy)return;const v=qfix($('#lval').value).trim(),msg=$('#lmsg'),n=litems.length;let i=parseInt($('#lidx').value,10);
  lbusy=true;
  try{
    if(op==='append'){if(!v){setMsg2(msg,'Escribí un valor.','err');return}if(n>=8){setMsg2(msg,'El estante está lleno (8). Probá pop() o remove().','err');return}
      lcode.push(`frutas.append(${q(v)})`);await lAdd(v,true);setMsg2(msg,`append agrega ${q(v)} al final, en la posición ${n}.`,'win')}
    else if(op==='set'){if(!v){setMsg2(msg,'Escribí un valor.','err');return}if(isNaN(i)||i>=n||i<-n){setMsg2(msg,`IndexError: la posición ${isNaN(i)?'?':i} no existe. Con ${n} elementos van de 0 a ${n-1} (o de -1 a -${n}).`,'err');return}
      const j=i<0?n+i:i,it=litems[j],old=it.v;it.v=v;lcode.push(`frutas[${i}] = ${q(v)}`);
      if(it.m){it.m.material[4]=new THREE.MeshLambertMaterial({map:ctex(v,'',j%2?'#b9a3d6':'#ff8fa3')});await tween(350,k=>{const s=1+Math.sin(k*Math.PI)*0.2;it.m.scale.set(s,s,s)})}
      setMsg2(msg,`En la posición ${i} había ${q(old)}; ahora hay ${q(v)}.`,'win')}
    else if(op==='pop'){if(!n){setMsg2(msg,'IndexError: no se puede hacer pop() de una lista vacía.','err');return}
      const it=litems.pop();lcode.push(`frutas.pop()  # devuelve ${q(it.v)}`);
      if(it.m){await tween(350,k=>{it.m.position.y=0.56+2.5*k;it.m.rotation.z=k});W6.sc.remove(it.m)}lIdx();setMsg2(msg,`pop() sacó el último: ${q(it.v)}.`,'win')}
    else if(op==='remove'){const j=litems.findIndex(it=>it.v===v);if(j<0){setMsg2(msg,`ValueError: ${q(v)} no está en la lista. remove necesita un valor que exista.`,'err');return}
      const it=litems.splice(j,1)[0];lcode.push(`frutas.remove(${q(v)})`);
      if(it.m){await tween(300,k=>{const s=1-k;it.m.scale.set(s,s,s)});W6.sc.remove(it.m)}await lLayout();setMsg2(msg,`remove borró ${q(v)} (estaba en la posición ${j}). Los de la derecha se corrieron un lugar.`,'win')}
    else if(op==='sort'){litems.sort((a,b)=>a.v<b.v?-1:a.v>b.v?1:0);lcode.push('frutas.sort()');await lLayout();setMsg2(msg,'sort() ordenó la lista alfabéticamente (o de menor a mayor, si son números).','win')}
    lused[op]=1;if(Object.keys(lused).length>=3)mark('l_tren');else msg.textContent+=` Probá ${3-Object.keys(lused).length} operación${Object.keys(lused).length===2?'':'es'} más.`;
  }finally{lRender();lbusy=false}
}
$('#lops').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(b)lOp(b.dataset.o)});
(async()=>{for(const f of ['manzana','banana','pera'])await lAdd(f,false);lRender()})();

quizRows($('#idxq'),[['frutas[0]',['"manzana"','"banana"','IndexError'],'"manzana"','Las listas empiezan a contar desde 0.'],['frutas[2]',['"banana"','"pera"','"uva"'],'"pera"','0 es manzana, 1 banana, 2 pera.'],['frutas[-1]',['"manzana"','"uva"','IndexError'],'"uva"','Los negativos cuentan desde el final: -1 es el último.'],['len(frutas)',['3','4','5'],'4','Hay 4 elementos, aunque el último índice sea 3.'],['frutas[4]',['"uva"','IndexError','None'],'IndexError','No existe la posición 4: el último índice es 3.']],null,
  (n,t)=>{const f=$('#idxfb');if(n===t){f.textContent='¡Todas bien! Contar desde 0 es la costumbre más rara (y más importante) de programar.';f.className='fb win';mark('l_idx')}else{f.textContent=`${n} de ${t} correctas.`;f.className='fb'}});

const FR=['manzana','banana','pera','uva'];let fbusy=false;
const fRender=k=>{$('#fchips').innerHTML=FR.map((f,i)=>`<span class="${i===k?'on':''}">${f}</span>`).join('')};fRender(-1);
$('#frun').addEventListener('click',async()=>{if(fbusy)return;fbusy=true;$('#frun').disabled=true;$('#fout').textContent='';
  for(let i=0;i<FR.length;i++){fRender(i);$('#fvar').textContent='"'+FR[i]+'"';$('#fout').textContent+=(i?'\n':'')+'Me gusta la '+FR[i];await wait(750)}
  fRender(-1);$('#fvar').textContent='(terminó)';mark('l_for');fbusy=false;$('#frun').disabled=false});

/* ---------- Clase 7: funciones ---------- */
const W7=mk3D($('#stage7'),'clase-7',[0,5.6,6.4],[0,0.4,0.2],0.68,2.9);
let fmode=0,fbusy7=false,fparts=[],fres=null;const fseen={};
if(W7){const fl=new THREE.Mesh(new THREE.BoxGeometry(5.4,0.1,5.4),new THREE.MeshLambertMaterial({color:0x2a1a33}));fl.position.y=-0.05;W7.sc.add(fl);
  fres=label(W7,'area(?, ?)',null,'#ffffff',4,0.6,0,2.3,-1.6);fres.rotation.x=-0.5}
function fCode(){const a=+$('#fa').value||1,b=+$('#fb').value||1;return fmode===0?['def area(base, altura):','    resultado = base * altura','    return resultado','',`print(area(${a}, ${b}))`]:['def volumen(lado):','    resultado = lado ** 3','    return resultado','',`print(volumen(${a}))`]}
function fSetup(){
  $$('#ftabs button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.f===fmode)));
  $('#fal').textContent=fmode===0?'base (1 a 8)':'lado (1 a 5)';$('#fbw').hidden=fmode===1;$('#fa').max=fmode===0?8:5;
  hlLines($('#fcode'),fCode(),-1);setMsg2($('#fmsg'),'');
}
function fClear(){if(W7)fparts.forEach(p=>W7.sc.remove(p));fparts=[]}
async function fRun(){
  if(fbusy7)return;const mx=fmode===0?8:5;let a=Math.round(+$('#fa').value),b=Math.round(+$('#fb').value);
  if(!(a>=1&&a<=mx)||(fmode===0&&!(b>=1&&b<=8))){setMsg2($('#fmsg'),`Usá números enteros del 1 al ${mx}${fmode===0?' (altura del 1 al 8)':''}.`,'err');return}
  fbusy7=true;$('#frun2').disabled=true;fClear();const code=fCode(),call=4,msg=$('#fmsg');
  const R=fmode===0?a*b:a**3,sig=fmode===0?`area(${a}, ${b})`:`volumen(${a})`;
  if(fres)relabel(fres,sig,null,'#ffffff');
  hlLines($('#fcode'),code,call);setMsg2(msg,`Se llama ${sig}: Python salta a la definición.`);await wait(800);
  hlLines($('#fcode'),code,0);setMsg2(msg,fmode===0?`Los parámetros se llenan: base = ${a}, altura = ${b}.`:`El parámetro se llena: lado = ${a}.`);await wait(900);
  hlLines($('#fcode'),code,1);setMsg2(msg,fmode===0?`resultado = ${a} * ${b} = ${R}`:`resultado = ${a} ** 3 = ${a} * ${a} * ${a} = ${R}`);
  if(W7){
    const g=new THREE.BoxGeometry(0.44,fmode===0?0.12:0.44,0.44),m1=new THREE.MeshLambertMaterial({color:0xff8fa3}),m2=new THREE.MeshLambertMaterial({color:0xb9a3d6});
    if(fmode===0){for(let r=0;r<b;r++){for(let c=0;c<a;c++){const t=new THREE.Mesh(g,(r+c)%2?m2:m1);t.position.set((c-(a-1)/2)*0.5,0.06,(r-(b-1)/2)*0.5);W7.sc.add(t);fparts.push(t)}await wait(90)}}
    else{for(let h=0;h<a;h++){const lay=[];for(let r=0;r<a;r++)for(let c=0;c<a;c++){const t=new THREE.Mesh(g,(r+c+h)%2?m2:m1);t.position.set((c-(a-1)/2)*0.48,0.22+h*0.48+1.5,(r-(a-1)/2)*0.48);W7.sc.add(t);fparts.push(t);lay.push(t)}
      await tween(260,k=>{lay.forEach(t=>{t.position.y=0.22+h*0.48+1.5*(1-k)})})}}
  }else await wait(600);
  hlLines($('#fcode'),code,2);if(fres)relabel(fres,`${sig} = ${R}`,null,'#ff8fa3');setMsg2(msg,`return devuelve ${R} a quien llamó a la función.`);await wait(900);
  hlLines($('#fcode'),code,call);setMsg2(msg,`De vuelta en la llamada: print muestra ${R}.`,'win');
  fseen[fmode]=1;if(fseen[0]&&fseen[1])mark('f_llam');else $('#fmsg').textContent+=` Probá también ${fmode===0?'volumen':'area'}.`;
  fbusy7=false;$('#frun2').disabled=false;
}
$('#ftabs').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b||fbusy7)return;fmode=+b.dataset.f;if(fmode===1&&+$('#fa').value>5)$('#fa').value=3;fClear();fSetup()});
['fa','fb'].forEach(id=>$('#'+id).addEventListener('input',()=>{if(!fbusy7)hlLines($('#fcode'),fCode(),-1)}));
$('#frun2').addEventListener('click',fRun);fSetup();

quizRows($('#retq'),[
  ['def f(n): return n * 2   →   x = f(5)   →   x vale…',['10','None','Error'],'10','return devuelve el valor y se guarda en x.'],
  ['def f(n): print(n * 2)   →   x = f(5)   →   x vale…',['10','None','Error'],'None','print solo muestra el 10 en pantalla; la función no devuelve nada, así que x queda None.'],
  ['Una función tiene return 1 y después print("hola"). ¿Se ve "hola"?',['Sí','No'],'No','return termina la función: lo que está después no se ejecuta.'],
  ['def area(base, altura) llamada como area(3, 4)   →   base vale…',['3','4','12'],'3','Los argumentos se asignan en orden: base = 3 y altura = 4.']],null,
  (n,t)=>{const f=$('#retfb');if(n===t){f.textContent='¡Todas bien! Regla práctica: si el resultado se va a usar después, return; si solo hay que mostrarlo, print.';f.className='fb win';mark('f_ret')}else{f.textContent=`${n} de ${t} correctas.`;f.className='fb'}});

/* ---------- Clase 8: textos ---------- */
const W8=mk3D($('#stage8'),'clase-8',[0,2.3,9.4],[0,0.5,0],0.55,5);
let tstr='programar',tcubes=[],tlines7=[],tbusy=false;const tused={};
const tx=(i,n)=>(i-(n-1)/2)*0.8;
function tBuild(){
  if(W8){tcubes.forEach(c=>W8.sc.remove(c));tcubes=[...tstr].map((ch,i)=>{const s=new THREE.MeshLambertMaterial({color:i%2?0xb9a3d6:0xff8fa3});
    const m=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.7,0.7),[s,s,s,s,new THREE.MeshLambertMaterial({map:ctex(ch===' '?'␣':ch,'['+i+']',i%2?'#b9a3d6':'#ff8fa3')}),s]);m.position.set(tx(i,tstr.length),0.5,0);W8.sc.add(m);return m})}
  $('#tlen').textContent=tstr.length;
}
function tRender(){$('#tcode').textContent=[`texto = ${q(tstr0)}`,...tlines7].slice(-9).join('\n')}
let tstr0=tstr;
const pySl=(n,a,b)=>{if(a<0)a=Math.max(0,n+a);if(b<0)b=Math.max(0,n+b);return[Math.min(a,n),Math.min(b,n)]};
async function tOp(op){
  if(tbusy||!tstr)return;tbusy=true;const msg=$('#tmsg');
  try{
    if(op==='upper'||op==='lower'){const nw=op==='upper'?tstr.toUpperCase():tstr.toLowerCase();tlines7.push(`texto = texto.${op}()   # ${q(nw)}`);
      if(W8)await tween(250,k=>{tcubes.forEach(c=>{c.rotation.x=k*Math.PI/2})});tstr=nw;tBuild();
      setMsg2(msg,`.${op}() devuelve un texto nuevo ${op==='upper'?'en mayúsculas':'en minúsculas'}. Para quedártelo, lo guardás: texto = texto.${op}()`,'win')}
    else if(op==='rev'){const nw=[...tstr].reverse().join('');tlines7.push(`texto = texto[::-1]   # ${q(nw)}`);
      if(W8){const n=tstr.length;const from=tcubes.map(c=>c.position.x);await tween(600,k=>{tcubes.forEach((c,i)=>{c.position.x=from[i]+(tx(n-1-i,n)-from[i])*k;c.position.y=0.5+Math.sin(k*Math.PI)*0.6*(i%2?1:-0.4)})})}
      tstr=nw;tBuild();setMsg2(msg,'[::-1] recorre el texto de atrás para adelante: lo da vuelta.','win')}
    else if(op==='slice'){const a0=parseInt($('#ta').value,10),b0=parseInt($('#tb').value,10);if(isNaN(a0)||isNaN(b0)){setMsg2(msg,'Completá inicio y fin.','err');return}
      const[a,b]=pySl(tstr.length,a0,b0),r=tstr.slice(a,b);tlines7.push(`texto[${a0}:${b0}]   # ${q(r)}`);
      if(W8)await tween(350,k=>{tcubes.forEach((c,i)=>{c.position.y=0.5+(i>=a&&i<b?0.55*k:0)})});
      setMsg2(msg,r?`texto[${a0}:${b0}] toma desde la posición ${a} hasta la ${b-1} (el fin no se incluye): ${q(r)}`:`texto[${a0}:${b0}] da un texto vacío "": no hay letras en ese rango.`,'win');
      await wait(1200);if(W8)await tween(250,k=>{tcubes.forEach(c=>{c.position.y=0.5+(c.position.y-0.5)*(1-k)})})}
    else if(op==='count'){const l=qfix($('#tlet').value);if(!l){setMsg2(msg,'Escribí una letra.','err');return}
      const idx=[...tstr].map((c,i)=>c===l?i:-1).filter(i=>i>=0);tlines7.push(`texto.count(${q(l)})   # ${idx.length}`);
      if(W8)await tween(350,k=>{idx.forEach(i=>{const s=1+0.3*Math.sin(k*Math.PI);tcubes[i].scale.set(s,s,s)})});
      setMsg2(msg,`${q(l)} aparece ${idx.length} ${idx.length===1?'vez':'veces'}${idx.length?' (posiciones '+idx.join(', ')+')':''}. Ojo: mayúsculas y minúsculas cuentan distinto.`,'win')}
    tused[op==='lower'?'upper':op]=1;if(Object.keys(tused).length>=3)mark('t_txt');
  }finally{tRender();tbusy=false}
}
$('#tops').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)tOp(b.dataset.t)});
$('#tw').addEventListener('input',()=>{if(tbusy)return;tstr=qfix($('#tw').value).slice(0,12);tstr0=tstr;tlines7=[];tBuild();tRender();setMsg2($('#tmsg'),'')});
tBuild();tRender();

let dct={pan:1800,leche:1500,yerba:3500},dlines=[];const dused={};
const dfmt=v=>typeof v==='number'?String(v):q(v);
function dRender(hk){
  $('#dview').innerHTML=Object.entries(dct).map(([k,v])=>`<div class="${k===hk?'on':''}"><b>${esc(q(k))}</b><span>${esc(dfmt(v))}</span></div>`).join('')||'<p style="color:var(--dusk)">(diccionario vacío)</p>';
  $('#dcode2').textContent=[`precios = {"pan": 1800, "leche": 1500, "yerba": 3500}`,...dlines].slice(-7).join('\n');
}
$('#dops').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const op=b.dataset.d,k=qfix($('#dk').value).trim(),raw=qfix($('#dv').value).trim(),msg=$('#dmsg2');
  if(!k){setMsg2(msg,'Escribí una clave.','err');return}
  if(op==='set'){if(!raw){setMsg2(msg,'Escribí un valor.','err');return}const v=/^-?\d+(\.\d+)?$/.test(raw)?Number(raw):raw.replace(/^["']|["']$/g,'');const had=k in dct;dct[k]=v;dlines.push(`precios[${q(k)}] = ${dfmt(v)}`);dRender(k);setMsg2(msg,had?`La clave ${q(k)} ya existía: se cambió su valor.`:`Se agregó la clave ${q(k)}.`,'win')}
  else if(op==='get'){dlines.push(`precios[${q(k)}]   # ${k in dct?dfmt(dct[k]):'KeyError'}`);dRender(k in dct?k:null);setMsg2(msg,k in dct?`precios[${q(k)}] devuelve ${dfmt(dct[k])}.`:`KeyError: ${q(k)} no es una clave. Las claves distinguen mayúsculas, y si no estás seguro, preguntá antes con: ${q(k)} in precios`,k in dct?'win':'err')}
  else{if(!(k in dct)){setMsg2(msg,`KeyError: no se puede borrar ${q(k)} porque no existe.`,'err');dlines.push(`del precios[${q(k)}]   # KeyError`);dRender();dused.del=1}else{delete dct[k];dlines.push(`del precios[${q(k)}]`);dRender();setMsg2(msg,`Se borró ${q(k)} y su valor.`,'win')}}
  dused[op]=1;if(dused.set&&dused.get&&dused.del)mark('t_dic');
});
dRender();

/* ---------- Clase 9: errores ---------- */
const W9=mk3D($('#stage9'),'clase-9',[0,2.4,7.6],[0,1.6,0],0.66,3.8);
let emode=0,ebusy=false,eball=null,enet=null,efloor=null,esign=null,epad=null;const eseen={};
if(W9){
  efloor=new THREE.Mesh(new THREE.BoxGeometry(6,0.12,3),new THREE.MeshLambertMaterial({color:0x2a1a33,emissive:0x000000}));efloor.position.y=-0.06;W9.sc.add(efloor);
  const gate=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.55,0.8),new THREE.MeshLambertMaterial({color:0x8f7aa8}));gate.position.set(0,2.8,0);W9.sc.add(gate);
  label(W9,'int( )',null,'#1a0f1f',1.6,0.4,0,2.8,0.41);
  enet=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.6,12,8),new THREE.MeshBasicMaterial({color:0xff8fa3,wireframe:true}));enet.rotation.x=-Math.PI/2;enet.position.set(0,1.1,0);enet.visible=false;W9.sc.add(enet);
  epad=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.25,1),new THREE.MeshLambertMaterial({color:0x9be7c4}));epad.position.set(2.5,0.12,0);W9.sc.add(epad);
  esign=new THREE.Mesh(new THREE.PlaneGeometry(2.3,0.9),new THREE.MeshBasicMaterial({map:signTex('¿Qué pasará?','Escribí algo y probá','#cdbfd9')}));esign.position.set(-2.4,1.5,-0.6);W9.sc.add(esign);
  eball=new THREE.Mesh(new THREE.SphereGeometry(0.24,24,24),new THREE.MeshLambertMaterial({color:0xff8fa3}));eball.position.set(0,3.7,0);W9.sc.add(eball);
}
const ECODE=[['numero = int(input("Número: "))','print("El doble es", numero * 2)','print("Fin del programa")'],
  ['try:','    numero = int(input("Número: "))','    print("El doble es", numero * 2)','except ValueError:','    print("¡Eso no es un número!")','print("Fin del programa")']];
function eSign(t,m,c){if(esign){esign.material.map=signTex(t,m,c);esign.material.needsUpdate=true}}
function eSetup(){$$('#etabs button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.e===emode)));hlLines($('#ecode'),ECODE[emode],-1);$('#eout').textContent='';setMsg2($('#emsg'),'');
  if(enet)enet.visible=emode===1;if(eball){eball.position.set(0,3.7,0);eball.scale.set(1,1,1);eball.material.color.setHex(0xff8fa3)}eSign('¿Qué pasará?','Escribí algo y probá','#cdbfd9')}
async function eRun(){
  if(ebusy)return;ebusy=true;$('#esend').disabled=true;const v=qfix($('#ein').value),okv=/^\s*-?\d+\s*$/.test(v),C=ECODE[emode],out=$('#eout'),msg=$('#emsg');
  eSetup();out.className='out';out.textContent='Número: '+v;
  hlLines($('#ecode'),C,emode?1:0);
  if(eball)await tween(450,k=>{eball.position.y=3.7-0.6*k});else await wait(400);
  if(okv){const n=parseInt(v,10);
    hlLines($('#ecode'),C,emode?2:1);if(eball){eball.material.color.setHex(0x9be7c4);await tween(700,k=>{eball.position.x=2.5*k;eball.position.y=3.1+(0.5-3.1)*k+Math.sin(k*Math.PI)*0.5})}
    out.textContent+=`\nEl doble es ${n*2}\nFin del programa`;hlLines($('#ecode'),C,C.length-1);eSign('✓ Sin errores','El doble es '+n*2,'#9be7c4');
    setMsg2(msg,'Con un número no hay ningún error: el try no cambia nada. Probá ahora con una palabra.','win');
  }else if(emode===0){
    if(eball)await tween(500,k=>{eball.position.y=3.1-2.8*k*k});if(eball){eball.scale.set(1.5,0.35,1.5);efloor.material.emissive.setHex(0x6a1f22)}
    out.className='out err';out.textContent+=`\nTraceback (most recent call last):\nValueError: invalid literal for int() with base 10: '${v}'`;
    eSign('ValueError','El programa se cortó','#ffb4a2');setMsg2(msg,'Sin red, el error corta el programa: "Fin del programa" nunca se muestra.','err');
    await wait(500);if(efloor)efloor.material.emissive.setHex(0);
    eseen[0]=1;
  }else{
    if(eball){await tween(350,k=>{eball.position.y=3.1-(3.1-1.35)*k});await tween(300,k=>{eball.position.y=1.35+Math.sin(k*Math.PI)*0.35;enet.material.color.setHex(k<0.5?0xffffff:0xff8fa3)})}
    hlLines($('#ecode'),C,3);await wait(400);hlLines($('#ecode'),C,4);
    out.textContent+=`\n¡Eso no es un número!\nFin del programa`;eSign('except ValueError','Error atajado, el programa sigue','#ff8fa3');
    setMsg2(msg,'La red atajó el ValueError: se mostró el aviso y el programa siguió hasta el final.','win');eseen[1]=1;
  }
  if(eseen[0]&&eseen[1])mark('e_red');else if(!okv)$('#emsg').textContent+=` Ahora probá la misma palabra ${emode?'sin':'con'} try/except.`;
  ebusy=false;$('#esend').disabled=false;
}
$('#etabs').addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(!b||ebusy)return;emode=+b.dataset.e;eSetup()});
$('#esend').addEventListener('click',eRun);$('#ein').addEventListener('keydown',e=>{if(e.key==='Enter')eRun()});eSetup();

quizRows($('#errq'),[
  ['print("hola"',['SyntaxError','NameError','TypeError'],'SyntaxError','Falta cerrar el paréntesis: Python no entiende cómo está escrito.'],
  ['print(edad)   # edad nunca se creó',['ValueError','NameError','IndexError'],'NameError','Python no conoce ese nombre.'],
  ['"Tengo " + 20',['TypeError','ValueError','SyntaxError'],'TypeError','No se puede sumar texto con número.'],
  ['int("veinte")',['TypeError','ValueError','NameError'],'ValueError','Es texto, como corresponde, pero ese valor no se puede convertir.'],
  ['[1, 2, 3][5]',['IndexError','ValueError','KeyError'],'IndexError','La posición 5 no existe.'],
  ['10 / 0',['ValueError','ZeroDivisionError','TypeError'],'ZeroDivisionError','No se puede dividir por cero.'],
  ['{"pan": 1800}["queso"]',['IndexError','KeyError','NameError'],'KeyError','Esa clave no está en el diccionario.']],null,
  (n,t)=>{const f=$('#errfb');if(n===t){f.textContent='¡Todas bien! Reconocer el tipo de error es la mitad de la solución.';f.className='fb win';mark('e_tipos')}else{f.textContent=`${n} de ${t} correctas.`;f.className='fb'}});

const BUGS=[
  {c:['edad = int(input("Edad: "))','if edad >= 18','    print("Mayor de edad")'],b:1,w:'Falta el : al final del if. Python da SyntaxError.'},
  {c:['precios = [100, 200, 300]','total = 0','for p in precios:','total = total + p','print(total)'],b:3,w:'Falta la sangría: lo que va adentro del for necesita 4 espacios (IndentationError).'},
  {c:['numeros = [4, 8, 15]','print(numeros[0])','print(numeros[3])'],b:2,w:'Hay 3 elementos: las posiciones van de 0 a 2. numeros[3] da IndexError.'},
  {c:['def doble(n):','    return n * 2','resultado = doble(5)','print("El doble es " + resultado)'],b:3,w:'resultado es un número y se está pegando con texto: TypeError. Solución: str(resultado) o una coma.'}
];
let bround=0,bdone=false;
function bugRender(){const B=BUGS[bround];$('#bugn').textContent=`Programa ${bround+1} de ${BUGS.length}`;bdone=false;
  $('#bugl').innerHTML=B.c.map((l,i)=>`<button data-l="${i}">${esc(l)}</button>`).join('');$('#bugfb').textContent='';$('#bugfb').className='fb';$('#bugnext').hidden=true}
$('#bugl').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b||bdone)return;const B=BUGS[bround],good=+b.dataset.l===B.b,f=$('#bugfb');
  b.className=good?'good':'nope';
  if(good){bdone=true;f.textContent='✓ '+B.w;f.className='fb win';if(bround<BUGS.length-1)$('#bugnext').hidden=false;else{f.textContent+=' ¡Resolviste los 4 casos!';mark('e_bug')}}
  else{f.textContent='Esa línea está bien. Buscá otra.';f.className='fb err'}});
$('#bugnext').addEventListener('click',()=>{bround++;bugRender()});bugRender();

/* ---------- Clase 10: proyecto ---------- */
const W10=mk3D($('#stage10'),'clase-11',[0,2.7,7.6],[0,0.3,0],0.6,4.5);
let gsec=0,glo=1,ghi=100,gtries=[],gwon=false,gpins=[],gdimL=null,gdimH=null;
const gx=n=>-4+(n-1)/99*8;
if(W10){
  const bar=new THREE.Mesh(new THREE.BoxGeometry(8.2,0.18,0.6),new THREE.MeshLambertMaterial({color:0xff8fa3}));bar.position.y=0;W10.sc.add(bar);
  [1,25,50,75,100].forEach(n=>label(W10,String(n),null,'#cdbfd9',0.8,0.3,gx(n),-0.32,0.4));
  const dm=new THREE.MeshLambertMaterial({color:0x120a16});
  gdimL=new THREE.Mesh(new THREE.BoxGeometry(1,0.22,0.66),dm);gdimH=new THREE.Mesh(new THREE.BoxGeometry(1,0.22,0.66),dm);W10.sc.add(gdimL);W10.sc.add(gdimH);
}
function gDim(){
  if(!gdimL)return;const setD=(m,a,b)=>{if(b<a){m.visible=false;return}m.visible=true;const x0=gx(a)-0.04,x1=gx(b)+0.04;m.scale.x=Math.max(0.01,x1-x0);m.position.set((x0+x1)/2,0.01,0)};
  setD(gdimL,1,glo-1);setD(gdimH,ghi+1,100);
}
function gNew(){gsec=1+Math.floor(Math.random()*100);glo=1;ghi=100;gtries=[];gwon=false;if(W10)gpins.forEach(p=>W10.sc.remove(p));gpins=[];gDim();
  $('#gcnt').textContent=0;$('#ghist').innerHTML='';setMsg2($('#gmsg'),'Pensé un número. ¿Cuál es?');$('#gin').value=''}
async function gTry(){
  const n=parseInt($('#gin').value,10),msg=$('#gmsg');
  if(gwon){setMsg2(msg,'Ya ganaste. Tocá Nuevo juego para jugar otra vez.');return}
  if(isNaN(n)||n<1||n>100){setMsg2(msg,'Escribí un número entero del 1 al 100.','err');return}
  gtries.push(n);$('#gcnt').textContent=gtries.length;const r=n===gsec?0:n<gsec?1:-1;
  if(r===1)glo=Math.max(glo,n+1);if(r===-1)ghi=Math.min(ghi,n-1);
  $('#ghist').innerHTML=gtries.map((t,i)=>`<span class="${i===gtries.length-1&&r===0?'on':''}">${t}${t===gsec?' ✓':t<gsec?' ↑':' ↓'}</span>`).join('');
  if(W10){const col=r===0?0x9be7c4:r===1?0xb9a3d6:0xffb4a2;const p=new THREE.Group();
    const st=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.9),new THREE.MeshLambertMaterial({color:col}));st.position.y=0.45;p.add(st);
    const hd=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.34),new THREE.MeshBasicMaterial({map:wtex(String(n),r===0?'#9be7c4':r===1?'#b9a3d6':'#ffb4a2','#1a0f1f',256,124)}));hd.position.y=1.05;p.add(hd);
    p.position.set(gx(n),2.5,0.05+(gtries.length%2)*0.12);W10.sc.add(p);gpins.push(p);await tween(350,k=>{p.position.y=2.5*(1-k)})}
  gDim();
  if(r===0){gwon=true;setMsg2(msg,`¡Acertaste! Era ${gsec}, en ${gtries.length} intento${gtries.length>1?'s':''}.${gtries.length<=7?' Excelente estrategia.':' Probá ir siempre a la mitad.'}`,'win');mark('p_jugar');
    if(gpins.length){const p=gpins[gpins.length-1];await tween(500,k=>{const s=1+0.4*Math.sin(k*Math.PI);p.scale.set(s,s,s)})}}
  else setMsg2(msg,`${r===1?'Más alto ↑':'Más bajo ↓'}  Queda entre ${glo} y ${ghi}.`);
  $('#gin').value='';
}
$('#gsend').addEventListener('click',gTry);$('#gin').addEventListener('keydown',e=>{if(e.key==='Enter')gTry()});$('#gnew').addEventListener('click',gNew);gNew();

const PSTEPS=['Elegir un número secreto al azar','Pedir un intento','Comparar el intento con el secreto','Decir "más alto" o "más bajo"','Repetir desde "pedir un intento" hasta acertar','Mostrar en cuántos intentos ganó'];
let pord=store.p_plan?[0,1,2,3,4,5]:[2,0,5,1,4,3];
function pRender(res){$('#porder').innerHTML=pord.map((s,i)=>`<li class="${res?(s===i?'good':'nope'):''}"><em>${i+1}</em><span>${PSTEPS[s]}</span><button data-u="${i}" aria-label="Subir" ${i?'':'disabled'}>↑</button><button data-d="${i}" aria-label="Bajar" ${i<pord.length-1?'':'disabled'}>↓</button></li>`).join('')}
$('#porder').addEventListener('click',e=>{const u=e.target.closest('[data-u]'),d=e.target.closest('[data-d]');
  if(u){const i=+u.dataset.u;[pord[i-1],pord[i]]=[pord[i],pord[i-1]]}else if(d){const i=+d.dataset.d;[pord[i+1],pord[i]]=[pord[i],pord[i+1]]}else return;pRender();$('#pfb').textContent=''});
$('#pchk').addEventListener('click',()=>{pRender(true);const ok=pord.every((s,i)=>s===i),f=$('#pfb');
  if(ok){f.textContent='¡Ese es el plan! Ahora cada paso se convierte en una o dos líneas de código.';f.className='fb win';mark('p_plan')}
  else{f.textContent=`${pord.filter((s,i)=>s===i).length} de 6 en su lugar. Pensá qué necesitás tener antes de poder hacer cada paso.`;f.className='fb err'}});
pRender();


/* ---------- Clase 11: simulador de VS Code ---------- */
const VX={st:0,ext:false,venv:false,file:false,code:0,view:'files',busy:false,term:''};
const VSTEPS=['Instalá la extensión de Python','Creá el entorno virtual','Creá el archivo main.py','Escribí tu primer programa','Ejecutalo'];
const VHINT=['Tocá el ícono de Extensiones (los cuadraditos) en la barra de la izquierda.','Abrí la paleta de comandos (la barra de arriba) y buscá "Python: Create Environment".','Andá al Explorador (el ícono de la hoja) y tocá "+ Archivo".','Tocá el área del editor para escribir el código.','Tocá el ▶ arriba a la derecha del editor.'];
const VCODE='print("¡Hola desde mi compu!")';
function vxMsg(t,c){setMsg2($('#vxmsg'),t,c)}
function vxRender(){
  const st=VX.st;
  $('#vxstep').innerHTML=st<5?`Misión ${st+1} de 5: <b>${VSTEPS[st]}</b>`:'<b>¡Misiones completas!</b> <button id="vxagain" style="min-height:34px;margin-left:8px">Volver a empezar</button>';
  $('#vxdots').innerHTML=VSTEPS.map((_,i)=>`<i class="${i<st?'on':''}"></i>`).join('');
  $$('.vs-act button').forEach(b=>{b.classList.toggle('on',b.dataset.v===VX.view);b.classList.remove('pulse')});
  let side='';
  if(VX.view==='files'){side=`<h4>EXPLORADOR <button data-vx="new">+ Archivo</button></h4><div class="vs-row">▾ HOLA</div>${VX.venv?'<div class="vs-row" style="--d:1">▸ .venv</div>':''}${VX.file?'<div class="vs-row sel" style="--d:1">main.py</div>':''}`}
  else if(VX.view==='ext'){side=`<h4>EXTENSIONES</h4><div class="vs-row" style="margin:0 10px 8px;background:#2a2a31;border-radius:6px">Python</div><div class="vs-ext"><b>Python</b><br>Microsoft<br><span style="color:#9a9aa6">Autocompletado, errores, depurador y entornos.</span><br><button data-vx="install" ${VX.ext?'disabled':''} class="${VX.ext?'':'main'}">${VX.ext?'Instalada ✓':'Install'}</button></div>`}
  else side='<h4>'+(VX.view==='git'?'CONTROL DE CÓDIGO':'BUSCAR')+'</h4><p style="margin:0 12px;color:#9a9aa6;font-size:12.5px">Nada por acá en esta misión.</p>';
  $('#vxside').innerHTML=side;
  $('#vxtabs').innerHTML=VX.file?'<span>main.py</span><button class="run" data-vx="run" aria-label="Ejecutar archivo">▶</button>':'<span style="border-top-color:transparent;color:#9a9aa6">Bienvenida</span>';
  if(VX.file){const t=VCODE.slice(0,VX.code);const hl=t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/(".*?("|$))/,'<span class="s">$1</span>').replace(/^print/,'<span class="f">print</span>');
    $('#vxed').innerHTML=`<div><em>1</em>${hl}${st===3?'<span style="border-left:2px solid #fff;margin-left:1px"></span>':''}</div>`}
  else $('#vxed').innerHTML='<div style="color:#9a9aa6">Abrí o creá un archivo para empezar.</div>';
  $('#vxterm').innerHTML='<small>TERMINAL</small>'+esc(VX.term);
  $('#vxint').textContent=VX.venv?'3.15.0 (.venv)':'Seleccionar intérprete';
  const T=st===0?(VX.view!=='ext'?'.vs-act [data-v="ext"]':'[data-vx="install"]'):st===1?'#vxpal':st===2?(VX.view!=='files'?'.vs-act [data-v="files"]':'[data-vx="new"]'):st===3?'#vxed':st===4?'[data-vx="run"]':null;
  if(T&&$('#vxmenu').hidden){const el=document.querySelector(T);if(el)el.classList.add('pulse')}
  $('#vxed').classList.toggle('pulse',st===3&&$('#vxmenu').hidden);
}
function vxMenu(title,items){const m=$('#vxmenu');m.hidden=false;m.innerHTML=`<p>${esc(title)}</p>`+items.map((it,i)=>`<button data-mi="${i}">${esc(it[0])}</button>`).join('');m._items=items;vxRender();const f=m.querySelector('button');if(f)f.focus({preventScroll:true})}
function vxClose(){$('#vxmenu').hidden=true;vxRender()}
function vxWrong(){vxMsg('Todavía no. '+VHINT[VX.st],'err')}
function vxCreateEnv(){vxMenu('Seleccioná el tipo de entorno',[['Venv  (recomendado)',()=>vxMenu('Seleccioná el intérprete para el entorno',[['Python 3.15.0  (global)',()=>{vxClose();VX.venv=true;VX.term='Creando el entorno .venv…\nListo. VS Code lo eligió como intérprete.';if(VX.st===1)VX.st=2;vxMsg('¡Entorno creado! Fijate abajo a la derecha: ahora dice .venv. Mirá también el Explorador.','win');vxRender()}]])],['Conda',()=>{vxClose();vxMsg('Conda también sirve, pero para empezar usamos Venv, que viene con Python.','err')}]])}
document.getElementById('vs').addEventListener('click',e=>{
  if(VX.busy)return;
  const it=e.target.closest('[data-mi]');if(it){const f=$('#vxmenu')._items[+it.dataset.mi][1];f();return}
  if(!$('#vxmenu').hidden&&!e.target.closest('#vxmenu')){vxClose();return}
  const act=e.target.closest('.vs-act button');if(act){VX.view=act.dataset.v;vxRender();return}
  if(e.target.closest('#vxpal')){
    if(!VX.ext){vxMenu('Comandos',[['Python: Create Environment  —  no disponible',()=>{vxClose();vxMsg('Sin la extensión de Python no hay comandos de Python. Primero instalala.','err')}],['View: Toggle Terminal',vxClose]]);return}
    vxMenu('Comandos',[['Python: Create Environment',()=>{if(VX.st<1){vxClose();vxWrong();return}vxCreateEnv()}],['Python: Select Interpreter',()=>{vxClose();vxMsg(VX.venv?'Ya está elegido el de .venv.':'Primero creá el entorno con "Python: Create Environment".',VX.venv?'win':'err')}],['View: Toggle Terminal',vxClose]]);return}
  if(e.target.closest('#vxint')){if(!VX.ext){vxMsg('Primero instalá la extensión de Python.','err');return}vxMsg(VX.venv?'El intérprete elegido es el del entorno .venv: perfecto.':'Todavía no hay entorno. Usá la paleta: "Python: Create Environment".',VX.venv?'win':'err');return}
  const b=e.target.closest('[data-vx]');
  if(b){const a=b.dataset.vx;
    if(a==='install'){VX.ext=true;if(VX.st===0)VX.st=1;vxMsg('¡Extensión instalada! VS Code ya entiende Python. Siguiente: el entorno virtual.','win');vxRender();return}
    if(a==='new'){if(VX.st!==2){vxWrong();return}VX.file=true;VX.st=3;vxMsg('Se creó main.py. El .py le dice a VS Code que es un archivo de Python.','win');vxRender();return}
    if(a==='run'){if(VX.st!==4){vxWrong();return}VX.term='PS C:\\Users\\vos\\hola> & .venv\\Scripts\\python.exe main.py\n¡Hola desde mi compu!';VX.st=5;vxMsg('¡Funcionó! El ▶ ejecuta el archivo con el Python del entorno. Es lo mismo que escribir python main.py en la terminal.','win');mark('x_vscode');vxRender();return}
  }
  if(e.target.closest('#vxed')){if(VX.st!==3){if(!VX.file)vxWrong();return}
    VX.busy=true;(async()=>{for(let i=1;i<=VCODE.length;i++){VX.code=i;vxRender();await wait(35)}VX.busy=false;VX.st=4;vxMsg('Listo. VS Code guarda solo si activás el autoguardado (lo vemos más abajo).','win');vxRender()})();return}
});
document.getElementById('vs').addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#vxmenu').hidden)vxClose()});
document.addEventListener('click',e=>{if(e.target.closest('#vxagain')){Object.assign(VX,{st:0,ext:false,venv:false,file:false,code:0,view:'files',term:''});vxMsg('');vxRender()}});
vxRender();vxMsg(VHINT[0]);

/* ---------- Clase 11: instalación y copiar ---------- */
$('#ostabs').addEventListener('click',e=>{const b=e.target.closest('[data-os]');if(!b)return;$$('#ostabs button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('ol.inst[data-os]').forEach(o=>{o.hidden=o.dataset.os!==b.dataset.os})});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const old=b.textContent;
  try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='¡Copiado!'}catch(err){b.textContent='Seleccioná y copiá'}setTimeout(()=>{b.textContent=old},1500)});

/* ---------- Clase 11: terminal simulada ---------- */
let tos='win',tcwd='',tst=0,tvenv=false;const tfs={proj:false,venv:false,main:false,req:false};
const hv=h=>typeof h==='string'?h:h[tos];
const TT=[
  {t:'Fijate qué versión de Python tenés',h:{win:'python --version',mac:'python3 --version'},m:c=>/^(python3?|py)\s+(--version|-V)$/.test(c),o:()=>['Python 3.15.0']},
  {t:'Creá la carpeta mi_proyecto',h:'mkdir mi_proyecto',m:c=>/^mkdir\s+mi_proyecto$/.test(c),o:()=>{tfs.proj=true;return[]}},
  {t:'Entrá a la carpeta',h:'cd mi_proyecto',m:c=>/^cd\s+(\.[\\/])?mi_proyecto[\\/]?$/.test(c),o:()=>{tcwd='mi_proyecto';return[]}},
  {t:'Creá el entorno virtual .venv',h:{win:'python -m venv .venv',mac:'python3 -m venv .venv'},m:c=>/^(python3?|py)\s+-m\s+venv\s+\.venv$/.test(c),o:()=>{tfs.venv=true;return[['(tarda unos segundos y no muestra nada: es normal)','n']]}},
  {t:'Activá el entorno',h:{win:'.venv\\Scripts\\activate',mac:'source .venv/bin/activate'},m:c=>tos==='win'?/^(\.[\\/])?\.venv[\\/]Scripts[\\/](activate|activate\.ps1|activate\.bat)$/i.test(c):/^(source|\.)\s+(\.\/)?\.venv\/bin\/activate$/.test(c),o:()=>{tvenv=true;return[['Fijate: ahora el prompt empieza con (.venv).','n']]}},
  {t:'Instalá la librería requests',h:'pip install requests',m:c=>/^(pip3?|python3?\s+-m\s+pip)\s+install\s+requests$/.test(c),o:()=>['Collecting requests','Installing collected packages: urllib3, idna, charset-normalizer, certifi, requests','Successfully installed requests (y 4 dependencias)']},
  {t:'Guardá la lista de librerías',h:'pip freeze > requirements.txt',m:c=>/^(pip3?|python3?\s+-m\s+pip)\s+freeze\s*>\s*requirements\.txt$/.test(c),o:()=>{tfs.req=true;return[]}},
  {t:'Abrí VS Code en esta carpeta',h:'code .',m:c=>/^code\s+\.$/.test(c),o:()=>{tfs.main=true;return[['(Se abre VS Code con tu proyecto. Creás main.py, escribís print("¡Funciona!") y guardás.)','n']]}},
  {t:'Ejecutá tu programa',h:'python main.py',m:c=>/^(python3?|py)\s+main\.py$/.test(c),o:()=>['¡Funciona!']}
];
function tPrompt(){return (tvenv?'(.venv) ':'')+(tos==='win'?'PS C:\\Users\\vos'+(tcwd?'\\'+tcwd:'')+'>':'vos@compu '+(tcwd||'~')+' %')}
function tLog(t,c){const d=document.createElement('div');if(c)d.className=c;d.textContent=t;$('#tlog').appendChild(d);$('#tlog').scrollTop=1e6}
function tRender2(){
  $('#tprompt').textContent=tPrompt();
  $('#ttasks').innerHTML=TT.map((T,i)=>`<li class="${i<tst?'ok':i===tst?'now':''}">${T.t}</li>`).join('');
  const L=[];if(tfs.proj){L.push('mi_proyecto/');if(tfs.venv)L.push('├── .venv/');if(tfs.main)L.push('├── main.py');if(tfs.req)L.push('└── requirements.txt')}
  $('#ttree').textContent=L.length?L.join('\n'):'(todavía no hay carpeta)';
}
function tReset(){tcwd='';tst=0;tvenv=false;Object.keys(tfs).forEach(k=>tfs[k]=false);$('#tlog').innerHTML='';tLog(tos==='win'?'Windows PowerShell (simulada). Escribí help para ver comandos.':'Terminal (simulada). Escribí help para ver comandos.','n');tRender2()}
$('#tform').addEventListener('submit',e=>{e.preventDefault();const inp=$('#tcmd'),raw=qfix(inp.value).trim();inp.value='';
  tLog(tPrompt()+' '+raw,'p');if(!raw)return;const c=raw.replace(/\s+/g,' '),w=c.split(' ')[0];
  if(/^(clear|cls)$/.test(c)){$('#tlog').innerHTML='';return}
  if(/^(help|ayuda)$/.test(c)){tLog('Comandos: python, mkdir, cd, ls, dir, pip, code, clear. Mirá la lista de la derecha.','n');return}
  if(/^(ls|dir)$/.test(c)){const items=tcwd?[tfs.venv&&'.venv',tfs.main&&'main.py',tfs.req&&'requirements.txt'].filter(Boolean):[tfs.proj&&'mi_proyecto','Documentos','Descargas'].filter(Boolean);tLog(items.join('    ')||'(vacío)');return}
  if(c==='pwd'){tLog(tos==='win'?'C:\\Users\\vos'+(tcwd?'\\'+tcwd:''):'/Users/vos'+(tcwd?'/'+tcwd:''));return}
  if(c==='cd ..'){tcwd='';tRender2();tLog('Volviste a la carpeta anterior.','n');return}
  if(c==='deactivate'){tvenv=false;tRender2();tLog('Entorno desactivado.','n');return}
  if(tos==='mac'&&/^python\b/.test(c)&&!tvenv){tLog('zsh: command not found: python','e');tLog('En Mac y Linux, fuera de un entorno, se usa python3.','n');return}
  if(/^(python3?|py)$/.test(c)){tLog('Esto abre Python interactivo (>>>), donde probás líneas sueltas. Se sale con exit(). En el simulador seguimos con la misión.','n');return}
  const k=TT.findIndex(T=>T.m(c));
  if(k===tst){const out=TT[k].o();out.forEach(o=>Array.isArray(o)?tLog(o[0],o[1]):tLog(o));tst++;tRender2();
    if(tst===TT.length){tLog('¡Proyecto armado! Así empieza cualquier proyecto de Python.','n');mark('x_term')}return}
  if(k>=0&&k<tst){tLog('Ese paso ya lo hiciste.','n');return}
  if(k>tst){
    if(k===2&&!tfs.proj){tLog(tos==='win'?'cd : No se encuentra la ruta porque no existe.':'cd: no such file or directory: mi_proyecto','e');return}
    if(k===5&&!tvenv){tLog('Ojo: el entorno no está activo, así que se instalaría en el Python general de la compu. Activalo primero.','n');return}
    tLog('Bien escrito, pero todavía no. Primero: '+TT[tst].t.toLowerCase()+'.','n');return}
  if(/^(pip3?)\b/.test(w)){tLog('Revisá el comando: pip install requests o pip freeze > requirements.txt','e');return}
  tLog(tos==='win'?`${w} : El término '${w}' no se reconoce como nombre de un cmdlet, función o programa ejecutable.`:`zsh: command not found: ${w}`,'e');
  tLog('Revisá que esté bien escrito. Tocá "Ver pista" si te trabás.','n');
});
$('#thint').addEventListener('click',()=>{if(tst<TT.length){tLog('Pista: '+hv(TT[tst].h),'n');$('#tcmd').focus({preventScroll:true})}});
$('#treset2').addEventListener('click',tReset);
$('#tos').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;tos=b.dataset.t;$$('#tos button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));tReset()});
tReset();

quizRows($('#xq'),[
  ['.venv/',['El entorno virtual, con el Python y las librerías del proyecto','Una copia de seguridad automática de todo el código del proyecto','Una carpeta del sistema que guarda la configuración de la compu'],'El entorno virtual, con el Python y las librerías del proyecto','Se puede borrar y volver a crear; por eso no se sube a GitHub.'],
  ['requirements.txt',['La lista de librerías que usa el proyecto, para reinstalarlas','Los requisitos mínimos que necesita la compu para funcionar','La lista de tareas que todavía faltan hacer en el proyecto'],'La lista de librerías que usa el proyecto, para reinstalarlas','Con pip install -r requirements.txt otra persona arma el mismo entorno.'],
  ['.gitignore',['La lista de archivos que Git no tiene que guardar ni subir','La lista de errores que Python tiene que ignorar al ejecutar','Un registro de los archivos que se borraron del proyecto'],'La lista de archivos que Git no tiene que guardar ni subir','Por eso .venv/ va ahí adentro.'],
  ['from utilidades import saludar',['Trae la función saludar desde el archivo utilidades.py','Descarga de internet una librería llamada utilidades','Crea un archivo nuevo y vacío llamado utilidades.py'],'Trae la función saludar desde el archivo utilidades.py','Cada archivo .py es un módulo que podés importar.'],
  ['if __name__ == "__main__":',['Ejecuta ese bloque solo si corrés el archivo directamente','Hace que el programa se ejecute más rápido en la compu','Es una línea obligatoria al principio de todo archivo'],'Ejecuta ese bloque solo si corrés el archivo directamente','Si otro archivo lo importa, ese bloque no se ejecuta.']],null,
  (n,t)=>{const f=$('#xqfb');if(n===t){f.textContent='¡Todas bien! Ya podés leer la estructura de casi cualquier proyecto de Python.';f.className='fb win';mark('x_estr')}else{f.textContent=`${n} de ${t} correctas.`;f.className='fb'}});

const XCH=['Instalé Python y python --version (o python3 --version) muestra la versión','Instalé VS Code','Instalé la extensión Python de Microsoft','Creé una carpeta de proyecto y la abrí en VS Code','Creé el entorno virtual .venv y lo elegí como intérprete','Ejecuté un main.py con un print','Instalé Git e hice mi primer commit (opcional)'];
$('#xchk').innerHTML=XCH.map((t,i)=>`<li><label><input type="checkbox" data-x="${i}" ${store['xc'+i]?'checked':''}><span>${t}</span></label></li>`).join('');
function xChk(){const n=XCH.slice(0,6).filter((_,i)=>store['xc'+i]).length,f=$('#xchkfb');
  if(n===6){f.textContent='¡Tu compu está lista para programar! Desde ahora podés hacer todos los ejercicios del curso en VS Code.';f.className='fb win';mark('x_check')}else{f.textContent=`${n} de 6 pasos obligatorios.`;f.className='fb'}}
$('#xchk').addEventListener('change',e=>{const c=e.target.closest('[data-x]');if(!c)return;if(c.checked)store['xc'+c.dataset.x]=1;else delete store['xc'+c.dataset.x];save();xChk()});xChk();


/* ---------- Clase 10: archivos ---------- */
const W10b=mk3D($('#stage10b'),'clase-10',[0,1.2,7.2],[0,1.1,0],0.66,2.7);
let asheet=null,abusy=false,ahl=-1;const aused={};
function aLines(){return (vfs['diario.txt']||'').split('\n').filter((l,i,a)=>!(i===a.length-1&&l===''))}
function sheetTex(){
  const cv=document.createElement('canvas');cv.width=512;cv.height=600;const g=cv.getContext('2d');
  g.fillStyle='#f4eefa';g.fillRect(0,0,512,600);g.fillStyle='#ff8fa3';g.fillRect(0,0,512,64);
  g.fillStyle='#1a0f1f';g.font='700 30px "JetBrains Mono", monospace';g.textBaseline='middle';g.fillText('diario.txt',24,34);
  const L=aLines();g.strokeStyle='#d9cfe3';g.lineWidth=2;
  for(let i=0;i<11;i++){const y=100+i*46;g.beginPath();g.moveTo(20,y+20);g.lineTo(492,y+20);g.stroke()}
  if(!('diario.txt' in vfs)){g.fillStyle='#8f7aa8';g.font='italic 26px Inter, sans-serif';g.fillText('(el archivo todavía no existe)',36,150)}
  L.slice(-11).forEach((l,i)=>{const y=100+i*46;if(i===ahl){g.fillStyle='#ffd0da';g.fillRect(14,y-18,484,40)}g.fillStyle='#1a0f1f';
    let fs=24;g.font='500 '+fs+'px "JetBrains Mono", monospace';while(g.measureText(l).width>460&&fs>12){fs-=1;g.font='500 '+fs+'px "JetBrains Mono", monospace'}g.fillText(l||' ',28,y)});
  return new THREE.CanvasTexture(cv);
}
if(W10b){
  const desk=new THREE.Mesh(new THREE.BoxGeometry(5,0.14,2.2),new THREE.MeshLambertMaterial({color:0x31203d}));desk.position.set(0,-0.6,-0.4);W10b.sc.add(desk);
  asheet=new THREE.Mesh(new THREE.PlaneGeometry(2.6,3.05),new THREE.MeshBasicMaterial({map:sheetTex()}));asheet.position.set(0,1.0,0);asheet.rotation.x=-0.12;W10b.sc.add(asheet);
  W10b.tick=t=>{asheet.position.y=1.0+Math.sin(t/1200)*0.03};
}
function aRedraw(){if(asheet){asheet.material.map=sheetTex();asheet.material.needsUpdate=true}}
document.addEventListener('vfs',()=>{if(!abusy)aRedraw();aFiles()});
async function aOp(m){
  if(abusy)return;const txt=qfix($('#aline').value),code=$('#acode'),out=$('#aout'),msg=$('#amsg');
  if(m!=='r'&&!txt){setMsg2(msg,'Escribí un texto.','err');return}
  abusy=true;out.className='out';
  try{
    if(m==='r'){code.textContent='with open("diario.txt") as f:\n    print(f.read())';
      if(!('diario.txt' in vfs)){out.className='out err';out.textContent='FileNotFoundError: No such file or directory: \'diario.txt\'';setMsg2(msg,'Todavía no existe: primero escribí algo con "w" o "a".','err');return}
      out.textContent='';const L=aLines();for(let i=0;i<L.length;i++){ahl=Math.max(0,i-Math.max(0,L.length-11));aRedraw();out.textContent+=(i?'\n':'')+L[i];await wait(320)}ahl=-1;aRedraw();
      setMsg2(msg,`Se leyeron ${L.length} línea${L.length===1?'':'s'}. Leer no cambia el archivo.`,'win')}
    else{code.textContent=`with open("diario.txt", "${m}") as f:\n    f.write(${q(txt)} + "\\n")`;
      if(m==='w'){if(asheet)await tween(300,k=>{asheet.scale.y=1-k*0.95});vfsSet('diario.txt',txt+'\n');aRedraw();if(asheet)await tween(300,k=>{asheet.scale.y=0.05+k*0.95});
        setMsg2(msg,'"w" borró todo lo que había y escribió solo tu línea. Cuidado con este modo.','win')}
      else{vfsSet('diario.txt',(vfs['diario.txt']||'')+txt+'\n');ahl=Math.min(aLines().length,11)-1;aRedraw();await wait(600);ahl=-1;aRedraw();
        setMsg2(msg,'"a" agregó tu línea al final, sin borrar lo anterior.','win')}
      out.textContent=''}
    aused[m]=1;if(aused.w&&aused.a&&aused.r)mark('a_disco');else msg.textContent+=' Probá '+['w','a','r'].filter(k=>!aused[k]).map(k=>'"'+k+'"').join(' y ')+'.';
  }finally{abusy=false}
}
$('#aops').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)aOp(b.dataset.a)});
function aFiles(){
  const el=$('#afiles'),names=Object.keys(vfs).sort();
  el.innerHTML=names.length?names.map(n=>`<div><h4><span>${esc(n)}</span><button data-del="${esc(n)}">Borrar</button></h4><pre>${esc(vfs[n]||'(vacío)')}</pre></div>`).join(''):'<p style="color:var(--dusk)">Todavía no hay archivos. Ejecutá un programa que escriba uno.</p>';
}
$('#afiles').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(b)vfsDel(b.dataset.del)});
aFiles();
quizRows($('#modq'),[['sqrt(16)',['math','random','datetime'],'math','Raíz cuadrada: math.sqrt(16) da 4.0.'],['randint(1, 6)',['math','random','datetime'],'random','Un entero al azar, como tirar un dado.'],['date.today()',['math','random','datetime'],'datetime','La fecha de hoy.'],['choice(["a", "b", "c"])',['math','random','datetime'],'random','Elige un elemento al azar de una lista.'],['pi',['math','random','datetime'],'math','math.pi vale 3.14159…'],['shuffle(cartas)',['math','random','datetime'],'random','Mezcla una lista, como un mazo.']],null,
  (n,t)=>{const f=$('#modfb');if(n===t){f.textContent='¡Todas bien! Cuando necesites algo, buscá primero si ya existe un módulo que lo haga.';f.className='fb win';mark('a_mod')}else{f.textContent=`${n} de ${t} correctas.`;f.className='fb'}});


/* ---------- POO: criaturas compartidas ---------- */
const COLS={'marrón':0x9c6b4a,'gris':0x9a9aa6,'blanco':0xf4eefa,'negro':0x3a3440,'naranja':0xe8945a};
function critter(esp,col){
  const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:col}),dk=new THREE.MeshLambertMaterial({color:0x1a0f1f}),pk=new THREE.MeshLambertMaterial({color:0xff8fa3}),wh=new THREE.MeshLambertMaterial({color:0xf4eefa});
  const sp=new THREE.SphereGeometry(1,20,16);
  const add=(geo,mat,x,y,z,sx,sy,sz,rz)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);o.scale.set(sx,sy,sz);if(rz)o.rotation.z=rz;g.add(o);return o};
  if(esp==='vaca'){
    add(sp,wh,0,0.55,0,0.55,0.36,0.34);add(sp,dk,0.2,0.7,0.2,0.16,0.12,0.1);add(sp,dk,-0.25,0.5,0.25,0.12,0.1,0.08);
    add(sp,wh,0,0.72,0.42,0.26,0.24,0.26);add(sp,pk,0,0.62,0.63,0.16,0.1,0.08);
    [-1,1].forEach(s=>{add(new THREE.ConeGeometry(0.05,0.16,8),wh,s*0.15,0.98,0.4,1,1,1,-s*0.5);add(sp,dk,s*0.1,0.8,0.64,0.03,0.03,0.03)});
    [[-0.3,0.2],[0.3,0.2],[-0.3,-0.2],[0.3,-0.2]].forEach(([x,z])=>add(new THREE.CylinderGeometry(0.06,0.06,0.4,8),wh,x,0.2,z,1,1,1));
  }else{
    add(sp,m,0,0.36,0,0.36,0.28,0.3);add(sp,m,0,0.68,0.24,0.24,0.22,0.22);
    [-1,1].forEach(s=>{add(sp,dk,s*0.085,0.72,0.44,0.035,0.035,0.035);
      if(esp==='perro')add(sp,m,s*0.2,0.66,0.22,0.06,0.15,0.1,s*0.3);
      else if(esp==='gato')add(new THREE.ConeGeometry(0.08,0.18,4),m,s*0.12,0.9,0.24,1,1,1,-s*0.2);
      else add(sp,m,s*0.08,1.0,0.22,0.05,0.22,0.05,-s*0.1)});
    add(sp,pk,0,0.66,0.46,0.035,0.03,0.03);
    if(esp==='conejo')add(sp,wh,0,0.36,-0.3,0.08,0.08,0.08);
    else add(new THREE.CylinderGeometry(0.03,0.03,esp==='gato'?0.5:0.25,8),m,0,0.5,-0.3,1,1,1,0).rotation.x=-0.7;
  }
  return g;
}
async function hop(g){if(!g)return;const y0=g.position.y;await tween(380,k=>{g.position.y=y0+Math.sin(k*Math.PI)*0.35})}

/* ---------- Clase 12: fábrica de objetos ---------- */
const W12=mk3D($('#stage12'),'clase-12',[0,2.1,7],[0,0.65,0],0.62,3.7);
let objs=[],osel=-1,obusy=false;
const oslot=i=>-1.0+i*0.95;
if(W12){
  const bp=new THREE.Mesh(new THREE.BoxGeometry(1.3,1.3,1.3),new THREE.MeshBasicMaterial({color:0x8f7aa8,wireframe:true}));bp.position.set(-2.6,0.65,0);W12.sc.add(bp);
  label(W12,'class Mascota',null,'#b9a3d6',1.7,0.32,-2.6,1.55,0);
  const pg=new THREE.CylinderGeometry(0.42,0.46,0.12,28),pm=new THREE.MeshLambertMaterial({color:0x31203d});
  for(let i=0;i<5;i++){const p=new THREE.Mesh(pg,pm);p.position.set(oslot(i),-0.06,0);W12.sc.add(p)}
  W12.tick=t=>{bp.rotation.y=t/2400};
}
const deacc=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
function oVar(n){let v=deacc(n).toLowerCase().replace(/[^a-z0-9_]/g,'_').replace(/^_+|_+$/g,'')||'mascota';if(/^\d/.test(v))v='m_'+v;let w=v,i=2;while(objs.some(o=>o.v===w))w=v+i++;return w}
function oRender(){
  const head=['class Mascota:','    def __init__(self, nombre, especie, color, edad):','        self.nombre = nombre','        self.especie = especie','        self.color = color','        self.edad = edad',''];
  $('#ocode').textContent=head.concat(objs.map(o=>`${o.v} = Mascota(${q(o.nombre)}, ${q(o.esp)}, ${q(o.col)}, ${o.edad})`)).join('\n')+(objs.length?'':'\n# todavía no hay objetos: el molde solo no es ninguna mascota');
  $('#olist').innerHTML=objs.map((o,i)=>`<button data-o="${i}" class="${i===osel?'on':''}">${esc(o.v)}</button>`).join('');
  const o=objs[osel];
  $('#oattrs').innerHTML=o?['nombre','especie','color','edad'].map(a=>`${esc(o.v)}.${a} → <b>${esc(a==='edad'?String(o[a==='especie'?'esp':a==='color'?'col':a]):q(o[a==='especie'?'esp':a==='color'?'col':a]))}</b>`).join('<br>')+`<br>type(${esc(o.v)}) → <b>Mascota</b>`:'Tocá un objeto para ver sus atributos.';
}
$('#omake').addEventListener('click',async()=>{
  if(obusy)return;const nombre=qfix($('#onom').value).trim(),edad=parseInt($('#oedad').value,10),esp=$('#oesp').value,col=$('#ocol').value,msg=$('#omsg');
  if(!nombre){setMsg2(msg,'Poné un nombre.','err');return}if(isNaN(edad)||edad<0||edad>30){setMsg2(msg,'La edad tiene que ser un número entre 0 y 30.','err');return}
  if(objs.length>=5){setMsg2(msg,'La fábrica tiene lugar para 5. Tocá Vaciar para empezar de nuevo.','err');return}
  obusy=true;const o={v:oVar(nombre),nombre,esp,col,edad,g:null,lab:null};objs.push(o);osel=objs.length-1;oRender();
  if(W12){const i=objs.length-1,g=critter(esp,COLS[col]);g.position.set(-2.6,0.2,0);g.scale.set(0.1,0.1,0.1);W12.sc.add(g);o.g=g;
    await tween(700,k=>{const s=0.1+0.9*k;g.scale.set(s,s,s);g.position.x=-2.6+(oslot(i)+2.6)*k;g.position.y=0.2*(1-k)+Math.sin(k*Math.PI)*0.6});
    o.lab=label(W12,nombre,null,'#ffffff',0.95,0.26,oslot(i),1.3,0)}
  setMsg2(msg,`Se creó el objeto ${o.v}. __init__ guardó sus 4 atributos.`,'win');
  if(objs.length>=2)mark('o_fab');else msg.textContent+=' Creá otro: mismo molde, datos distintos.';
  obusy=false;
});
$('#olist').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;osel=+b.dataset.o;oRender();hop(objs[osel].g)});
$('#oclear').addEventListener('click',()=>{if(obusy)return;if(W12)objs.forEach(o=>{W12.sc.remove(o.g);W12.sc.remove(o.lab)});objs=[];osel=-1;oRender();setMsg2($('#omsg'),'')});
oRender();
quizRows($('#oq'),[['class Mascota:',0,'Define el molde','Es la plantilla: todavía no existe ninguna mascota.'],['toby = Mascota("Toby", 3)',0,'Crea un objeto','Usa el molde y guarda el objeto nuevo en la variable toby.'],['self.edad = edad',0,'Guarda un atributo','Dentro de __init__, guarda el dato en este objeto.'],['print(toby.edad)',0,'Lee un atributo','Con el punto accedés a los datos del objeto.'],['mia = Mascota("Mia", 2)',0,'Crea un objeto','Otro objeto, distinto de toby, hecho con el mismo molde.']],['Define el molde','Crea un objeto','Guarda un atributo','Lee un atributo'],
  (n,t)=>{const f=$('#oqfb');if(n===t){f.textContent='¡Todas bien! Molde, objeto, atributo: ya hablás el idioma de la POO.';f.className='fb win';mark('o_ana')}else{f.textContent=`${n} de ${t} correctas.`;f.className='fb'}});

/* ---------- Clase 13: cuenta bancaria ---------- */
const W13=mk3D($('#stage13'),'clase-13',[0,2.3,6.6],[0,1.15,0],0.62,1.5);
let msaldo=0,mmode=0,mbusy2=false,coins=[],jarM=null,slab=null;const mseen={};
const MC=[['class Cuenta:','    def __init__(self, titular):','        self.titular = titular','        self.saldo = 0','','    def depositar(self, monto):','        self.saldo += monto','','    def retirar(self, monto):','        self.saldo -= monto'],
  ['class Cuenta:','    def __init__(self, titular):','        self.titular = titular','        self._saldo = 0','','    def depositar(self, monto):','        if monto > 0:','            self._saldo += monto','','    def retirar(self, monto):','        if monto > self._saldo:','            print("Saldo insuficiente")','            return False','        self._saldo -= monto','        return True','','    def __str__(self):','        return f"Cuenta de {self.titular}: ${self._saldo}"']];
if(W13){
  jarM=new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:0.18,side:THREE.DoubleSide});
  const jar=new THREE.Mesh(new THREE.CylinderGeometry(0.95,0.95,2.6,32,1,true),jarM);jar.position.y=1.3;W13.sc.add(jar);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.05,0.12,32),new THREE.MeshLambertMaterial({color:0x31203d}));base.position.y=-0.06;W13.sc.add(base);
  slab=label(W13,'saldo: $0',null,'#ffffff',2.4,0.42,0,2.95,0);
}
function mSet(n){
  msaldo=n;if(!W13)return;const want=Math.max(0,Math.min(24,Math.floor(n/1000)));
  while(coins.length>want)W13.sc.remove(coins.pop());
  const cg=new THREE.CylinderGeometry(0.62,0.62,0.09,28);
  while(coins.length<want){const i=coins.length,c=new THREE.Mesh(cg,new THREE.MeshLambertMaterial({color:i%2?0xffd0da:0xf4eefa}));c.position.set((i%3-1)*0.06,0.06+i*0.1,(i%2)*0.05);W13.sc.add(c);coins.push(c)}
  jarM.color.setHex(n<0?0xffb4a2:0xffffff);jarM.opacity=n<0?0.4:0.18;relabel(slab,`saldo: $${n}`,null,n<0?'#ffb4a2':'#ffffff');
}
function mRender(hl){$$('#mtabs2 button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.m===mmode)));hlLines($('#mcode2'),MC[mmode],hl)}
async function mShake(){if(!W13)return;await tween(400,k=>{coins.forEach(c=>{c.position.x=Math.sin(k*40)*0.05*(1-k)})})}
$('#mtabs2').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b||mbusy2)return;mmode=+b.dataset.m;mSet(0);mRender(-1);setMsg2($('#mmsg2'),mmode?'Versión protegida: el saldo es _saldo y retirar() controla. Probá romperla.':'Versión sin proteger: el saldo es un atributo común. Probá romperla.')});
$('#mops').addEventListener('click',async e=>{const b=e.target.closest('[data-o]');if(!b||mbusy2)return;const op=b.dataset.o,msg=$('#mmsg2'),a=parseInt($('#mmonto').value,10);
  if(op!=='hack'&&(isNaN(a)||a<=0)){setMsg2(msg,'Escribí un monto mayor que 0.','err');return}
  mbusy2=true;
  try{
    const S=()=>`print(cuenta) → Cuenta de Ana: $${msaldo}`;
    if(op==='dep'){mRender(mmode?7:6);mSet(msaldo+a);setMsg2(msg,`depositar(${a}) sumó al saldo. ${S()}`,'win');mseen.dep=1}
    else if(op==='ret'){
      if(mmode===1&&a>msaldo){mRender(11);await mShake();setMsg2(msg,`Saldo insuficiente: retirar(${a}) no dejó que la cuenta quede en negativo. ${S()}`,'err');mseen.rej=1}
      else{mRender(mmode?13:9);mSet(msaldo-a);setMsg2(msg,msaldo<0?`¡La cuenta quedó en $${msaldo}! Sin controles, retirar() resta lo que sea.`:`retirar(${a}) restó del saldo. ${S()}`,msaldo<0?'err':'win');mseen.ret=1}}
    else{
      if(mmode===0){mRender(-1);mSet(-5000);setMsg2(msg,'cuenta.saldo = -5000 funcionó: cualquier parte del programa puede romper el dato sin pasar por ningún control.','err')}
      else{mRender(-1);await mShake();setMsg2(msg,'Con _saldo, el resto del programa sabe que no debe tocarlo y usa depositar() y retirar(). Python no lo prohíbe del todo: es un acuerdo entre programadores, y por eso hay que respetarlo.','win')}
      mseen.hack=1}
    if(mseen.dep&&mseen.ret&&mseen.rej)mark('m_cuenta');else if(!mseen.rej)msg.textContent+=' Probá en la versión protegida retirar más de lo que hay.';
  }finally{mbusy2=false}});
mRender(-1);mSet(0);
quizRows($('#mq'),[['Un método es una función que pertenece a una clase',0,'Verdadero','Va adentro de la clase y trabaja con los datos del objeto.'],['Al llamar un método hay que pasar self: cuenta.depositar(self, 100)',0,'Falso','Python pasa self solo: se escribe cuenta.depositar(100).'],['_saldo con guion bajo significa "esto es interno, no lo toques desde afuera"',0,'Verdadero','Es una convención que todos los programadores de Python respetan.'],['__str__ define cómo se ve el objeto al hacer print',0,'Verdadero','Tiene que devolver un texto con return.'],['Encapsular es poner todo el programa en una sola función',0,'Falso','Encapsular es esconder los datos internos y usarlos a través de métodos.']],['Verdadero','Falso'],
  (n,t)=>{const f=$('#mqfb');if(n===t){f.textContent='¡Todas bien! Métodos, self, __str__ y encapsulamiento: el corazón de la POO.';f.className='fb win';mark('m_priv')}else{f.textContent=`${n} de ${t} correctas.`;f.className='fb'}});

/* ---------- Clase 14: herencia ---------- */
const W14=mk3D($('#stage14'),'clase-14',[0,2.4,7.6],[0,1.15,0],0.62,3.2);
const HK=['Animal','Perro','Gato','Vaca'],HX={Perro:-2.2,Gato:0,Vaca:2.2},HN={Perro:'Toby',Gato:'Mia',Vaca:'Lola'},HS={Perro:'¡Guau!',Gato:'¡Miau!',Vaca:'¡Muu!'};
const HC={Animal:['class Animal:','    def __init__(self, nombre):','        self.nombre = nombre','','    def hablar(self):','        return "..."','','    def dormir(self):','        return f"{self.nombre}: Zzz"'],
  Perro:['class Perro(Animal):','    def hablar(self):','        return "¡Guau!"','    # __init__ y dormir() los hereda de Animal'],
  Gato:['class Gato(Animal):','    def hablar(self):','        return "¡Miau!"','    # __init__ y dormir() los hereda de Animal'],
  Vaca:['class Vaca(Animal):','    def __init__(self, nombre, litros):','        super().__init__(nombre)','        self.litros = litros','','    def hablar(self):','        return "¡Muu!"','    # dormir() lo hereda de Animal']};
let hcur='Animal',hbusy=false;const hseen={},hcr={},hbub={};
if(W14){
  const box=(w,col,x,y,t,tc)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,0.5,0.5),new THREE.MeshLambertMaterial({color:col}));m.position.set(x,y,0);W14.sc.add(m);label(W14,t,null,tc,w*0.9,0.3,x,y,0.26);return m};
  box(1.9,0x8f7aa8,0,2.75,'Animal','#1a0f1f');
  ['Perro','Gato','Vaca'].forEach(k=>{box(1.4,0xff8fa3,HX[k],1.75,k,'#1a0f1f');
    const pts=[new THREE.Vector3(0,2.5,0),new THREE.Vector3(HX[k],2.0,0)];W14.sc.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xcdbfd9})));
    const g=critter(k.toLowerCase(),k==='Perro'?COLS['marrón']:COLS['naranja']);g.position.set(HX[k],0,0.3);W14.sc.add(g);hcr[k]=g;
    const b=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.36),new THREE.MeshBasicMaterial({map:wtex(' ','#ffffff','#1a0f1f',512,115),transparent:true}));b.position.set(HX[k],1.22,0.7);b.visible=false;W14.sc.add(b);hbub[k]=b});
}
function hRender(){$('#htabs').innerHTML=HK.map(k=>`<button data-h="${k}" aria-pressed="${k===hcur}">${k}</button>`).join('');hlLines($('#hcode'),HC[hcur],-1)}
$('#htabs').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(!b)return;hcur=b.dataset.h;hRender()});
async function hAll(kind){
  if(hbusy)return;hbusy=true;const msg=$('#hmsg');
  for(const k of ['Perro','Gato','Vaca']){const t=kind==='h'?`${HN[k]}: ${HS[k]}`:`${HN[k]}: Zzz`;
    if(W14){const b=hbub[k];b.material.map=wtex(t,'#ffffff','#1a0f1f',512,115);b.material.needsUpdate=true;b.visible=true;hop(hcr[k])}
    hcur=k;$('#htabs').innerHTML=HK.map(x=>`<button data-h="${x}" aria-pressed="${x===hcur}">${x}</button>`).join('');
    const C=kind==='h'?HC[k]:HC.Animal,i=kind==='h'?C.findIndex(l=>/return "/.test(l)):8;hlLines($('#hcode'),C,i);if(kind==='d'){hcur='Animal';$('#htabs').innerHTML=HK.map(x=>`<button data-h="${x}" aria-pressed="${x===hcur}">${x}</button>`).join('')}
    await wait(650)}
  setMsg2(msg,kind==='h'?'Polimorfismo: la misma llamada a.hablar(), tres respuestas distintas. Cada clase hija sobrescribió hablar().':'Herencia: ninguna clase hija escribió dormir(). Todas usan la de Animal, sin repetir código.','win');
  hseen[kind]=1;if(hseen.h&&hseen.d)mark('h_arbol');else msg.textContent+=kind==='h'?' Ahora probá dormir().':' Ahora probá hablar().';
  setTimeout(()=>{if(W14)Object.values(hbub).forEach(b=>{b.visible=false})},2600);hbusy=false;
}
$('#hhablar').addEventListener('click',()=>hAll('h'));$('#hdormir').addEventListener('click',()=>hAll('d'));hRender();
quizRows($('#hq'),[['Perro y Animal',0,'Herencia','Un perro es un animal.'],['Auto y Rueda',0,'No: tiene un','Un auto tiene ruedas: las guarda como atributo.'],['Alumno y Persona',0,'Herencia','Un alumno es una persona.'],['Biblioteca y Libro',0,'No: tiene un','La biblioteca tiene libros: una lista de objetos Libro.'],['Triángulo y Figura',0,'Herencia','Un triángulo es una figura.'],['Celular y Batería',0,'No: tiene un','El celular tiene una batería.']],['Herencia','No: tiene un'],
  (n,t)=>{const f=$('#hqfb');if(n===t){f.textContent='¡Todas bien! "Es un" → herencia. "Tiene un" → un objeto adentro de otro (composición, que se ve a fondo en la versión 2).';f.className='fb win';mark('h_poli')}else{f.textContent=`${n} de ${t} correctas.`;f.className='fb'}});

/* ---------- Clase 15: biblioteca ---------- */
const W15=mk3D($('#stage15'),'clase-15',[0,1.7,6.6],[0,1.0,0],0.62,2.5);
const ZB=[['Rayuela','Cortázar',0xff8fa3,'#ff8fa3'],['Ficciones','Borges',0x8f7aa8,'#8f7aa8'],['Martín Fierro','Hernández',0xb9a3d6,'#b9a3d6'],['El túnel','Sabato',0xf4eefa,'#f4eefa'],['Cien años de soledad','García Márquez',0xffd0da,'#ffd0da']];
const zst=ZB.map(()=>({by:null,m:null,lab:null}));let zsel=0,zbusy=false;const zseen={};
function spine(t,a,css){const cv=document.createElement('canvas');cv.width=128;cv.height=512;const g=cv.getContext('2d');g.fillStyle=css;g.fillRect(0,0,128,512);g.translate(64,256);g.rotate(-Math.PI/2);g.fillStyle='#1a0f1f';g.textAlign='center';g.textBaseline='middle';
  let fs=40;do{g.font='700 '+fs+'px Inter, sans-serif';fs-=2}while(g.measureText(t).width>460&&fs>16);g.fillText(t,0,-14);g.font='500 24px Inter, sans-serif';g.fillText(a,0,26);return new THREE.CanvasTexture(cv)}
if(W15){
  const wood=new THREE.MeshLambertMaterial({color:0x31203d});
  [0,2.3].forEach(y=>{const b=new THREE.Mesh(new THREE.BoxGeometry(4.4,0.12,1.2),wood);b.position.set(0,y-0.06,0);W15.sc.add(b)});
  ZB.forEach(([t,a,hex,css],i)=>{const h=1.75+(i%3)*0.15,mt=new THREE.MeshLambertMaterial({color:hex});
    const m=new THREE.Mesh(new THREE.BoxGeometry(0.62,h,1),[mt,mt,mt,mt,new THREE.MeshLambertMaterial({map:spine(t,a,css)}),mt]);m.position.set(-1.6+i*0.8,h/2,0);W15.sc.add(m);zst[i].m=m;zst[i].h=h});
}
function zRender(){$('#zbooks').innerHTML=ZB.map((b,i)=>`<button data-z="${i}" aria-pressed="${i===zsel}" class="${zst[i].by?'out':''}">${esc(b[0])}</button>`).join('')}
$('#zbooks').addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b)return;zsel=+b.dataset.z;zRender()});
async function zMove(i,out){const st=zst[i];if(!st.m)return;const z0=st.m.position.z,z1=out?0.9:0,r0=st.m.rotation.x,r1=out?-0.25:0;await tween(450,k=>{st.m.position.z=z0+(z1-z0)*k;st.m.rotation.x=r0+(r1-r0)*k})}
async function zAct(kind){
  if(zbusy)return;const i=zsel,[t]=ZB[i],st=zst[i],socio=qfix($('#zsocio').value).trim()||'Ana',msg=$('#zmsg');zbusy=true;
  try{
    if(kind==='p'){$('#zcode').textContent=`bib.prestar(${q(t)}, ${q(socio)})`;
      if(st.by){setMsg2(msg,`${t} no está disponible: lo tiene ${st.by}. Libro.prestar() devolvió False y la Biblioteca avisó.`,'err');zseen.rej=1;if(st.m)await tween(300,k=>{st.m.position.x=-1.6+i*0.8+Math.sin(k*30)*0.04*(1-k)})}
      else{st.by=socio;await zMove(i,true);if(W15)st.lab=label(W15,'prestado a '+socio,null,'#ffb4a2',1.6,0.26,-1.6+i*0.8,st.h+0.25,1.0);setMsg2(msg,`Prestado: ${t}. El objeto Libro ahora tiene prestado = True.`,'win');zseen.p=1}}
    else{$('#zcode').textContent=`bib.devolver(${q(t)})`;
      if(!st.by){setMsg2(msg,`${t} no estaba prestado: no hay nada que devolver.`,'err')}
      else{st.by=null;if(st.lab&&W15)W15.sc.remove(st.lab);st.lab=null;await zMove(i,false);setMsg2(msg,`${t} volvió al estante: prestado = False.`,'win');zseen.d=1}}
    zRender();if(zseen.p&&zseen.d&&zseen.rej)mark('z_demo');else if(zseen.p&&!zseen.rej)msg.textContent+=' Probá prestar uno que ya está prestado.';
  }finally{zbusy=false}
}
$('#zprest').addEventListener('click',()=>zAct('p'));$('#zdev').addEventListener('click',()=>zAct('d'));zRender();
quizRows($('#zq'),[['Guardar el título y el autor',0,'Libro','Son datos de cada libro.'],['Saber si está prestado',0,'Libro','Cada libro conoce su propio estado.'],['Cambiar a prestado o disponible',0,'Libro','Los métodos prestar() y devolver() son del libro.'],['Tener la lista de todos los libros',0,'Biblioteca','La biblioteca tiene libros.'],['Buscar un libro por título',0,'Biblioteca','Recorre su lista de libros.'],['Guardar todo en un archivo',0,'Biblioteca','Ella conoce todos los libros, así que los puede escribir.']],['Libro','Biblioteca'],
  (n,t)=>{const f=$('#zqfb');if(n===t){f.textContent='¡Diseño listo! Cada clase se encarga de lo suyo: eso hace que el programa sea fácil de entender y de cambiar.';f.className='fb win';mark('z_plan')}else{f.textContent=`${n} de ${t} correctas.`;f.className='fb'}});

/* ---------- Navegación entre clases ---------- */
/* Lenguajes de la portada: para sumar uno, se agrega acá y se crean sus clases */
const LANGS=[
  {k:'python',name:'Python',ext:'.py',c:'#ff8fa3',on:true,desc:'Desde cero hasta tus primeros programas con objetos. El lenguaje más usado para empezar, y para datos e inteligencia artificial.',meta:'16 clases · Principiante · Incluye introducción a POO'},
  {k:'javascript',name:'JavaScript',ext:'.js',c:'#b9a3d6',on:false,desc:'El lenguaje de la web: páginas interactivas, botones, formularios y animaciones en el navegador.',meta:'Próximamente'},
  {k:'typescript',name:'TypeScript',ext:'.ts',c:'#8f7aa8',on:false,desc:'JavaScript con tipos: detecta errores antes de ejecutar y ordena proyectos grandes.',meta:'Próximamente'}
];
function renderLangs(){
  const el=document.getElementById('langs');if(!el)return;
  const all=Object.values(LESS).flatMap(L=>L.ck),done=all.filter(k=>store[k]).length,last=LESS[store.last]?store.last:null;
  el.innerHTML=LANGS.map(L=>{
    const emb=`<div class="emb" style="--c:${L.c}" aria-hidden="true"><span><i>{</i>${L.ext}<i>}</i></span></div>`;
    if(!L.on)return `<article class="lang soon"><span class="pill">Próximamente</span>${emb}<h2>${L.name}</h2><p>${L.desc}</p><span class="go">En preparación</span></article>`;
    const pct=all.length?Math.round(done/all.length*100):0;
    return `<article class="lang on"><span class="pill">Disponible</span>${emb}<h2>${L.name}</h2><p>${L.desc}</p><p class="meta">${L.meta}${done?` · ${pct}% completado`:''}</p>
      ${done?`<div class="pb2"><i style="width:${pct}%"></i></div>`:''}<a class="go" href="#${last||'clase-0'}" style="${done?'':'margin-top:auto'}">${last?'Continuar · Clase '+LESS[last].n:'Empezar el curso'}</a></article>`}).join('');
}
function show(id,scrollTop){
  cur=id;$$('.lesson').forEach(m=>{m.hidden=m.id!==id});
  const home=id==='inicio';
  $$('.course-only').forEach(e=>{e.hidden=home});$('#progw').hidden=home;$('#nav').parentElement.hidden=home;
  $('#bcl').textContent=home?'':'· Python · Clase '+LESS[id].n;
  $('#nav').innerHTML=home?'':LESS[id].nav.map(([h,t])=>`<a href="#${h}">${t}</a>`).join('');
  if(!home&&store.last!==id){store.last=id;save()}updProg();if(scrollTop)window.scrollTo(0,0);
}
function route(){
  const h=decodeURIComponent(location.hash.slice(1));
  if(h==='inicio'){location.href='/';return}
  if(LESS[h]){show(h,true);return}
  const el=h&&document.getElementById(h),m=el&&el.closest('.lesson');
  if(m&&m.id!==cur){show(m.id);requestAnimationFrame(()=>el.scrollIntoView())}
}
window.addEventListener('hashchange',route);
// Los links internos (secciones y clases) no suman entradas al historial: así "Atrás" sale del curso
// y vuelve a la página anterior (el inicio) en lugar de recorrer secciones una por una.
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
  const h=decodeURIComponent(a.getAttribute('href').slice(1));if(!h)return;
  if(h==='inicio'){e.preventDefault();location.href='/';return}
  const el=document.getElementById(h);if(!el)return;
  e.preventDefault();
  history.replaceState(history.state,'','#'+h);
  if(LESS[h]){show(h,true);return}
  const m=el.closest('.lesson');
  if(m&&m.id!==cur){show(m.id);requestAnimationFrame(()=>el.scrollIntoView())}else el.scrollIntoView();
});

buildLevel();renderProg();
{const h0=decodeURIComponent(location.hash.slice(1));show(LESS[h0]?h0:(LESS[store.last]?store.last:'clase-0'));route();
// Si se entró a /python sin #, la dirección refleja la clase abierta (sin sumar una entrada al historial; se conserva el estado de Next).
if(!h0)history.replaceState(history.state,'','#'+cur);}
}
