"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BoxIcon, FerrisWheel, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { NavAttraction } from "@/components/nav-ui/nav-attraction"
import Footer from "@/components/ui/footer"
import { useEffect, useState } from "react"
import Loading from "../loading"
interface Attraction {
  id: string
  slug: string
  name: string
  description: string
  image: string
  rating: number
  reviews: number
  price: string
  location: string
  category: string
  region: string
  fullDescription: string
  highlights: string[]
  duration: string
  difficulty: string
  bestTimeToVisit: string
  included: string[]
}
const attractions: Attraction[] = [
  {
    id: "1",
    slug: "eiffel-tower",
    name: "Eiffel Tower",
    description: "Iconic iron lattice tower and symbol of Paris, offering breathtaking city views.",
    image: "/placeholder.svg?height=400&width=600",
    rating: 4.6,
    reviews: 125000,
    price: "$29",
    location: "Paris, France",
    category: "Historical Sites",
    region: "Europe",
    fullDescription:
      "The Eiffel Tower stands as one of the world's most recognizable landmarks and a symbol of France. Built in 1889 for the World's Fair, this iron lattice tower rises 330 meters above Paris, offering spectacular panoramic views of the City of Light. Visitors can ascend to multiple levels, dine in its restaurants, and witness the tower's magical hourly light show after sunset.",
    highlights: ["Panoramic city views", "Historic architecture", "Evening light show", "Fine dining restaurants"],
    duration: "2-3 hours",
    difficulty: "Easy",
    bestTimeToVisit: "Early morning or evening",
    included: ["Skip-the-line access", "Elevator to 2nd floor", "Audio guide", "City map"],
  },
  {
    id: "2",
    slug: "colosseum-rome",
    name: "Colosseum",
    description: "Ancient Roman amphitheater and one of the New Seven Wonders of the World.",
    image: "/placeholder.svg?height=400&width=600",
    rating: 4.5,
    reviews: 98000,
    price: "$35",
    location: "Rome, Italy",
    category: "Historical Sites",
    region: "Europe",
    fullDescription:
      "The Colosseum, also known as the Flavian Amphitheatre, is an ancient Roman amphitheater that once hosted gladiatorial contests and public spectacles. This architectural marvel, completed in 80 AD, could hold up to 80,000 spectators and remains one of Rome's most visited attractions and a UNESCO World Heritage Site.",
    highlights: [
      "Ancient Roman architecture",
      "Underground chambers",
      "Gladiator history",
      "Archaeological significance",
    ],
    duration: "2-4 hours",
    difficulty: "Moderate",
    bestTimeToVisit: "Early morning",
    included: ["Skip-the-line entry", "Audio guide", "Access to arena floor", "Roman Forum access"],
  },
  {
    id: "3",
    slug: "sagrada-familia",
    name: "Sagrada Família",
    description: "Antoni Gaudí's masterpiece basilica, a UNESCO World Heritage Site in Barcelona.",
    image: "/placeholder.svg?height=400&width=600",
    rating: 4.7,
    reviews: 87000,
    price: "$42",
    location: "Barcelona, Spain",
    category: "Cultural Experiences",
    region: "Europe",
    fullDescription:
      "The Sagrada Família is Antoni Gaudí's unfinished masterpiece and one of the most unique architectural wonders in the world. This extraordinary basilica combines Gothic and Art Nouveau forms, featuring intricate facades that tell the story of Christ's life. Construction began in 1882 and continues today, making it a living work of art.",
    highlights: ["Unique Gaudí architecture", "Stunning stained glass", "Nativity and Passion facades", "Tower views"],
    duration: "2-3 hours",
    difficulty: "Easy",
    bestTimeToVisit: "Morning for best lighting",
    included: ["Fast-track entry", "Audio guide", "Tower access", "Museum visit"],
  },
  {
    id: "4",
    slug: "statue-of-liberty",
    name: "Statue of Liberty",
    description: "Symbol of freedom and democracy, welcoming visitors to New York Harbor.",
    image: "/placeholder.svg?height=400&width=600",
    rating: 4.4,
    reviews: 156000,
    price: "$25",
    location: "New York, USA",
    category: "Historical Sites",
    region: "North America",
    fullDescription:
      "The Statue of Liberty, a gift from France to the United States, stands as a universal symbol of freedom and democracy. Located on Liberty Island in New York Harbor, this colossal neoclassical sculpture has welcomed millions of immigrants and visitors since 1886. The statue offers incredible views of Manhattan and the harbor.",
    highlights: ["Symbol of freedom", "Harbor views", "Immigration history", "Crown access available"],
    duration: "3-4 hours",
    difficulty: "Moderate",
    bestTimeToVisit: "Morning",
    included: ["Ferry transportation", "Audio tour", "Ellis Island access", "Museum entry"],
  },
  {
    id: "5",
    slug: "grand-canyon",
    name: "Grand Canyon",
    description: "One of the world's most spectacular natural wonders carved by the Colorado River.",
    image: "/placeholder.svg?height=400&width=600",
    rating: 4.8,
    reviews: 203000,
    price: "$35",
    location: "Arizona, USA",
    category: "Natural Wonders",
    region: "North America",
    fullDescription:
      "The Grand Canyon is a steep-sided canyon carved by the Colorado River in Arizona. This UNESCO World Heritage Site stretches 277 miles long, up to 18 miles wide, and reaches depths of over a mile. The canyon's layered bands of red rock reveal millions of years of geological history and offer some of the most breathtaking vistas on Earth.",
    highlights: ["Breathtaking vistas", "Geological wonder", "Hiking trails", "Sunrise/sunset views"],
    duration: "Full day",
    difficulty: "Varies",
    bestTimeToVisit: "Spring and fall",
    included: ["Park entry", "Visitor center access", "Shuttle service", "Trail maps"],
  },
  {
    id: "6",
    slug: "great-wall-china",
    name: "Great Wall of China",
    description: "Ancient fortification system and one of the most impressive architectural feats in history.",
    image: "/placeholder.svg?height=400&width=600",
    rating: 4.6,
    reviews: 178000,
    price: "$45",
    location: "Beijing, China",
    category: "Historical Sites",
    region: "Asia",
    fullDescription:
      "The Great Wall of China is a series of fortifications built across the historical northern borders of ancient Chinese states. Stretching over 13,000 miles, this UNESCO World Heritage Site represents one of the most impressive architectural feats in human history. The most visited sections near Beijing offer stunning mountain views and well-preserved watchtowers.",
    highlights: ["Ancient fortifications", "Mountain scenery", "Historical significance", "Watchtowers"],
    duration: "4-6 hours",
    difficulty: "Moderate to challenging",
    bestTimeToVisit: "Spring and autumn",
    included: ["Section access", "Cable car option", "Guide service", "Traditional lunch"],
  },
]
const attractionsByRegion = attractions.reduce(
  (acc, attraction) => {
    if (!acc[attraction.region]) {
      acc[attraction.region] = []
    }
    acc[attraction.region].push(attraction)
    return acc
  },
  {} as Record<string, Attraction[]>,
)
export default function AttractionsPage() {
  const [isClient, setIsClient] = useState(false)
      
  const categories = [
    { names: "Europe", id: "Europe" },
    { names: "North America", id: "North America" },
    { names: "Asia", id: "Asia" },
    { names: "Africa", id: "Africa" },
    { names: "Oceania", id: "Oceania" },
    { names: "Middle East", id: "Middle East" },
    { names: "Caribbean", id: "Caribbean" },
    { names: "South America", id: "South America" },
  ]
  useEffect(()=>{
        setIsClient(true)
      },[])
      
         if (!isClient) {
        return(<Loading/> )
        }
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {" "}
      {/* Added flex-col and min-h-screen */}
      <NavAttraction />
      <div className="flex-1">
        {" "}
        {/* This div will now grow to fill available space */}
        <div className="md:p-4 p-2 md:px-14 px-5">
          <div className="flex-col md:p-4 p-2 md:px-14 px-5">
            <p className="py-2 text-lg font-semibold text-gray-800">Top destinations</p>
            <div className="grid md:grid-cols-3 sm:grid-cols-1 sm:gap-2 gap-4">
              <Card className="w-full h-80 mb-2 bg-gradient-to-br from-blue-50 to-blue-100">
                <CardContent className="p-6 flex flex-col justify-center items-center h-full">
                  <div className="text-4xl mb-4">🏛️</div>
                  <h3 className="text-lg font-semibold mb-2">Historical Sites</h3>
                  <p className="text-sm text-gray-600 text-center">Explore ancient wonders and historical landmarks</p>
                </CardContent>
              </Card>
              <Card className="w-full h-80 mb-2 bg-gradient-to-br from-green-50 to-green-100">
                <CardContent className="p-6 flex flex-col justify-center items-center h-full">
                  <div className="text-4xl mb-4">🏔️</div>
                  <h3 className="text-lg font-semibold mb-2">Natural Wonders</h3>
                  <p className="text-sm text-gray-600 text-center">
                    Discover breathtaking landscapes and natural beauty
                  </p>
                </CardContent>
              </Card>
              <Card className="w-full h-80 mb-2 bg-gradient-to-br from-purple-50 to-purple-100">
                <CardContent className="p-6 flex flex-col justify-center items-center h-full">
                  <div className="text-4xl mb-4">🎨</div>
                  <h3 className="text-lg font-semibold mb-2">Cultural Experiences</h3>
                  <p className="text-sm text-gray-600 text-center">Immerse yourself in local culture and traditions</p>
                </CardContent>
              </Card>
              <Card className="w-full h-80 mb-2 bg-gradient-to-br from-orange-50 to-orange-100">
                <CardContent className="p-6 flex flex-col justify-center items-center h-full">
                  <div className="text-4xl mb-4">🏖️</div>
                  <h3 className="text-lg font-semibold mb-2">Beach Destinations</h3>
                  <p className="text-sm text-gray-600 text-center">Relax on pristine beaches and tropical paradises</p>
                </CardContent>
              </Card>
              <Card className="w-full h-80 mb-2 bg-gradient-to-br from-red-50 to-red-100">
                <CardContent className="p-6 flex flex-col justify-center items-center h-full">
                  <div className="text-4xl mb-4">🎢</div>
                  <h3 className="text-lg font-semibold mb-2">Adventure Parks</h3>
                  <p className="text-sm text-gray-600 text-center">Thrilling rides and exciting entertainment</p>
                </CardContent>
              </Card>
              <Card className="w-full h-80 mb-2 bg-gradient-to-br from-yellow-50 to-yellow-100">
                <CardContent className="p-6 flex flex-col justify-center items-center h-full">
                  <div className="text-4xl mb-4">🍽️</div>
                  <h3 className="text-lg font-semibold mb-2">Culinary Tours</h3>
                  <p className="text-sm text-gray-600 text-center">Taste authentic local cuisine and delicacies</p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="border-b border-b-gray-400 md:p-4 p-2 md:px-14 px-5" />
          <div className="flex-col md:p-4 p-2 md:px-14 px-5">
            <p className="py-2 text-lg font-semibold text-gray-800">{"We've got you covered"}</p>
            <div className="grid md:grid-cols-3 sm:grid-cols-1 sm:gap-2 gap-4">
              <div className="flex space-x-3 items-center">
                <BoxIcon className="h-20 w-20 text-blue-600" />
                <div className="flex-col">
                  <p className="text-gray-700 font-semibold text-sm">Explore top attractions</p>
                  <p className="text-gray-700 text-sm">
                    Discover world-famous landmarks, hidden gems, and must-see destinations across the globe with our
                    curated selection of top-rated attractions.
                  </p>
                </div>
              </div>
              <div className="flex space-x-3 items-center">
                <BoxIcon className="h-20 w-20 text-green-600" />
                <div className="flex-col">
                  <p className="text-gray-700 font-semibold text-sm">Best prices guaranteed</p>
                  <p className="text-gray-700 text-sm">
                    Get the best deals on tickets and tours with our price match guarantee. Save money while
                    experiencing the world's most incredible destinations.
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <FerrisWheel className="h-20 w-20 text-purple-600" />
                <div className="flex-col">
                  <p className="text-gray-700 font-semibold text-sm">Skip the lines</p>
                  <p className="text-gray-700 text-sm">
                    Save time with fast-track entry tickets and skip-the-line access to popular attractions. Spend more
                    time exploring and less time waiting.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="border-b border-b-gray-400 md:p-4 p-2 md:px-14 px-5" />
          <div className="flex-col md:p-4 p-2 md:px-14 px-5">
            <p className="py-1 text-lg font-semibold text-gray-800">Explore more destinations</p>
            <p className="text-sm text-gray-600 mb-6">Find things to do in cities around the world</p>
            <Tabs defaultValue="Europe" className="w-full">
              <TabsList>
                <div className="bg-slate-100 w-full rounded-md grid grid-cols-4 md:grid-cols-8 mb-10 md:mb-4 md:space-x-4 gap-2 space-x-0 md:px-0 px-0 py-2">
                {categories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id} className="font-semibold text-base md:text-lg">
                    {category.names}
                  </TabsTrigger>
                ))}
                </div>
              </TabsList>
              {categories.map((category) => (
                <TabsContent key={category.id} value={category.id} className="mt-10 md:mt-8">
                  <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-4">
                    {attractionsByRegion[category.id]?.map((attraction) => (
                      <Link key={attraction.id} href={`/attractions/${attraction.slug}`}>
                        <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                          <CardHeader className="p-0">
                            <div className="aspect-square relative overflow-hidden">
                              <Image
                                src={attraction.image || "/placeholder.svg"}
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
                        <p className="text-muted-foreground text-lg mb-2">No destinations found in this region</p>
                        <p className="text-sm text-gray-500">Check back soon for new exciting destinations!</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
