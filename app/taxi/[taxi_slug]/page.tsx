"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { BaggageClaim, User } from "lucide-react"
import Image from "next/image"
import Footer from "@/components/ui/footer"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { NavTaxi } from "@/components/nav-ui/nav-taxi"
import TaxiLoading from "./loading"

// MOCK Data for Taxi details
const taxiOptions = [
  {
    id: "van-standard-1",
    type: "Van - Standard",
    passengers: 7,
    ac: true,
    baggage: 7,
    price: 301,
    imageQuery: "white van",
    policies: [
      "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      "Enim impedit dolor sunt cum aliquam magni vel similique laudantium quaerat itaque.",
      "In minus saepe natus explicabo labore dignissimos hic magni ipsum!",
    ],
  },
  {
    id: "sedan-luxury-1",
    type: "Sedan - Luxury",
    passengers: 4,
    ac: true,
    baggage: 3,
    price: 450,
    imageQuery: "luxury sedan",
    policies: [
      "Premium service with professional driver.",
      "Complimentary water and Wi-Fi.",
      "Flexible cancellation policy.",
    ],
  },
  {
    id: "suv-premium-1",
    type: "SUV - Premium",
    passengers: 6,
    ac: true,
    baggage: 6,
    price: 520,
    imageQuery: "premium SUV",
    policies: [
      "Spacious and comfortable ride.",
      "Ideal for families or small groups.",
      "Child seats available upon request.",
    ],
  },
]

export default function TaxiSearchPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [isClient, setIsClient] = useState(false)

  const initialDestination = searchParams.get("toWhere") ?? "Miami – All airports"
  const initialFrom = searchParams.get("fromWhere") ?? "New York – All airports"
  const initialPassengers = searchParams.get("passengers") ?? "1 Adult, Economy"

  const [fromAirport, setFromAirport] = useState(initialFrom)
  const [toAirport, setToAirport] = useState(initialDestination)
  const [passengers, setPassengers] = useState(initialPassengers)

  useEffect(() => {
    setIsClient(true)
    const dest = searchParams.get("toWhere")
    if (dest && dest !== toAirport) setToAirport(dest)
    const from = searchParams.get("fromWhere")
    if (from && from !== fromAirport) setFromAirport(from)
    const pax = searchParams.get("passengers")
    if (pax && pax !== passengers) setPassengers(pax)
  }, [searchParams, toAirport, fromAirport, passengers])

  const handleSearch = () => {
    router.push(`/taxi/product/`)
  }

  if (!isClient) {
    return <TaxiLoading />
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavTaxi />
      <main className="flex-1 pt-[150px] md:pt-[100px] mb-5 px-5 md:px-14">
        <div className="flex flex-col md:flex-row gap-6">
          <aside className="w-full md:w-1/4 h-fit border rounded-sm bg-white shadow-sm">
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="text-base font-semibold text-gray-700">Select Filters</h2>
              <Button className="bg-slate-300 hover:bg-slate-400 text-base text-gray-700 hover:text-gray-700 rounded-sm">
                 
              </Button>
            </div>
            <div className="p-4 flex-col items-center justify-between">
              <h4 className="font-semibold text-gray-700 text-xl py-2">Cab Type</h4>
              {[
                { id: "nonstop", label: "Non-stop", amount: 5 },
                { id: "baggage", label: "Checked baggage included", amount: 4 },
                { id: "hide-budget", label: "Hide budget airlines", amount: 3 },
                { id: "SUV", label: "SUV", amount: 2 },
              ].map(({ id, label, amount }) => (
                <div key={id} className="flex justify-between items-center p-2 text-base font-semibold">
                  <aside className="space-x-2">
                    <Checkbox id={id} />
                    <Label htmlFor={id}>{label}</Label>
                  </aside>
                  <Label>{amount}</Label>
                </div>
              ))}
            </div>
          </aside>
          <section className="flex-1 space-y-4">
            {taxiOptions.map((taxi) => (
              <Card key={taxi.id} className="p-4">
                <div className="flex flex-col md:flex-row justify-between md:gap-8 gap-0">
                  <div className="md:w-3/4 w-full flex flex-col md:flex-row items-center gap-4">
                    <Image
                      src={`/placeholder.svg?height=300&width=300&query=${encodeURIComponent(taxi.imageQuery)}`}
                      alt="car_image"
                      width={300}
                      height={300}
                      className="border rounded-md h-[300px] md:hnnnnn-full md:w-[300px] w-full object-cover"
                    />
                    <div className="flex-col py-3">
                      <h4 className="text-lg font-semibold text-gray-700">{taxi.type}</h4>
                      <div className="flex items-center space-x-4">
                        <li className="flex items-center">
                          <span>
                            <User className="w-5 h-5 mr-1" />
                          </span>
                          <span className="text-base font-semibold">{taxi.passengers} Passengers</span>
                        </li>
                        <li>
                          <span className="text-base font-semibold">{taxi.ac ? "AC" : "No AC"}</span>
                        </li>
                        <li className="flex items-center">
                          <span>
                            <BaggageClaim className="w-5 h-5 mr-1" />
                          </span>
                          <span className="text-base font-semibold">{taxi.baggage}</span>
                        </li>
                      </div>
                      <div className="border-b-2 p-2" />
                      <h4 className="text-lg font-semibold py-2 text-gray-700">Policies</h4>
                      <ul className="list-disc pl-5">
                        {taxi.policies.map((policy, index) => (
                          <li key={index}>{policy}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="justify-items-end md:w-2/12 w-full flex flex-col items-end">
                    <div className="flex-col">
                      <h4 className="text-xl py-1 font-semibold text-gray-700">US${taxi.price}</h4>
                      <h4 className="text-base lg:text-right text-gray-600">type</h4>
                    </div>
                    <Button
                      className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold hover:text-white rounded-sm"
                      onClick={handleSearch}
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
