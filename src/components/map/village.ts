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
  renderer.setPixelRatio(Math.min(2,devicePixelRatio))
  const canvas=renderer.domElement
  host.prepend(canvas)
  const controls=new OrbitControls(camera,canvas)
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  controls.minZoom=.62
  controls.maxZoom=3
  controls.maxPolarAngle=1.28
  controls.screenSpacePanning=false
  const sun=new T.DirectionalLight(0xfff2d1,2.25)
  sun.position.set(-7,13,6)
  scene.add(sun,new T.HemisphereLight(0xfffcec,0x799674,1.85))
  const wood=0x885132, straw=0xefbe61,forest=0x37794c,red=0xc45432
  const materials=new Map<number,T.MeshStandardMaterial>()
  const block=new T.BoxGeometry()
  const cylinder=new T.CylinderGeometry(1,1,1,7)
  const leafShape=new T.OctahedronGeometry(1)
  function mesh(parent:T.Object3D,shape:T.BufferGeometry,c:number,x:number,y:number,z:number){
    if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,flatShading:true}))
    const piece=new T.Mesh(shape,materials.get(c))
    piece.position.set(x,y,z)
    parent.add(piece)
    return piece
  }
  function box(g:T.Object3D,c:number,x:number,y:number,z:number,w:number,h:number,d:number){
    const piece=mesh(g,block,c,x,y,z)
    piece.scale.set(w,h,d)
    return piece
  }
  function rod(g:T.Object3D,a:T.Vector3,b:T.Vector3,c:number,r:number){
    const mid=a.clone().lerp(b,.5)
    const m=mesh(g,cylinder,c,mid.x,mid.y,mid.z)
    m.scale.set(r,a.distanceTo(b),r)
    m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize())
    return m
  }
  function group(x:number,z:number){
    const g=new T.Group()
    g.position.set(x,0,z);scene.add(g)
    return g
  }
  const V=T.Vector3
  box(scene,0xa4c57d,0,-.56,0,55,1,55)
  const river=new T.CatmullRomCurve3([[-28,2],[-11,3],[-4,6],[3,5.8],[10,3],[28,4]].map(([x,z])=>new V(x,0,z)))
  const bank=mesh(scene,new T.TubeGeometry(river,48,2.62,10,false),0xcebb7a,0,-.013,0)
  bank.scale.y=.032
  const water=mesh(scene,new T.TubeGeometry(river,48,2.35,10,false),0x388e9a,0,.005,0)
  water.scale.y=.035
  for(let i=0;i<23;i++){
    const p=river.getPoint(.23+i*.023)
    box(scene,0x8ad1ca,p.x,.098,p.z+Math.sin(i*7)*1.6,.25+(i%5)*.1,.012,.04)
  }
  for(const [x,z] of [[-14,-5],[-9,2],[9,1],[13,-9],[0,-13]]){
    box(scene,0xedd292,x/2,-.035,z/2,.62,.06,Math.hypot(x,z)).rotation.y=Math.atan2(x,z)
  }
  function nipa(g:T.Object3D,x:number,z:number,h:number){
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3,dx=Math.sin(a),dz=Math.cos(a),length=h*(i%2?.72:1)
      const bend=new V(x+dx*length*.46,length*.73,z+dz*length*.46)
      const tip=new V(x+dx*length,length*.62,z+dz*length)
      rod(g,new V(x,.02,z),bend,0x788844,.055)
      const mid=bend.clone().lerp(tip,.38)
      const leaf=mesh(g,leafShape,[forest,0x53934a,0x78ad51][i%3],mid.x,mid.y,mid.z)
      leaf.scale.set(length*.19,length*.09,length*.55)
      leaf.rotation.order='YXZ';leaf.rotation.set(.28,a,0)
    }
  }
  for(let i=0;i<25;i++){
    const x=(i*7%27)-13,z=i<12?-7-i%5:8.4+i%5
    mesh(scene,leafShape,i%2?0x659648:0x789e58,x,.05,z).scale.set(.45+(i%3)*.2,.28,.49)
  }
  for(const [x,z,h] of [[-10,5.7,.8],[-8,6.4,1],[7,6,.75],[9,5.5,1]])nipa(scene,x,z,h)
  const bike=group(-.38,-.32)
  mesh(bike,new T.CylinderGeometry(1.12,1.12,.11,20),0xead59b,0,0,0)
  for(const x of [-.6,.6])mesh(bike,new T.TorusGeometry(.39,.067,6,18),0x243f37,x,.55,0)
  for(const [x,y,u,v] of [[-.6,.55,-.25,1.25],[-.6,.55,0,.55],[0,.55,-.25,1.25],[0,.55,.4,1.21],[.6,.55,.33,1.52],[-.25,1.25,.4,1.21]]){
    rod(bike,new V(x,y,0),new V(u,v,0),red,.055)
  }
  box(bike,wood,-.26,1.32,0,.43,.1,.24)
  box(bike,wood,.33,1.5,0,.12,.12,.68)
  const sites=missionIds.map(id=>{
    const p=world(missions[id].mapPosition)
    const g=group(p.x,p.z)
    g.userData.id=id
    if(id==='nets'){
      box(g,0xd5bd82,0,0,0,3.8,.12,1.45)
      for(const x of [-1.65,1.65])box(g,wood,x,1.24,0,.16,2.5,.16)
      for(let i=0;i<11;i++){
        const x=-1.57+i*.314,y=1.8+x*x*.22
        const c=[red,0xef9a35,0x277e83][Math.floor(i/4)]
        rod(g,new V(x,y,0),new V(x,y-1.45,.36),c,.055)
        if(i<10)for(let j=0;j<6;j++){
          const right=x+.314
          rod(g,new V(x,y-j*.29,j*.072),new V(right,1.8+right*right*.22-j*.29,j*.072),c,.041)
        }
      }
    }else if(id==='mats'){
      box(g,0xd5bd82,0,0,0,3.65,.12,2.8)
      for(const x of [-1.29,1.29]){
        rod(g,new V(x,.12,.96),new V(x,1.68,-.83),wood,.105)
        box(g,wood,x,.76,-.83,.18,1.5,.18)
      }
      for(let i=0;i<9;i++)rod(g,new V(-1.09+i*.272,1.55,-.75),new V(-1.09+i*.272,.32,.8),0xffe2a4,.029)
      for(let i=0;i<9;i++){
        box(g,[straw,red,0xf4dc9f,forest][i%4],0,.32+i*.098,.8-i*.123,2.24,.11,.16).rotation.x=.66
      }
      box(g,wood,0,1.57,-.77,2.85,.14,.14)
      rod(g,new V(-1,.26,1.23),new V(1,.26,1.23),straw,.18)
    }else if(id==='boats'){
      const hull=new T.LatheGeometry([[0,.12],[.57,.12],[.82,.26],[1,.6],[.92,.6],[.72,.32],[.51,.22],[0,.22]].map(([r,h])=>new T.Vector2(r,h)),20)
      const rim=new T.TorusGeometry(1,.065,6,24)
      for(const [x,z,r] of [[-.89,.64,1.15],[1.31,.15,.78]]){
        mesh(g,hull,0xc68f43,x,0,z).scale.setScalar(r)
        for(const [level,radius] of [[.58,1],[.41,.91],[.25,.77]]){
          const band=mesh(g,rim,level===.58?0x664724:0xe4b769,x,r*level,z)
          band.scale.set(r*radius,r*radius,r*.65)
          band.rotation.x=Math.PI/2
        }
        box(g,straw,x,r*.54,z,r*1.82,.075,.24).rotation.y=.35
      }
    }else for(const [x,z,h] of [[0,0,2.2],[-1.54,.38,1.5],[1.29,.6,1.7],[.53,1.55,.95]])nipa(g,x,z,h)
    return g
  })
  const heights={nets:2.85,mats:2.04,boats:1.25,palms:2.11}
  const labels=[...host.querySelectorAll<HTMLElement>('.marker,.bike')].map(el=>{
    const id=el.dataset.id as MissionId|undefined
    const p=id?world(missions[id].mapPosition):bike.position.clone()
    p.y=id?heights[id]:1.9
    return {el,p,id}
  })
  const halo=mesh(scene,new T.TorusGeometry(1.95,.064,6,36),0xf3d16e,0,.14,0)
  halo.rotation.x=Math.PI/2
  halo.visible=false
  let selected:MissionId|undefined,frame=0,width=0,height=0
  const projected=new V()
  function draw(){
    if(renderer.getContext().isContextLost())return
    renderer.render(scene,camera)
    const used:{left:number;right:number;top:number;bottom:number}[]=[]
    const priority=labels.find(label=>label.id===selected)
    const ordered=priority?[priority,...labels.filter(label=>label!==priority)]:labels
    for(const {el,p,id,w,h} of ordered.map(label=>({...label,w:label.el.offsetWidth/2,h:label.el.offsetHeight/2}))){
      projected.copy(p).project(camera)
      const x=(projected.x+1)*width/2,y=(1-projected.y)*height/2-(id?12:6)
      const rect={left:x-w,right:x+w,top:y-h,bottom:y+h}
      const outside=rect.left<0||rect.top<0||rect.right>width||rect.bottom>height
      const overlaps=used.some(b=>b.left<rect.right&&b.right>rect.left&&b.top<rect.bottom&&b.bottom>rect.top)
      el.style.left=x+'px'
      el.style.top=y+'px'
      el.style.visibility=outside||overlaps?'hidden':'visible'
      if(!outside&&!overlaps)used.push(rect)
    }
  }
  function resize(){
    const w=host.clientWidth,h=host.clientHeight
    if(!h||!w)return
    width=w;height=h
    const scale=Math.max(20/w,15/h)/2
    camera.left=-w*scale;camera.right=w*scale;camera.top=h*scale;camera.bottom=-h*scale
    camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw()
  }
  function stopMotion(){
    cancelAnimationFrame(frame)
    frame=0
  }
  function reset(){
    stopMotion()
    controls.target.set(0,0,0)
    camera.position.set(1,20,18)
    camera.zoom=1;camera.updateProjectionMatrix();controls.update();draw()
  }
  function highlight(id:MissionId){
    selected=id
    const p=world(missions[id].mapPosition)
    halo.position.set(p.x,.135,p.z)
    halo.visible=true
    draw()
  }
  function focus(id:MissionId){
    stopMotion()
    const from=controls.target.clone(),to=world(missions[id].mapPosition)
    const offset=camera.position.clone().sub(from)
    const zoom=camera.zoom,start=performance.now()
    function move(now:number){
      const progress=motion.matches?1:Math.min((now-start)/320,1)
      const eased=1-(1-progress)**3
      controls.target.lerpVectors(from,to,eased)
      camera.position.copy(offset).add(controls.target)
      camera.zoom=T.MathUtils.lerp(zoom,1.44,eased)
      camera.updateProjectionMatrix()
      if(!controls.update())draw()
      if(progress<1)frame=requestAnimationFrame(move)
    }
    move(start)
  }
  const routeGroup=group(0,0)
  function route(points:Point[]){
    routeGroup.clear()
    for(let i=1;i<points.length;i++){
      const a=world(points[i-1]),b=world(points[i])
      if(i===1){
        rod(routeGroup,a,b,0xffedbf,.175)
        a.y+=.085;b.y+=.085
        rod(routeGroup,a,b,0xa8341c,.125)
        continue
      }
      const segments=Math.max(1,Math.ceil(a.distanceTo(b)/.83))
      for(let n=0;n<segments;n++){
        const from=a.clone().lerp(b,n/segments),to=a.clone().lerp(b,(n+.62)/segments)
        rod(routeGroup,from,to,0xffedbf,.135)
        from.y+=.085;to.y+=.085
        rod(routeGroup,from,to,0x254d44,.084)
      }
    }
    draw()
  }
  let x=0,y=0
  canvas.onpointerdown=e=>{x=e.clientX;y=e.clientY}
  canvas.onclick=e=>{
    if(Math.hypot(e.clientX-x,e.clientY-y)>6)return
    const r=canvas.getBoundingClientRect()
    const ray=new T.Raycaster()
    ray.setFromCamera(new T.Vector2(2*(x-r.left)/r.width-1,1-2*(y-r.top)/r.height),camera)
    const hit=ray.intersectObjects(sites,true)[0]
    if(hit)select(hit.object.parent!.userData.id)
  }
  const observer=new ResizeObserver(resize)
  observer.observe(host)
  controls.addEventListener('change',draw)
  controls.addEventListener('start',stopMotion)
  canvas.addEventListener('webglcontextlost',fallback)
  reset();resize()
  function dispose(){
    stopMotion()
    observer.disconnect()
    controls.removeEventListener('change',draw)
    controls.removeEventListener('start',stopMotion)
    controls.dispose()
    canvas.removeEventListener('webglcontextlost',fallback)
    canvas.onpointerdown=null;canvas.onclick=null
    const geometries=new Set([block,cylinder,leafShape] as T.BufferGeometry[])
    scene.traverse(m=>{if(m instanceof T.Mesh)geometries.add(m.geometry)})
    geometries.forEach(geometry=>geometry.dispose())
    materials.forEach(material=>material.dispose())
    scene.clear();renderer.dispose();renderer.forceContextLoss();canvas.remove()
    for(const {el} of labels)el.removeAttribute('style')
  }
  return {reset,highlight,focus,route,dispose}
}
