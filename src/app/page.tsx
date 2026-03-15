
import Hero from "../components/Hero"
import About from "../components/About"
import Projects from "../components/Projects"
import SkillsChart from "../components/SkillsChart"
import Planets from "../components/Planets"
import SpaceBackground from "../components/SpaceBackground"
import ChatAI from "../components/ChatAI"

export default function Home(){
 return(
  <main>
   <SpaceBackground/>
   <Hero/>
   <About/>
   <Projects/>
   <SkillsChart/>
   <Planets/>
   <ChatAI/>
  </main>
 )
}
