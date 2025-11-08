"use client"

import { NavTaxi } from "@/components/nav-ui/nav-taxi"
import Footer from "@/components/ui/footer"
import { useEffect, useState } from "react"
import Loading from "../loading"




function TaxiPage() {
  const [isClient, setIsClient] = useState(false)
    
    useEffect(()=>{
      setIsClient(true)
    },[])
    
       if (!isClient) {
      return(<Loading/> )
      }
  
  return (
    <div>
      <NavTaxi />
      <div className="pt-10">
        THis is TAXI
      </div>
      <Footer />
    </div>
  )
}
export default TaxiPage
