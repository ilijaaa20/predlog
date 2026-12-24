import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';
const hero=document.querySelector('.hero'),cv=hero&&hero.querySelector('canvas');
if(cv)try{
const still=document.documentElement.classList.contains('still'),small=innerWidth<760;
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,small?1.5:1.75));R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
const S=new THREE.Scene();S.background=new THREE.Color(0x0b1a12);S.fog=new THREE.Fog(0x0b1a12,9,30);
const C=new THREE.PerspectiveCamera(42,1,.1,60);
S.add(new THREE.HemisphereLight(0xfff6ea,0x6b7d6c,1.9));
const key=new THREE.DirectionalLight(0xffe6c4,2.3);key.position.set(-4,7,9);S.add(key);
const glow=new THREE.PointLight(0xffc985,60,16,1.7);glow.position.set(0,2.6,-9);S.add(glow);
const N=6,GAP=1.9,END=-N*GAP;
const archPath=(w,h,P)=>{P.moveTo(-w,0);P.lineTo(-w,h);P.absarc(0,h,w,Math.PI,0,true);P.lineTo(w,0);P.closePath();return P};
const ivory=new THREE.MeshStandardMaterial({color:0xf6efe2,roughness:.7}),gold=new THREE.MeshStandardMaterial({color:0xc9a15c,metalness:.75,roughness:.35,emissive:0x3a2608});
for(let i=0;i<N;i++){const w=1.72,h=2.15,t=.26;
 const s=archPath(w+t,h,new THREE.Shape());s.holes.push(archPath(w,h,new THREE.Path()));
 const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.32,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:40}),ivory);m.position.z=-i*GAP;S.add(m);
 const s2=archPath(w+.035,h,new THREE.Shape());s2.holes.push(archPath(w-.01,h,new THREE.Path()));
 const g=new THREE.Mesh(new THREE.ExtrudeGeometry(s2,{depth:.4,bevelEnabled:false,curveSegments:40}),gold);g.position.z=-i*GAP-.02;S.add(g)}
const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,50),new THREE.MeshStandardMaterial({color:0x14291f,roughness:.42,metalness:.25}));floor.rotation.x=-Math.PI/2;floor.position.z=-10;S.add(floor);
const run=new THREE.Mesh(new THREE.PlaneGeometry(2.3,30),new THREE.MeshStandardMaterial({color:0xe9dfcd,roughness:.95}));run.rotation.x=-Math.PI/2;run.position.set(0,.006,-3);S.add(run);
/* cvet: tri kruga savijenih latica */
const flower=()=>{const M=small?3:4,v=[],ix=[];[[6,.52,.16,0],[5,.4,.42,.5],[4,.24,.72,.2]].forEach(([n,r,up,o])=>{for(let k=0;k<n;k++){const a=(k/n)*6.283+o,b=v.length/3;for(let y=0;y<=M;y++)for(let x=0;x<=M;x++){const u=x/M-.5,q=y/M,wd=Math.sin(Math.PI*(.16+q*.72))*r*1.15,px=u*wd,rr=q*r,z=up*r*q*q*2+Math.abs(u)*.16*r+q*.03;v.push(Math.cos(a)*rr-Math.sin(a)*px,Math.sin(a)*rr+Math.cos(a)*px,z)}for(let y=0;y<M;y++)for(let x=0;x<M;x++){const W=M+1,i=b+y*W+x;ix.push(i,i+1,i+W,i+1,i+W+1,i+W)}}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const cnt=small?620:1150,F=new THREE.InstancedMesh(flower(),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.78,side:THREE.DoubleSide,emissive:0x6b5a52}),cnt);
const ls=new THREE.Shape();ls.moveTo(0,-.17);ls.quadraticCurveTo(.11,-.02,0,.2);ls.quadraticCurveTo(-.11,-.02,0,-.17);const lg=new THREE.ShapeGeometry(ls,6);{const a=lg.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,-Math.abs(a.getX(i))*.7);lg.computeVertexNormals()}const L=new THREE.InstancedMesh(lg,new THREE.MeshStandardMaterial({color:0x3c6647,roughness:.75,side:THREE.DoubleSide}),cnt);
const O=new THREE.Object3D(),cols=[0xffffff,0xfdf3ea,0xf6cfd0,0xefb1b8,0xfffaf2],K=new THREE.Color();
const len=2.15*2+Math.PI*1.85;
for(let i=0;i<cnt;i++){const a=Math.floor(Math.pow(rnd(),1.5)*N);let d=rnd()*len;/* gušće pri dnu i sa strane */if(rnd()<.6)d=rnd()<.5?rnd()*2.3:len-rnd()*2.3;
 let x,y;const w=1.85;if(d<2.15){x=-w;y=d}else if(d>len-2.15){x=w;y=len-d}else{const t=Math.PI-(d-2.15)/w;x=Math.cos(t)*w;y=2.15+Math.sin(t)*w}
 const sp=y<1.2?.34:.22;x+=(rnd()-.35)*sp*1.5*Math.sign(x||1);y=Math.max(.08,y+(rnd()-.5)*sp*1.5);if(Math.abs(x)<1.5&&y<2.6)x=Math.sign(x)*1.52;
 const z=-a*GAP+.36+rnd()*.24;O.position.set(x,y,z);O.rotation.set((rnd()-.5)*1.1,(rnd()-.5)*1.1,rnd()*6.28);O.scale.setScalar((.2+rnd()*.24)*(y>2.3?.85:1));O.updateMatrix();F.setMatrixAt(i,O.matrix);F.setColorAt(i,K.set(cols[Math.floor(rnd()*5)]));
 O.position.set(x+(rnd()-.5)*.4,Math.max(.06,y+(rnd()-.5)*.4),z-.12);O.rotation.set((rnd()-.5)*1.4,(rnd()-.5)*1.4,rnd()*6.28);O.scale.setScalar(.8+rnd()*.7);O.updateMatrix();L.setMatrixAt(i,O.matrix)}
S.add(F,L);
/* lampice + latice u vazduhu */
const bp=[];for(let i=0;i<150;i++)bp.push((rnd()-.5)*14,3+rnd()*3.6,3-rnd()*20);const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(bp,3));
const dot=document.createElement('canvas');dot.width=dot.height=64;const dc=dot.getContext('2d'),gr=dc.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#fff');gr.addColorStop(.25,'rgba(255,214,150,.9)');gr.addColorStop(1,'rgba(255,190,110,0)');dc.fillStyle=gr;dc.fillRect(0,0,64,64);
S.add(new THREE.Points(bg,new THREE.PointsMaterial({map:new THREE.CanvasTexture(dot),size:.26,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})));
const PN=small?40:80,pg=new THREE.CircleGeometry(.055,14);pg.scale(.75,1.2,1);const P=new THREE.InstancedMesh(pg,new THREE.MeshStandardMaterial({color:0xf7d5d5,side:THREE.DoubleSide,emissive:0x331d1d}),PN);P.frustumCulled=false;const pd=[...Array(PN)].map(()=>[(rnd()-.5)*5,rnd()*5,5-rnd()*16,rnd()*6,.12+rnd()*.2]);S.add(P);
/* fotografija na kraju prolaza */
const ps=archPath(1.98,2.15,new THREE.Shape()),pgm=new THREE.ShapeGeometry(ps,48),uv=pgm.attributes.uv,pp=pgm.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+1.98)/3.96,.0+(pp.getY(i))/4.13*.78+.12);
const pm=new THREE.MeshBasicMaterial({color:0xffffff,fog:false,toneMapped:false}),ph=new THREE.Mesh(pgm,pm);ph.position.z=END+.9;
new THREE.TextureLoader().load(hero.dataset.photo,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;pm.map=t;pm.needsUpdate=true;S.add(ph);hero.classList.add('on');if(still)draw(0)});
let wide=true;const size=()=>{const w=hero.clientWidth,h=hero.querySelector('.st').clientHeight;R.setSize(w,h,false);C.aspect=w/h;wide=C.aspect>1;C.updateProjectionMatrix();if(still)draw(0)};addEventListener('resize',size);
let p=0,mx=0,vis=true;addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mx=e.clientX/innerWidth-.5});new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(hero);
const draw=t=>{const r=hero.getBoundingClientRect(),q=still?0:Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));p+=(q-p)*.12;const e=p*p*(3-2*p);
 const z0=wide?8.6:11.4,z1=END+.9+(wide?5.4:5.3);C.position.set((wide?-2.5:0)*(1-e)+mx*.5*(1-e),(wide?1.75:1.25)+(2.05-(wide?1.75:1.25))*e,z0+(z1-z0)*e);C.lookAt((wide?-2.5:0)*(1-e),(wide?2.05:1.15)*(1-e)+2.05*e,-6);
 for(let i=0;i<PN;i++){const d=pd[i],y=5-((d[1]+t*d[4]*1.6)%5);O.position.set(d[0]+Math.sin(t*.7+d[3])*.35,y,d[2]);O.rotation.set(t*d[4]*3+d[3],t*d[4]*4,d[3]);O.scale.setScalar(1);O.updateMatrix();P.setMatrixAt(i,O.matrix)}P.instanceMatrix.needsUpdate=true;R.render(S,C)};
size();if(!still)R.setAnimationLoop(t=>{if(vis)draw(t/1000)});
}catch(e){console.warn('3D nije dostupan, ostaje fotografija',e)}
