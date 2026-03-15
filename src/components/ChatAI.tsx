
"use client"
import {useState} from "react"

export default function ChatAI(){

 const [messages,setMessages]=useState<any[]>([])
 const [input,setInput]=useState("")

 async function send(){

  if(!input) return

  const res=await fetch("/api/chat",{
   method:"POST",
   headers:{ "Content-Type":"application/json" },
   body:JSON.stringify({message:input})
  })

  const data=await res.json()

  setMessages(prev=>[...prev,{role:"user",content:input},{role:"bot",content:data.reply}])
  setInput("")
 }

 return(
  <div style={{position:"fixed",bottom:20,right:20,width:300,background:"#050510",border:"1px solid cyan",padding:10}}>
   <h4>Assistente</h4>

   <div style={{height:200,overflow:"auto"}}>
    {messages.map((m,i)=>(
     <p key={i}><b>{m.role==="user"?"Você":"Bot"}:</b> {m.content}</p>
    ))}
   </div>

   <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Pergunte algo..." style={{width:"100%"}}/>
   <button onClick={send} style={{width:"100%"}}>Enviar</button>
  </div>
 )
}
