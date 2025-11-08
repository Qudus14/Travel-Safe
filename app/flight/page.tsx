"use client"

import { NavFlight } from "@/components/nav-ui/nav-flight"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import Footer from "@/components/ui/footer"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowDown, ArrowRightLeft, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import Loading from "../loading"

const attractionsByRegion = {
  "Flights to Popular Destination": [
    {
      id: "1",
      name: "New York City",
      description:
        "The city that never sleeps. Explore iconic landmarks, world-class museums, and vibrant neighborhoods.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.8,
      reviews: 12345,
      price: "$300",
    },
    {
      id: "2",
      name: "Paris",
      description: "The city of love and lights. Discover romantic avenues, historic art, and exquisite cuisine.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.7,
      reviews: 9876,
      price: "$450",
    },
    {
      id: "7",
      name: "Tokyo",
      description: "A bustling metropolis blending traditional culture with futuristic innovation.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.9,
      reviews: 15000,
      price: "$600",
    },
    {
      id: "8",
      name: "Sydney",
      description: "Home to the iconic Opera House and beautiful beaches, offering a vibrant outdoor lifestyle.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.6,
      reviews: 8000,
      price: "$750",
    },
  ],
  "Popular Flights Routes": [
    {
      id: "3",
      name: "London to Dubai",
      description: "A popular route for business and leisure travelers, connecting two global hubs.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.5,
      reviews: 5678,
      price: "$600",
    },
    {
      id: "9",
      name: "Los Angeles to Tokyo",
      description: "Direct flights connecting the West Coast to the heart of Japan.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.7,
      reviews: 7000,
      price: "$800",
    },
  ],
  "Popular Airlines": [
    {
      id: "4",
      name: "Turkish Airlines",
      description: "Award-winning airline with a vast network, known for its excellent service.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.9,
      reviews: 20000,
      price: "$700",
    },
    {
      id: "10",
      name: "Emirates",
      description: "Luxury travel experience with a global reach and state-of-the-art aircraft.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.9,
      reviews: 25000,
      price: "$900",
    },
  ],
  "Popular Airports": [
    {
      id: "5",
      name: "Dubai International Airport (DXB)",
      description: "One of the busiest airports in the world, a major hub for international travel.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.6,
      reviews: 15000,
      price: "$100",
    },
    {
      id: "11",
      name: "Hartsfield-Jackson Atlanta International Airport (ATL)",
      description: "The world's busiest airport, serving as a major gateway to the Southeastern United States.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.5,
      reviews: 18000,
      price: "$80",
    },
  ],
  "Cheap Flights to Countries": [
    {
      id: "6",
      name: "Thailand",
      description: "Affordable flights to a beautiful Southeast Asian country, famous for its beaches and culture.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.7,
      reviews: 10000,
      price: "$500",
    },
    {
      id: "12",
      name: "Vietnam",
      description: "Discover the rich history and stunning landscapes of Vietnam on a budget.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.6,
      reviews: 9000,
      price: "$550",
    },
  ],
}

const availableFlight = [
  {
    airline_names: "Ethopia Airlines",
    id: "Africa",
    from: "Wed,Jan 21",
    to: "Fri,Apr 01",
    price: 200,
    class: "Economy",
    where_to: "Maimi",
    from_where: "Lagos",
  },
  {
    airline_names: "Turkish Airlines",
    id: "Europe",
    from: "Tue,Jul 18",
    to: "Sat,Dec 11",
    price: 420,
    class: "Business",
    where_to: "Paris",
    from_where: "Oklahoma",
  },
  {
    airline_names: "Fly Emirate",
    id: "Dubia",
    from: "Wed,Sep 01",
    to: "Fri,Jan 11",
    price: 250,
    class: "Economy",
    where_to: "Saudi Arabia",
    from_where: "Egypt",
  },
  {
    airline_names: "American Airlines",
    id: "Central-America",
    from: "Mon,Aug 17",
    to: "Mon,Oct 30",
    price: 190,
    class: "First",
    where_to: "Toronto",
    from_where: "Cape Town",
  },
  {
    airline_names: "Cathay Pacific",
    id: "Asia",
    from: "Thur,May 22",
    to: "Sun,Feb 21",
    price: 342,
    class: "Business",
    where_to: "Dubia",
    from_where: "Abuja",
  },
]

function Flightpage() {
  
  const [isClient, setIsClient] = useState(false)
  
  useEffect(()=>{
    setIsClient(true)
  },[])
  
     if (!isClient) {
    return(<Loading/> )
    }

  const invoices = [
    {
      invoice: "How to find the cheapest flights?",
      paymentStatus: "Look for flexible dates and consider budget airlines.",
      totalAmount: "Book in advance.",
      paymentMethod: "Set price alerts.",
    },
    {
      invoice: "What is the best time to book?",
      paymentStatus: "2-3 months before domestic travel, 3-6 months for international.",
      totalAmount: "Avoid peak seasons.",
      paymentMethod: "Mid-week flights are often cheaper.",
    },
    {
      invoice: "Can I change my flight after booking?",
      paymentStatus: "Depends on the airline's policy and fare rules.",
      totalAmount: "Fees may apply.",
      paymentMethod: "Contact customer service for assistance.",
    },
  ]

  const categories = [
    { names: "Flights to Popular Destination", id: "Flights to Popular Destination" },
    { names: "Popular Flights Routes", id: "Popular Flights Routes" },
    { names: "Popular Airlines", id: "Popular Airlines" },
    { names: "Popular Airports", id: "Popular Airports" },
    { names: "Cheap Flights to Countries", id: "Cheap Flights to Countries" },
  ]

  return (
    <div>
      <NavFlight />
      <div className="px-5 md:px-14">
       <div className="grid grid-cols-1 pt-20 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {availableFlight.map((available) => (
              <Link
                key={available.id}
                href={`/flight/search?fromWhere=${encodeURIComponent(available.from_where)}&toWhere=${encodeURIComponent(available.where_to)}&departDate=${encodeURIComponent(available.from)}&returnDate=${encodeURIComponent(available.to)}`}
              >
                <Card className="w-full p-4 flex flex-col cursor-pointer">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center space-x-3">
                      <Image
                        src="/placeholder.svg?height=44&width=44"
                        alt="Turkish airline logo"
                        width={44}
                        height={44}
                        className="border rounded-full"
                      />
                      <p className="text-gray-700 font-medium">{available.airline_names}</p>
                    </div>
                    <span className="text-blue-500 hover:underline cursor-pointer font-semibold text-sm">More</span>
                  </div>
                  <p className="text-xl font-semibold p-1 flex items-center gap-3">
                    <span>{available.where_to}</span>
                    <span>
                      <ArrowRightLeft className="h-5 w-5" />
                    </span>
                    <span>{available.from_where}</span>
                  </p>
                  <p className="p-0.5 text-gray-700 font-medium">
                    {available.from} - {available.to}
                  </p>
                  <p className="p-0.5 text-gray-700 font-medium">{available.class}</p>
                  <p className="p-0.5 flex items-center justify-self-end mt-auto">
                    <span className="text-lg">From</span>
                    <span className="text-xl font-semibold ml-1">US${available.price}</span>
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        <div>
          <p className="text-2xl text-gray-700 font-semibold pt-2 py-2">Fly with our partner airline</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {availableFlight.map((available) => (
              <Link
                key={available.id}
                href={`/flight/search?fromWhere=${encodeURIComponent(available.from_where)}&toWhere=${encodeURIComponent(available.where_to)}&departDate=${encodeURIComponent(available.from)}&returnDate=${encodeURIComponent(available.to)}`}
              >
                <Card className="w-full p-4 flex flex-col cursor-pointer">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center space-x-3">
                      <Image
                        src="/placeholder.svg?height=44&width=44"
                        alt="Turkish airline logo"
                        width={44}
                        height={44}
                        className="border rounded-full"
                      />
                      <p className="text-gray-700 font-medium">{available.airline_names}</p>
                    </div>
                    <span className="text-blue-500 hover:underline cursor-pointer font-semibold text-sm">More</span>
                  </div>
                  <p className="text-xl font-semibold p-1 flex items-center gap-3">
                    <span>{available.where_to}</span>
                    <span>
                      <ArrowRightLeft className="h-5 w-5" />
                    </span>
                    <span>{available.from_where}</span>
                  </p>
                  <p className="p-0.5 text-gray-700 font-medium">
                    {available.from} - {available.to}
                  </p>
                  <p className="p-0.5 text-gray-700 font-medium">{available.class}</p>
                  <p className="p-0.5 flex items-center justify-self-end mt-auto">
                    <span className="text-lg">From</span>
                    <span className="text-xl font-semibold ml-1">US${available.price}</span>
                  </p>
                </Card>
              </Link>
            ))}
          </div>
          <p className="flex justify-center items-center py-4 text-blue-500 hover:underline cursor-pointer">
            <span>Show more</span>
            <span className="ml-1">
              <ArrowDown className="h-5 w-5" />
            </span>
          </p>
        </div>
        <div className="py-3">
          <p className="text-2xl font-semibold text-gray-700 py-2">How to Book Cheap Flights?</p>
          <Table className="w-full rounded-md border">
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.invoice}>
                  <TableCell className="font-semibold p-0">
                    <Collapsible className="p-2">
                      <CollapsibleTrigger className="flex justify-between items-center w-full text-gray-700 font-semibold text-base py-2 px-4 hover:bg-gray-50 transition-colors">
                        <span className="flex-grow text-left">{invoice.invoice}</span>
                        <ArrowDown className="h-4 w-4 shrink-0 transition-transform duration-200 data-[state=open]:rotate-180" />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="py-2 px-4 text-sm text-gray-600">
                        <p>{invoice.paymentStatus}</p>
                        <p>{invoice.totalAmount}</p>
                        <p>{invoice.paymentMethod}</p>
                      </CollapsibleContent>
                    </Collapsible>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="py-2">
          <p className="text-2xl font-semibold text-gray-700 py-4">Why travel with us</p>
          <Card className="p-5">
            <p className="py-2 text-gray-700 font-semibold text-base">Flights to Suit You</p>
            <p className="text-gray-700 font-medium text-sm mb-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum rem reiciendis eos laboriosam ratione
              culpa! Ducimus veniam quidem assumenda. Nisi reiciendis officiis tempora atque consectetur harum dolore
              neque, quos totam! Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt architecto quos quisquam,
              impedit accusamus autem doloremque, a laudantium exercitationem optio vero incidunt ipsa explicabo
              distinctio porro delectus tempora. Unde, distinctio!
            </p>
            <p className="text-blue-500 justify-self-end font-semibold text-base cursor-pointer hover:underline">
              Show More!
            </p>
          </Card>
        </div>
        <div className="py-2 mb-4">
          <p className="text-2xl font-semibold text-gray-700 py-4">Explore Popular Destinations & Routes</p>
          <Tabs defaultValue="Flights to Popular Destination" className="w-full">
            <TabsList className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mb-4 gap-2 p-1 h-auto">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="font-semibold text-sm md:text-base whitespace-nowrap"
                >
                  {category.names}
                </TabsTrigger>
              ))}
            </TabsList>
            {categories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {attractionsByRegion[category.id]?.map((attraction) => (
                    <Link
                      key={attraction.id}
                      href={`/flight/search?toWhere=${encodeURIComponent(attraction.name)}&category=${encodeURIComponent(category.id)}`}
                    >
                      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                        <CardHeader className="p-0">
                          <div className="aspect-square relative overflow-hidden">
                            <Image
                              src={attraction.image || "/placeholder.svg?height=400&width=400"}
                              alt={attraction.name}
                              fill
                              className="object-cover hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                        </CardHeader>
                        <CardContent className="p-4">
                          <CardTitle className="text-lg mb-2 line-clamp-1">{attraction.name}</CardTitle>
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{attraction.description}</p>
                          <div className="flex items-center gap-2 mb-3">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{attraction.rating}</span>
                            </div>
                            <span className="text-sm text-muted-foreground">
                              ({attraction.reviews.toLocaleString()} reviews)
                            </span>
                          </div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0 flex items-center justify-between">
                          <span className="text-2xl font-bold text-green-600">{attraction.price}</span>
                          <Button className="bg-blue-600 hover:bg-blue-700">View Details</Button>
                        </CardFooter>
                      </Card>
                    </Link>
                  )) || (
                    <div className="col-span-full text-center py-12">
                      <div className="text-6xl mb-4">🗺️</div>
                      <p className="text-muted-foreground text-lg mb-2">No destinations found in this category</p>
                      <p className="text-sm text-gray-500">Check back soon for new exciting destinations!</p>
                    </div>
                  )}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Flightpage
