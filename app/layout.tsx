import "./globals.css";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";

export const metadata={
  title:"Kelvin Portfolio",
  description:"My Next.js Portfolio",
};

export default function RootLayout({
  children,
}:{
  children:React.ReactNode
}){
  return(
    <html lang="en">
      <body>
        <Navbar/>
        <main>{children}</main>
        <Footer/>
        
      </body>
    </html>
  )
}