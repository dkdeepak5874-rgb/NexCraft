import React,{useRef,useEffect,useMemo,Suspense} from 'react';
import {Canvas,useFrame} from '@react-three/fiber';
import {Float,RoundedBox,OrbitControls} from '@react-three/drei';
import {CanvasTexture,SRGBColorSpace} from 'three';
import {Renderer,Program,Mesh,Triangle} from 'ogl';
function texture(phone=false){
 const canvas=document.createElement('canvas');canvas.width=phone?384:1024;canvas.height=phone?704:640;const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#101823');bg.addColorStop(.68,'#10191e');bg.addColorStop(1,'#29432a');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);ctx.fillStyle='#bbff49';ctx.font='900 '+(phone?28:35)+'px Arial';ctx.fillText('NEXCRAFT.',28,50);if(!phone){ctx.font='500 16px Arial';ctx.fillStyle='#d8e2d6';ctx.fillText('WORK     STUDIO     CONTACT',620,50)}ctx.strokeStyle='#3f5145';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(24,70);ctx.lineTo(w-24,70);ctx.stroke();
 ctx.font='700 '+(phone?12:16)+'px Arial';ctx.fillStyle='#bbff49';ctx.fillText('DIGITAL EXPERIENCES',28,phone?125:160);
 ctx.font='900 '+(phone?48:84)+'px Arial';ctx.fillStyle='#f4f8ee';ctx.fillText('Craft the',28,phone?190:265);ctx.fillText('next.',28,phone?244:350);
 ctx.fillStyle='#bbff49';ctx.fillRect(28,phone?285:390,phone?140:190,phone?36:50);ctx.fillStyle='#101823';ctx.font='700 '+(phone?14:20)+'px Arial';ctx.fillText('Explore work',40,phone?308:422);
 const cx=phone?195:754,cy=phone?500:335,rad=phone?109:190;ctx.save();ctx.translate(cx,cy);ctx.rotate(-.36);ctx.scale(1,.72);const grad=ctx.createLinearGradient(-rad,-rad,rad,rad);grad.addColorStop(0,'#283a21');grad.addColorStop(.35,'#d8ff9f');grad.addColorStop(.62,'#91c838');grad.addColorStop(1,'#203b10');ctx.lineWidth=phone?49:82;ctx.strokeStyle=grad;ctx.shadowColor='#b9ff4940';ctx.shadowBlur=39;ctx.beginPath();ctx.ellipse(0,0,rad,rad,.2,0,Math.PI*2);ctx.stroke();ctx.restore();ctx.fillStyle='#758b78';ctx.font='600 13px Arial';ctx.fillText('DESIGN / DEVELOP / GROW',28,h-35);
 const t=new CanvasTexture(canvas);t.colorSpace=SRGBColorSpace;return t;
}
function Device(){const group=useRef(),screen=useMemo(()=>texture(),[]),phone=useMemo(()=>texture(true),[]);useEffect(()=>()=>{screen.dispose();phone.dispose()},[screen,phone]);useFrame((state)=>{if(group.current){group.current.rotation.y=-.37+Math.sin(state.clock.elapsedTime*.5)*.18;group.current.rotation.x=.10+Math.sin(state.clock.elapsedTime*.33)*.06}});return <Float speed={1.35} floatIntensity={.18} rotationIntensity={.12}><group ref={group} position={[-.15,-.25,0]} rotation={[.1,-.37,0]}>
 <group position={[0,-.82,0]}>
  <RoundedBox args={[3.55,.12,2.07]} radius={.06} smoothness={4}><meshStandardMaterial color="#3e474b" metalness={.75} roughness={.28}/></RoundedBox>
  <mesh position={[0,.067,-.13]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[3.05,1.12]}/><meshStandardMaterial color="#12191e" roughness={.5}/></mesh>
  {Array.from({length:5},(_,r)=>Array.from({length:13},(_,c)=><RoundedBox key={r+'-'+c} args={[.19,.025,.155]} radius={.012} smoothness={1} position={[-1.39+c*.231,.08,-.57+r*.19]}><meshStandardMaterial color="#293337" roughness={.6}/></RoundedBox>))}
  <RoundedBox args={[1.08,.012,.46]} radius={.025} smoothness={2} position={[0,.07,.69]}><meshStandardMaterial color="#515c60" metalness={.5} roughness={.38}/></RoundedBox>
  <group position={[0,.09,-1.01]} rotation={[-.17,0,0]}>
   <RoundedBox args={[3.5,2.18,.105]} radius={.065} smoothness={4} position={[0,1.07,0]}><meshStandardMaterial color="#20282c" metalness={.65} roughness={.31}/></RoundedBox>
   <mesh position={[0,1.07,.057]}><planeGeometry args={[3.25,1.94]}/><meshBasicMaterial map={screen}/></mesh>
   <mesh position={[0,2.10,.062]}><circleGeometry args={[.022,16]}/><meshBasicMaterial color="#52625c"/></mesh>
  </group>
 </group>
 <group position={[1.64,-.18,.59]} rotation={[.05,-.3,-.08]}>
  <RoundedBox args={[.84,1.62,.125]} radius={.12} smoothness={5}><meshStandardMaterial color="#6f7977" metalness={.85} roughness={.22}/></RoundedBox>
  <RoundedBox args={[.79,1.56,.045]} radius={.10} smoothness={5} position={[0,0,.065]}><meshStandardMaterial color="#0b1115" roughness={.38}/></RoundedBox>
  <mesh position={[0,0,.09]}><planeGeometry args={[.70,1.39]}/><meshBasicMaterial map={phone}/></mesh>
  <RoundedBox args={[.20,.044,.008]} radius={.02} smoothness={3} position={[0,.687,.098]}><meshBasicMaterial color="#101719"/></RoundedBox>
 </group>
</group></Float>}
export function HeroScene(){return <Canvas camera={{position:[0,2.1,6.8],fov:43}} dpr={[1,1.5]} gl={{alpha:true,antialias:true,powerPreference:'low-power'}} fallback={<div className="fallback-orb"/>}><ambientLight intensity={1.3}/><directionalLight position={[4,6,5]} intensity={3.3} color="#fff1d5"/><pointLight position={[-3,1,-3]} intensity={50} color="#92b6ff"/><pointLight position={[2,-2,3]} intensity={22} color="#b6ff55"/><Suspense fallback={null}><Device/></Suspense><OrbitControls enableZoom={false} enablePan={false} rotateSpeed={.32} minPolarAngle={.6} maxPolarAngle={1.8}/></Canvas>}
export function Shader(){const host=useRef();useEffect(()=>{const el=host.current;let renderer,frame,resize,mesh;try{renderer=new Renderer({alpha:true,dpr:Math.min(devicePixelRatio,1.5)});const gl=renderer.gl;el.appendChild(gl.canvas);const geometry=new Triangle(gl);const program=new Program(gl,{vertex:'attribute vec2 position; attribute vec2 uv; varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position,0.,1.);}',fragment:'precision mediump float; varying vec2 vUv; uniform float uTime; void main(){vec2 p=vUv; float a=exp(-3.9*length(p-vec2(.78+.04*sin(uTime*.32),.64)));float b=exp(-6.*length(p-vec2(.12,.15+.04*cos(uTime*.3))));float beam=pow(max(0.,sin(p.x*2.7+p.y*3.3+uTime*.08)),16.)*.04;vec3 c=vec3(.025,.029,.042)+a*vec3(.16,.18,.085)+b*vec3(.08,.07,.14)+beam;gl_FragColor=vec4(c,1.);}',uniforms:{uTime:{value:0}}});mesh=new Mesh(gl,{geometry,program});resize=()=>renderer.setSize(el.clientWidth,el.clientHeight);resize();window.addEventListener('resize',resize);const loop=t=>{program.uniforms.uTime.value=t*.001;renderer.render({scene:mesh});frame=requestAnimationFrame(loop)};frame=requestAnimationFrame(loop)}catch{}return()=>{cancelAnimationFrame(frame);if(resize)window.removeEventListener('resize',resize);if(renderer?.gl?.canvas?.parentNode===el)el.removeChild(renderer.gl.canvas)}},[]);return <div className="shader" ref={host} aria-hidden="true"/>}
