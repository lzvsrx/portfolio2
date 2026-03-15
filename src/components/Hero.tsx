
"use client"
import Image from "next/image"

export default function Hero(){
 return(
  <section className="section">
   <div style={{position:"relative"}}>
    <div className="scanner"/>
    <Image src="/photo.png" width={260} height={260} alt="Luiz Otavio" className="avatar"/>
   </div>

   <h1 className="neon-name">Luiz Otavio Valenzi Sousa</h1>
   <p>Desenvolvedor Fullstack</p>
  </section>
 )
}
