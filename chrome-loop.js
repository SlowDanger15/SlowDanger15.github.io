import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const host=document.getElementById('chrome-loop');
if(host && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
 host.appendChild(renderer.domElement);
 const scene=new THREE.Scene();
 const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.z=7.2;
 const pmrem=new THREE.PMREMGenerator(renderer);
 scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;
 [[0x22d3ee,-6,3,4],[0x67e8f9,6,2,3],[0x155e75,3,-5,4],[0xe0f2fe,-4,-4,5],[0x6366f1,5,-3,2]].forEach(([c,x,y,z])=>{
  const l=new THREE.PointLight(c,90);l.position.set(x,y,z);scene.add(l)});
 const mat=new THREE.MeshPhysicalMaterial({metalness:1,roughness:.06,iridescence:1,
  iridescenceIOR:1.35,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.5});
 const group=new THREE.Group();scene.add(group);
 const loop1=new THREE.Mesh(new THREE.TorusKnotGeometry(1.35,.42,300,44,2,3),mat);
 const loop2=new THREE.Mesh(new THREE.TorusKnotGeometry(1.05,.34,300,44,2,3),mat.clone());
 loop2.material.iridescenceIOR=1.45;loop2.rotation.set(Math.PI/2.4,.6,0);loop2.position.set(.55,-.25,-.4);
 group.add(loop1,loop2);
 const N=650,pos=new Float32Array(N*3);
 for(let i=0;i<N;i++){const r=2.6+Math.random()*3.4,a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1);
  pos[i*3]=r*Math.sin(b)*Math.cos(a);pos[i*3+1]=r*Math.sin(b)*Math.sin(a);pos[i*3+2]=r*Math.cos(b)-1}
 const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const dust=new THREE.Points(dg,new THREE.PointsMaterial({color:0xa5f3fc,size:.028,transparent:true,opacity:.75}));
 scene.add(dust);
 function resize(){const w=host.clientWidth,h=host.clientHeight||w;renderer.setSize(w,h)}
 new ResizeObserver(resize).observe(host);resize();
 let mx=0,my=0,hover=0,hoverTarget=0;
 addEventListener('pointermove',e=>{
  mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;
  const r=host.getBoundingClientRect();
  const d=Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2));
  const R=r.width*.55;
  hoverTarget=d<R?1:Math.max(0,1-(d-R)/280)},{passive:true});
 let visible=true;
 new IntersectionObserver(es=>es.forEach(e=>visible=e.isIntersecting)).observe(host);
 const clock=new THREE.Clock();
 (function animate(){requestAnimationFrame(animate);if(!visible)return;
  const t=clock.getElapsedTime();
  hover+=(hoverTarget-hover)*.06;
  loop1.rotation.set(t*(.22+hover*.55),t*(.3+hover*.8),t*.12);
  loop2.rotation.set(Math.PI/2.4+t*(.18+hover*.45),.6-t*(.26+hover*.7),t*.15);
  group.scale.setScalar(1+Math.sin(t*1.3)*.035+hover*.14);
  mat.iridescenceIOR=1.35+hover*.5;loop2.material.iridescenceIOR=1.45+hover*.5;
  mat.roughness=.06-hover*.035;
  group.position.y=Math.sin(t*.8)*.12;
  group.rotation.y+=(mx*(.9+hover*.8)-group.rotation.y)*(.04+hover*.05);
  group.rotation.x+=(my*(.7+hover*.6)-group.rotation.x)*(.04+hover*.05);
  dust.rotation.y=t*(.03+hover*.22);dust.rotation.x=t*.012;
  dust.material.opacity=.75+hover*.25;dust.material.size=.028+hover*.02;
  renderer.render(scene,camera)})();
}
