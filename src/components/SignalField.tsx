import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';

export default function SignalField(){
  const host = useRef<HTMLDivElement>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const root=host.current;if(!root)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer:THREE.WebGLRenderer;
    try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});}catch{return;}
    const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(44,1,.1,100);
    camera.position.set(5,3.5,8);camera.lookAt(0,0,0);
    const group=new THREE.Group();scene.add(group);
    const nodes:THREE.Vector3[]=[];
    const material=new THREE.MeshBasicMaterial({color:0xa8f3c4});
    const lineMat=new THREE.LineBasicMaterial({color:0x568e83,transparent:true,opacity:.6});
    const meshGeometry=new THREE.SphereGeometry(.07,12,8);
    for(let tier=0;tier<3;tier++){
      const y=(tier-1)*1.35;
      const box=new THREE.Mesh(new THREE.BoxGeometry(3.35,.055,2.45),new THREE.MeshBasicMaterial({color:tier===1?0x397469:0x244842,transparent:true,opacity:.24}));
      box.position.y=y;group.add(box);
      const edges=new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry),lineMat);edges.position.copy(box.position);group.add(edges);
      for(let ix=0;ix<3;ix++)for(let iz=0;iz<3;iz++){
        const p=new THREE.Vector3((ix-1)*1.25,y+.12,(iz-1)*.85);nodes.push(p);
        const node=new THREE.Mesh(meshGeometry,material);node.position.copy(p);group.add(node);
      }
    }
    const points:THREE.Vector3[]=[];
    for(let i=0;i<nodes.length;i++){if(i%3!==2)points.push(nodes[i],nodes[i+1]);if(i%9<6)points.push(nodes[i],nodes[i+3]);if(i<18&&i%2===0)points.push(nodes[i],nodes[i+9]);}
    const links=new THREE.BufferGeometry().setFromPoints(points);group.add(new THREE.LineSegments(links,lineMat));
    const pulses=Array.from({length:7},(_,i)=>{const pulse=new THREE.Mesh(new THREE.SphereGeometry(.055,8,8),new THREE.MeshBasicMaterial({color:0xeaffea}));group.add(pulse);return {pulse,a:nodes[i],b:nodes[i+9]};});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.7));root.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden','true');
    const resize=()=>{const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera);};
    const observer=new ResizeObserver(resize);observer.observe(root);resize();setReady(true);
    let frame=0;let visible=true;const watch=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;});watch.observe(root);
    const render=(ms:number)=>{frame=requestAnimationFrame(render);if(!visible||document.hidden)return;group.rotation.y=.16*Math.sin(ms*.00022);pulses.forEach(({pulse,a,b},i)=>pulse.position.lerpVectors(a,b,(ms*.00035+i*.17)%1));renderer.render(scene,camera);};
    if(!reduced)frame=requestAnimationFrame(render);
    return()=>{cancelAnimationFrame(frame);observer.disconnect();watch.disconnect();group.traverse(object=>{if(object instanceof THREE.Mesh||object instanceof THREE.LineSegments){object.geometry.dispose();const mats=Array.isArray(object.material)?object.material:[object.material];mats.forEach(m=>m.dispose());}});renderer.dispose();renderer.domElement.remove();};
  },[]);
  return <div ref={host} className="signal-field" aria-label="Abstract visualization of linked embedded, edge and cloud computing layers" role="img">{!ready&&<div className="signal-fallback">EMBEDDED<br/>│<br/>EDGE<br/>│<br/>CLOUD</div>}</div>;
}
