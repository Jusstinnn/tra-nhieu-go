import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {missions} from '../../data/missions'
import {missionIds} from '../../state/types'
import type {MissionId} from '../../state/types'

type Point={x:number;y:number}
const world=({x,y}:Point)=>new T.Vector3((x-50)*.19,.16,(y-50)*.16)
export type Village=ReturnType<typeof create>

export function create(host:HTMLDivElement,select:(id:MissionId)=>void,fallback:()=>void){
  const scene=new T.Scene()
  scene.background=new T.Color(0xb9ddcf)
  const camera=new T.OrthographicCamera(-10,10,8,-8,.1,150)
  const renderer=new T.WebGLRenderer({antialias:true})
  renderer.setPixelRatio(Math.min(1.75,devicePixelRatio))
  const canvas=renderer.domElement
  host.prepend(canvas)
  const controls=new OrbitControls(camera,canvas)
  controls.minZoom=.62
  controls.maxZoom=3
  controls.maxPolarAngle=1.28
  controls.screenSpacePanning=false
  const sun=new T.DirectionalLight(0xfff2d1,2.25)
  sun.position.set(-7,13,6)
  scene.add(sun,new T.HemisphereLight(0xfffcec,0x799674,1.85))
  const wood=0x885132, straw=0xefbe61,forest=0x37794c,red=0xc45432
  const materials=new Map<number,T.MeshStandardMaterial>()
  function mesh(parent:T.Object3D,shape:T.BufferGeometry,c:number,x:number,y:number,z:number){
    if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,flatShading:true}))
    const piece=new T.Mesh(shape,materials.get(c))
    piece.position.set(x,y,z)
    parent.add(piece)
    return piece
  }
  function box(g:T.Object3D,c:number,x:number,y:number,z:number,w:number,h:number,d:number){
    return mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z)
  }
  function rod(g:T.Object3D,a:T.Vector3,b:T.Vector3,c:number,r:number){
    const mid=a.clone().lerp(b,.5)
    const m=mesh(g,new T.CylinderGeometry(r,r,a.distanceTo(b),7),c,mid.x,mid.y,mid.z)
    m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize())
    return m
  }
  function group(x:number,z:number){
    const g=new T.Group()
    g.position.set(x,0,z);scene.add(g)
    return g
  }
  const V=T.Vector3
  box(scene,0xa4c57d,0,-.55,0,55,1,55)
  const river=new T.CatmullRomCurve3([[-28,2],[-11,3],[-4,6],[3,5.8],[10,3],[28,4]].map(([x,z])=>new V(x,0,z)))
  const bank=mesh(scene,new T.TubeGeometry(river,48,2.8,8,false),0xe4ca8e,0,-.015,0)
  bank.scale.y=.032
  const water=mesh(scene,new T.TubeGeometry(river,48,2.35,8,false),0x287f87,0,.02,0)
  water.scale.y=.035
  for(let i=0;i<38;i++){
    const p=river.getPoint(.24+i*.013)
    box(scene,0x90ded5,p.x,.087,p.z+Math.sin(i*7)*1.6,.22+(i%5)*.09,.012,.045)
  }
  for(const [x,z] of [[-15,-5],[-8,4],[9,3],[13,-9],[0,-15]]){
    rod(scene,new V(0,-.43,0),new V(x,-.43,z),0xedd292,.54)
  }
  function palm(g:T.Group,x:number,z:number,h:number){
    rod(g,new V(x,0,z),new V(x+.21,h,z),wood,.115)
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4
      const leaf=mesh(g,new T.OctahedronGeometry(.55),[forest,0x639844,0x85b841][i%3],x+.21+.48*Math.sin(a),h+(i%2)*.23,z+.48*Math.cos(a))
      leaf.scale.set(.57,.28,1.3);leaf.rotation.order='YXZ';leaf.rotation.set(i%2?-.6:.24,a,0)
    }
  }
  function house(g:T.Group,c:number){
    box(g,0xf4d599,0,.66,0,2.35,1.4,1.55)
    const roof=mesh(g,new T.CylinderGeometry(.39,1.85,1,4),c,0,1.82,0)
    roof.rotation.y=Math.PI/4;roof.scale.set(1.17,1,.87)
    box(g,wood,0,.54,.8,.55,1.1,.08)
    for(const x of [-.78,.78])box(g,forest,x,.83,.8,.4,.5,.08)
  }
  for(let i=0;i<26;i++){
    const x=(i*7%23)-11,z=i<13?-7-i%3:8.4+i%4
    if(i%5===1)house(group(x,z),i%2?red:straw)
    else palm(group(x,z),0,0,.7+i%3*.42)
  }
  for(const x of [-10,-8,8,10])palm(group(x,-1),0,0,1.6)
  const bike=group(-.38,-.32)
  for(const x of [-.6,.6])mesh(bike,new T.TorusGeometry(.39,.067,6,18),0x243f37,x,.55,0)
  for(const [x,y,u,v] of [[-.6,.55,-.25,1.25],[-.6,.55,0,.55],[0,.55,-.25,1.25],[0,.55,.4,1.21],[.6,.55,.33,1.52],[-.25,1.25,.4,1.21]]){
    rod(bike,new V(x,y,0),new V(u,v,0),red,.055)
  }
  box(bike,wood,-.26,1.32,0,.43,.1,.24)
  box(bike,wood,.33,1.5,0,.12,.12,.68)
  box(bike,0xefdca5,0,.035,0,2.45,.12,1.6)
  const sites=missionIds.map(id=>{
    const p=world(missions[id].mapPosition)
    const g=group(p.x,p.z)
    g.userData.id=id
    if(id==='nets'){
      for(const x of [-1.65,1.65])box(g,wood,x,1.24,0,.16,2.5,.16)
      for(let i=0;i<11;i++){
        const x=-1.57+i*.314
        const y=1.84+x*x*.21
        const c=[red,0xef9a35,0x277e83][Math.floor(i/4)]
        rod(g,new V(x,y,0),new V(x,.42,.22),c,.055)
        if(i<10)for(let j=0;j<5;j++)rod(g,new V(x,y-j*.34,0),new V(x+.32,y-.34*j+.13*x,0),c,.043)
      }
      rod(g,new V(-1.75,2.52,0),new V(1.75,2.52,0),wood,.09)
      palm(g,-2,-1,1.7)
    }else if(id==='mats'){
      house(g,red)
      for(let i=0;i<11;i++)box(g,[straw,red,0xffe7ad,forest][i%4],0,.35,1+i*.16,2.4,.1,.16)
      for(const x of [-1.22,1.22])box(g,wood,x,.35,1.8,.13,.23,2)
      for(const x of [-.76,.76])box(g,0xffe7ad,x,.409,1.8,.09,.02,1.76)
      for(const x of [-1.22,1.22]) for(const z of [1,2.6])box(g,wood,x,.16,z,.14,.33,.14)
    }else if(id==='boats'){
      for(const [x,z,r] of [[-.76,1,1.07],[1.41,.27,.85]]){
        mesh(g,new T.CylinderGeometry(r,r*.68,.69,18),straw,x,.39,z)
        mesh(g,new T.CylinderGeometry(r*.91,r*.91,.025,18),wood,x,.746,z)
        mesh(g,new T.TorusGeometry(r,.09,6,24),0x4a3828,x,.76,z).rotation.x=Math.PI/2
        for(const fraction of [.28,.58]){
          const radius=r*(.68+.32*fraction)
          mesh(g,new T.TorusGeometry(radius,.026,4,18),wood,x,.045+.69*fraction,z).rotation.x=Math.PI/2
        }
        box(g,straw,x,.83,z,r*1.9,.12,.29).rotation.y=.3
      }
    }else{
      for(const [x,z,h] of [[0,0,2],[-1.2,.5,1.25],[1.25,.6,1.45],[.6,1.6,1],[-.6,1.75,.92]])palm(g,x,z,h)
    }
    return g
  })
  const highlight=mesh(scene,new T.RingGeometry(1.78,1.96,32),0xffdd75,0,.19,0)
  highlight.rotation.x=-Math.PI/2
  highlight.visible=false
  const labels=[...host.querySelectorAll<HTMLElement>('.marker,.bike')].map(el=>{
    const id=el.dataset.id as MissionId
    const p=id?world(missions[id].mapPosition):bike.position.clone()
    p.y=id==='boats'?1.55:id?3:1.9
    return {el,p,id}
  })
  let selected:MissionId|undefined
  let animation=0
  function draw(){
    renderer.render(scene,camera)
    const used:DOMRect[]=[]
    const ranked=[...labels].sort((a,b)=>priority(b)-priority(a))
    function priority(label:typeof labels[number]){
      return selected&&label.id===selected?2:label.el.classList.contains('next')?1:0
    }
    for(const {el,p} of ranked){
      const pos=p.clone().project(camera)
      el.style.left=(pos.x+1)*50+'%'
      el.style.top=(1-pos.y)*50+'%'
      const rect=el.getBoundingClientRect()
      const overlaps=used.some(b=>b.left<rect.right&&b.right>rect.left&&b.top<rect.bottom&&b.bottom>rect.top)
      el.style.visibility=overlaps?'hidden':'visible'
      if(!overlaps)used.push(rect)
    }
  }
  function resize(){
    const w=host.clientWidth,h=host.clientHeight
    if(!h||!w)return
    const scale=Math.max(20/w,15/h)/2
    camera.left=-w*scale;camera.right=w*scale;camera.top=h*scale;camera.bottom=-h*scale
    camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw()
  }
  function reset(){
    cancelAnimationFrame(animation)
    controls.target.set(0,0,0)
    camera.position.set(1,20,18)
    camera.zoom=1;camera.updateProjectionMatrix();controls.update();draw()
  }
  function selectLandmark(id:MissionId){
    selected=id
    highlight.position.copy(world(missions[id].mapPosition))
    highlight.position.y=.19
    highlight.visible=true
    draw()
  }
  function focus(id:MissionId){
    cancelAnimationFrame(animation)
    selectLandmark(id)
    const start=controls.target.clone()
    const target=world(missions[id].mapPosition)
    const offset=camera.position.clone().sub(start)
    const zoom=camera.zoom
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
    const now=performance.now()
    function frame(time:number){
      const progress=reduce?1:Math.min(1,(time-now)/320)
      const eased=1-(1-progress)**3
      controls.target.lerpVectors(start,target,eased)
      camera.position.copy(controls.target).add(offset)
      camera.zoom=zoom+(1.55-zoom)*eased
      camera.updateProjectionMatrix()
      controls.update()
      draw()
      if(progress<1)animation=requestAnimationFrame(frame)
    }
    frame(now)
  }
  const routeGroup=group(0,0)
  function clear(g:T.Object3D){
    g.traverse(m=>{if(m instanceof T.Mesh)m.geometry.dispose()})
    g.clear()
  }
  function route(points:Point[]){
    clear(routeGroup)
    for(let i=1;i<points.length;i++){
      const a=world(points[i-1]),b=world(points[i])
      if(i===1)rod(routeGroup,a,b,0xcb3e17,.12)
      else for(let n=0;n<16;n++)rod(routeGroup,a.clone().lerp(b,n/16),a.clone().lerp(b,(n+.55)/16),0x215743,.082)
    }
    draw()
  }
  let x=0,y=0
  const stopAnimation=()=>cancelAnimationFrame(animation)
  canvas.onpointerdown=e=>{x=e.clientX;y=e.clientY}
  canvas.onclick=e=>{
    if(Math.hypot(e.clientX-x,e.clientY-y)>6)return
    const r=canvas.getBoundingClientRect()
    const ray=new T.Raycaster()
    ray.setFromCamera(new T.Vector2(2*(x-r.left)/r.width-1,1-2*(y-r.top)/r.height),camera)
    const hit=ray.intersectObjects(sites,true)[0]
    const id=hit?.object.parent?.userData.id
    if(id)select(id)
  }
  const observer=new ResizeObserver(resize)
  observer.observe(host)
  controls.addEventListener('change',draw)
  controls.addEventListener('start',stopAnimation)
  canvas.addEventListener('webglcontextlost',fallback)
  reset();resize()
  function dispose(){
    stopAnimation()
    observer.disconnect()
    controls.dispose()
    canvas.removeEventListener('webglcontextlost',fallback)
    clear(scene);materials.forEach(m=>m.dispose());renderer.dispose();canvas.remove()
    for(const {el} of labels)el.removeAttribute('style')
  }
  return {reset,focus,selectLandmark,route,dispose}
}
