
"use client"
import {Canvas} from "@react-three/fiber"
import {Sphere,OrbitControls} from "@react-three/drei"

export default function Planets(){
 return(
  <section className="section">
   <h2>Tecnologias</h2>
   <div style={{height:"400px"}}>
    <Canvas>
     <ambientLight/>
     <Sphere args={[1,32,32]}>
      <meshStandardMaterial color="cyan"/>
     </Sphere>
     <Sphere args={[0.4,32,32]} position={[3,0,0]}>
      <meshStandardMaterial color="orange"/>
     </Sphere>
     <OrbitControls/>
    </Canvas>
   </div>
  </section>
 )
}
