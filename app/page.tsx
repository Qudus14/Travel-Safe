"use client"
import Footer from "@/components/ui/footer";
import HomePage from "@/app/home/page";
import Loading from "./loading";
import { useEffect, useState } from "react";

export default function Home() {
   const [isClient, setIsClient] = useState(false)
        
        useEffect(()=>{
          setIsClient(true)
        },[])
        
           if (!isClient) {
          return(<Loading/> )
          }

  return (
    <>
    <div className="px-3">
      <HomePage/>
    </div>
    <Footer/>
    </>
     );
}