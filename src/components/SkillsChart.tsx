
"use client"

import {Radar} from "react-chartjs-2"
import {Chart as ChartJS,RadialLinearScale,PointElement,LineElement,Filler,Tooltip,Legend} from "chart.js"

ChartJS.register(RadialLinearScale,PointElement,LineElement,Filler,Tooltip,Legend)

export default function SkillsChart(){

 const data={
 labels:["Python","React","Next.js","Node.js","JavaScript","PHP","Java"],
 datasets:[{
  label:"Skills",
  data:[90,85,85,80,90,75,70],
  backgroundColor:"rgba(0,255,255,0.2)",
  borderColor:"cyan"
 }]
 }

 return(
  <section className="section">
   <h2>Skills</h2>
   <div style={{width:"400px",margin:"auto"}}>
    <Radar data={data}/>
   </div>
  </section>
 )
}
