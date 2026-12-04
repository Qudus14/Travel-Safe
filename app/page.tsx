"use client"
import Footer from "@/components/ui/footer";
import Loading from "./loading";
import { useEffect, useState } from "react";
import HomePage from "./home/page";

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
      <HomePage />
    </div>
    <Footer/>
    </>
     );
}