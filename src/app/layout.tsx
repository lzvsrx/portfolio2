
import "./globals.css"

export const metadata = {
 title:"Luiz Otavio Valenzi Sousa | Desenvolvedor Fullstack",
 description:"Portfólio de Luiz Otavio Valenzi Sousa",
 icons:{ icon:"/favicon.ico" }
}

export default function RootLayout({children}:{children:React.ReactNode}){
 return(
  <html lang="pt-BR">
   <body>{children}</body>
  </html>
 )
}
