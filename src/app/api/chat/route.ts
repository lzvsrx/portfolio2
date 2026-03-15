
export async function POST(req:Request){

 const {message}=await req.json()

 const text=message.toLowerCase()

 let reply="Pergunte sobre projetos, tecnologias ou contato."

 if(text.includes("projeto")){
  reply="Projetos: Cores & Fragrâncias e UNIS Estágios."
 }

 if(text.includes("contato")){
  reply="WhatsApp: https://wa.me/5535999215995"
 }

 if(text.includes("tecnologia")){
  reply="Python, React, Next.js, Node.js, JavaScript, PHP e Java."
 }

 return Response.json({reply})

}
