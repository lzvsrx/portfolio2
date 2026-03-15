
"use client"
import {Canvas} from "@react-three/fiber"
import {Stars} from "@react-three/drei"

export default function SpaceBackground(){
 return(
  <div className="space">
   <Canvas>
    <Stars radius={300} depth={60} count={5000} factor={7}/>
   </Canvas>
  </div>
 )
}
