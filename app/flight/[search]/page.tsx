"use client"

import { NavFlight } from "@/components/nav-ui/nav-flight"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { ArrowDown, ArrowRightLeft, EllipsisVerticalIcon, Info, LucideGitCommitHorizontal, X } from "lucide-react"
import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Footer from "@/components/ui/footer"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import FlightDetails from "@/components/flight-ui/flight-details"
import FlightLoading from "./loading"
import Link from "next/link"

const priceCategories = [
  { title: "Non-stop First", id: "Non-stop First" },
  { title: "Recommended", id: "Recommended" },
  { title: "Cheapest", id: "Cheapest" },
]

/* -------------------------------------------------------------------------- */
/*                                MOCK FLIGHT DATA                            */
/* -------------------------------------------------------------------------- */
const mockFlights = [
  {
    id: "flight-1",
    airlineLogo: "/placeholder.svg?height=44&width=44",
    airlineName: "American Airlines",
    departureTime: "06:00",
    departureAirport: "LGA B",
    arrivalTime: "09:13",
    arrivalAirport: "MIA",
    duration: "3h 13m",
    stops: "Non-stop",
    price: "US$142",
    type: "Round-trip",
    features: ["Carry-on baggage included"],
  },
  {
    id: "flight-2",
    airlineLogo: "/placeholder.svg?height=44&width=44",
    airlineName: "Delta Airlines",
    departureTime: "07:30",
    departureAirport: "JFK A",
    arrivalTime: "10:45",
    arrivalAirport: "MIA",
    duration: "3h 15m",
    stops: "Non-stop",
    price: "US$155",
    type: "Round-trip",
    features: ["Checked baggage included"],
  },
  {
    id: "flight-3",
    airlineLogo: "/placeholder.svg?height=44&width=44",
    airlineName: "United Airlines",
    departureTime: "08:00",
    departureAirport: "EWR C",
    arrivalTime: "12:00",
    arrivalAirport: "MIA",
    duration: "4h 00m",
    stops: "1 stop",
    price: "US$130",
    type: "Round-trip",
    features: [],
  },
  {
    id: "flight-4",
    airlineLogo: "/placeholder.svg?height=44&width=44",
    airlineName: "Southwest Airlines",
    departureTime: "09:00",
    departureAirport: "LGA B",
    arrivalTime: "13:00",
    arrivalAirport: "MIA",
    duration: "4h 00m",
    stops: "1 stop",
    price: "US$110",
    type: "Round-trip",
    features: ["2 checked bags free"],
  },
  {
    id: "flight-5",
    airlineLogo: "/placeholder.svg?height=44&width=44",
    airlineName: "Spirit Airlines",
    departureTime: "10:00",
    departureAirport: "JFK A",
    arrivalTime: "14:30",
    arrivalAirport: "MIA",
    duration: "4h 30m",
    stops: "1 stop",
    price: "US$90",
    type: "One-way",
    features: [],
  },
]

/* -------------------------------------------------------------------------- */
/*                          MOCK DESTINATION / ROUTE TABS                     */
/* -------------------------------------------------------------------------- */
const attractionsByRegion: Record<
  string,
  {
    id: string
    name: string
    description: string
    image: string
    rating: number
    reviews: number
    price: string
  }[]
> = {
  "Flights to Popular Destination": [
    {
      id: "new-york",
      name: "New York City",
      description: "The city that never sleeps. Explore iconic landmarks and vibrant neighborhoods.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.8,
      reviews: 12_345,
      price: "$300",
    },
    {
      id: "paris",
      name: "Paris",
      description: "The city of love and lights. Discover romantic avenues and exquisite cuisine.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.7,
      reviews: 9_876,
      price: "$450",
    },
  ],
  "Popular Flights Routes": [
    {
      id: "london-dubai",
      name: "London → Dubai",
      description: "A popular route for business and leisure travellers, connecting two global hubs.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.5,
      reviews: 5_678,
      price: "$600",
    },
  ],
  "Popular Airlines": [
    {
      id: "turkish-airlines",
      name: "Turkish Airlines",
      description: "Award-winning airline with a vast network, known for its excellent service.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.9,
      reviews: 20_000,
      price: "$700",
    },
  ],
  "Popular Airports": [
    {
      id: "dxb",
      name: "Dubai International Airport (DXB)",
      description: "One of the busiest airports in the world, a major hub for international travel.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.6,
      reviews: 15_000,
      price: "$100",
    },
  ],
  "Cheap Flights to Countries": [
    {
      id: "thailand",
      name: "Thailand",
      description: "Affordable flights to beautiful beaches and vibrant culture.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.7,
      reviews: 10_000,
      price: "$500",
    },
  ],
}

/* -------------------------------------------------------------------------- */
/*                               PAGE COMPONENT START                         */
/* -------------------------------------------------------------------------- */
interface PageProps {
  params: {
    search: string
  }
}

export default function FlightSearchPage({ params }: PageProps) {
  const searchParams = useSearchParams()
  const [isClient, setIsClient] = useState(false)
  const initialDestination = searchParams.get("toWhere") ?? "Miami – All airports" // Corrected param name
  const initialFrom = searchParams.get("fromWhere") ?? "New York – All airports" // Corrected param name
  const initialPassengers = searchParams.get("passengers") ?? "1 Adult, Economy" // New line
  const [fromAirport, setFromAirport] = useState(initialFrom)
  const [toAirport, setToAirport] = useState(initialDestination)
  const [passengers, setPassengers] = useState(initialPassengers) // New line

  useEffect(() => {
    setIsClient(true)
    const dest = searchParams.get("toWhere") // Corrected param name
    if (dest && dest !== toAirport) setToAirport(dest)
    const from = searchParams.get("fromWhere") // Corrected param name
    if (from && from !== fromAirport) setFromAirport(from)
    const pax = searchParams.get("passengers") // New line
    if (pax && pax !== passengers) setPassengers(pax) // New line
  }, [searchParams, toAirport, fromAirport, passengers]) // Add passengers to dependencies

  
     if (!isClient) {
	return(<FlightLoading/> )
  }

  /* FAQs */
  const faqs = [
    {
      q: "How to find the cheapest flights?",
      a: ["Look for flexible dates and consider budget airlines.", "Book in advance.", "Set price alerts."],
    },
    {
      q: "What is the best time to book?",
      a: [
        "2-3 months before domestic travel, 3-6 months for international.",
        "Avoid peak seasons.",
        "Mid-week flights are often cheaper.",
      ],
    },
    {
      q: "Can I change my flight after booking?",
      a: [
        "Depends on the airline's policy and fare rules.",
        "Fees may apply.",
        "Contact customer service for assistance.",
      ],
    },
  ]

  
  // Function to filter flights based on category
  const getFilteredFlights = (categoryId: string) => {
    switch (categoryId) {
      case "Non-stop First":
        return mockFlights.filter((f) => f.stops === "Non-stop")
      case "Recommended":
        // For demonstration, let's say recommended are non-stop and under $150
        return mockFlights.filter((f) => f.stops === "Non-stop" && Number.parseFloat(f.price.replace("US$", "")) < 150)
      case "Cheapest":
        // Sort by price for cheapest, or just return all for simplicity
        return [...mockFlights].sort(
          (a, b) => Number.parseFloat(a.price.replace("US$", "")) - Number.parseFloat(b.price.replace("US$", "")),
        )
      default:
        return mockFlights
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavFlight />
      <main className="flex-1 pt-20 px-5 md:px-14">
        <div className="flex flex-col md:flex-row gap-6">
          <aside className="w-full md:w-1/4 space-y-6 border rounded-lg p-2">
            <div className="flex items-center justify-between border bg-slate-100 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <Label htmlFor="select-individual" className="text-base font-semibold text-gray-700">
                  Select flights individually
                </Label>
                <Info className="h-6 w-6 text-gray-400" />
              </div>
              <Switch id="select-individual" />
            </div>
            <div className="border-b pb-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-700">Filters (Departure)</h3>
                <Button variant="link" className="p-0 h-auto text-blue-600 text-sm">
                  Clear All
                </Button>
              </div>
              {/* Example tag */}
              <div className="flex items-center gap-2 mt-3">
                <span className="text-sm text-gray-600 border rounded-full px-3 py-1 flex items-center gap-1">
                  Oneworld <X className="h-3 w-3 cursor-pointer" />
                </span>
              </div>
            </div>
            <div className="border-b pb-4">
              <Collapsible>
                <CollapsibleTrigger className="w-full flex justify-between items-center text-gray-700 font-semibold">
                  <h4 className="font-semibold text-gray-700">Recommended</h4>
                  <ArrowDown className="h-4 w-4 transition-transform data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="">
                  {[
                    { id: "nonstop", label: "Non-stop" },
                    { id: "baggage", label: "Checked baggage included" },
                    { id: "hide-budget", label: "Hide budget airlines" },
                  ].map(({ id, label }) => (
                    <div key={id} className="flex items-center space-x-2 p-1">
                      <Checkbox id={id} />
                      <Label htmlFor={id}>{label}</Label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            </div>
            <div className="border-b pb-4">
              <Collapsible>
                <CollapsibleTrigger className="w-full flex justify-between items-center text-gray-700 font-semibold">
                  <h4 className="font-semibold text-gray-700">Recommended</h4>
                  <ArrowDown className="h-4 w-4 transition-transform data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="">
                  {[
                    { id: "nonstop", label: "Non-stop" },
                    { id: "baggage", label: "Checked baggage included" },
                    { id: "hide-budget", label: "Hide budget airlines" },
                  ].map(({ id, label }) => (
                    <div key={id} className="flex items-center space-x-2 p-1">
                      <Checkbox id={id} />
                      <Label htmlFor={id}>{label}</Label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            </div>
            <div className="border-b pb-4">
              <Collapsible>
                <CollapsibleTrigger className="w-full flex justify-between items-center text-gray-700 font-semibold">
                  <h4 className="font-semibold text-gray-700">Recommended</h4>
                  <ArrowDown className="h-4 w-4 transition-transform data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="">
                  {[
                    { id: "nonstop", label: "Non-stop" },
                    { id: "baggage", label: "Checked baggage included" },
                    { id: "hide-budget", label: "Hide budget airlines" },
                  ].map(({ id, label }) => (
                    <div key={id} className="flex items-center space-x-2 p-1">
                      <Checkbox id={id} />
                      <Label htmlFor={id}>{label}</Label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            </div>
            <div className="border-b pb-4">
              <Collapsible>
                <CollapsibleTrigger className="w-full flex justify-between items-center text-gray-700 font-semibold">
                  <h4 className="font-semibold text-gray-700">Recommended</h4>
                  <ArrowDown className="h-4 w-4 transition-transform data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent className="">
                  {[
                    { id: "nonstop", label: "Non-stop" },
                    { id: "baggage", label: "Checked baggage included" },
                    { id: "hide-budget", label: "Hide budget airlines" },
                  ].map(({ id, label }) => (
                    <div key={id} className="flex items-center space-x-2 p-1">
                      <Checkbox id={id} />
                      <Label htmlFor={id}>{label}</Label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            </div>
          </aside>
          <section className="flex-1 space-y-1">
            <Tabs defaultValue="Cheapest" className="w-full">
              <TabsList className="border bg-gray-100 text-gray-700 rounded-md p-3 w-full justify-evenly hover:border">
                {priceCategories.map((price_category) => (
                  <TabsTrigger
                    key={price_category.id}
                    value={price_category.id}
                    className="font-semibold text-base md:text-lg hover:bg-white hover:border-gray-300 w-full rounded-md data-[state=active]:border data-[state=active]:bg-white data-[state=active]:border-b-0"
                  >
                    {price_category.title}
                  </TabsTrigger>
                ))}
              </TabsList>
              {priceCategories.map((price_category) => (
                <TabsContent key={price_category.id} value={price_category.id} className="mt-1">
                  {getFilteredFlights(price_category.id).map((f) => (
                   <Card key={f.id} className="p-4 flex items-center mb-4 justify-between">
                      <div className="flex items-center gap-9">
                        <Image
                          src={f.airlineLogo || "/placeholder.svg"}
                          alt={f.airlineName}
                          width={44}
                          height={44}
                          className="rounded-full"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <div className="flex-col">
                              <p className="text-xl font-semibold text-gray-700">{f.departureTime}</p>
                              <p className="text-base text-gray-700">{f.departureAirport}</p>
                            </div>
                            <div className="flex-col">
                              <span className="text-xs text-center text-gray-500">{f.duration}</span>
                              <LucideGitCommitHorizontal className="w-14 h-7" />
                            </div>
                            <div className="flex-col">
                              <p className="text-xl font-semibold text-gray-700">{f.arrivalTime}</p>
                              <p className="text-base text-gray-700">{f.arrivalAirport}</p>
                            </div>
                          </div>
                          <p className="text-sm py-1 text-gray-500">{f.stops}</p>
                          {f.features.map((ft) => (
                            <p key={ft} className="text-sm text-gray-500">
                              {ft}
                            </p>
                          ))}
                        </div>
                      </div>
                      <EllipsisVerticalIcon className="h-20 w-10" />
                      <div className="flex items-center space-x-3">
                        <div className="flex-col">
                          <p className="text-xl font-semibold text-gray-700">{f.price}</p>
                          <p className="text-base text-gray-600">{f.type}</p>
                        </div>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button className="mt-2 bg-blue-600 hover:bg-blue-700">Search</Button>
                          </DialogTrigger>
                          <DialogContent className="flex flex-col rounded max-h-[90vh] sm:max-w-[600px] lg:max-w-[1000px]">
                            <DialogHeader className="flex-shrink-0">
                              <DialogTitle className="text-gray-700 text-xl space-x-3 py-2 flex items-center font-semibold">
                                <span>{fromAirport}</span>{" "}
                                <span>
                                  <ArrowRightLeft />
                                </span>
                                <span>{toAirport}</span>
                                <span className="text-base text-gray-500 ml-2">({passengers})</span>{" "}
                                {/* Added passengers display */}
                              </DialogTitle>
                            </DialogHeader>
                            <div className="min-h-0 gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden">
                            <FlightDetails f={f} /></div>
                            <DialogFooter className="flex flex-row items-center space-x-4 justify-items-end">
                              <div className="flex-col">
                                <h4 className="text-blue-500 font-bold text-xl">{f.price}</h4>
                                <h4 className="text-sm text-gray-700 font-medium">{f.type}</h4>
                              </div>
                              <Link href="/flight/product"><Button className="py-5 font-semibold text-white hover:text-white bg-blue-600 hover:bg-blue-700">
                                Continue
                              </Button>
                              </Link>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </Card>
                  )) || (
                    <div className="col-span-full text-center py-12">
                      <div className="text-6xl mb-4">🗺️</div>
                      <p className="text-muted-foreground text-lg mb-2">No destinations found in this region</p>
                      <p className="text-sm text-gray-500">Check back soon for new exciting destinations!</p>
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </section>
        </div>
        <section className="py-10 ">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">How to Book Cheap Flights?</h2>
          <Table className="w-full rounded-md border">
            <TableBody>
              {faqs.map(({ q, a }) => (
                <TableRow key={q}>
                  <TableCell className="p-0">
                    <Collapsible>
                      <CollapsibleTrigger className="w-full flex justify-between items-center px-4 py-3 text-gray-700 font-semibold">
                        {q}
                        <ArrowDown className="h-4 w-4 transition-transform data-[state=open]:rotate-180" />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="px-4 pb-4 text-sm text-gray-600 space-y-1">
                        {a.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </CollapsibleContent>
                    </Collapsible>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>
      </main>
      <Footer />
    </div>
  )
}
