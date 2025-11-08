"use client"

import { useRouter, useSearchParams } from "next/navigation"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import Footer from "@/components/ui/footer"
import { NavAttraction } from "@/components/nav-ui/nav-attraction"
import { LocateIcon, LocateFixedIcon } from "lucide-react"
import Image from "next/image"
import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { AttractionFilter } from "@/components/attraction-ui/filter-ui"
import { AttractionPopular } from "@/components/attraction-ui/popular-ui"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import AttractionLoading from "./loading"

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

interface FilterState {
  categories: string[]
  regions: string[]
  difficulties: string[]
  showResultsWith: string[]
  reviewScores: string[]
  timeOfDay: string[]
  languages: string[]
  priceRange: [number, number]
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

interface AttractionPageProps {
  params: {
    slug: string
  }
}

export default function AttractionSearchPage({ params }: AttractionPageProps) {
 const searchParams = useSearchParams()
   const router = useRouter()
   const [isClient, setIsClient] = useState(false)
 
   const initialDestination = searchParams.get("toWhere") ?? "Miami – All airports"
   const initialFrom = searchParams.get("fromWhere") ?? "New York – All airports"
   const initialPassengers = searchParams.get("passengers") ?? "1 Adult, Economy"
 
   const [fromAirport, setFromAirport] = useState(initialFrom)
   const [toAirport, setToAirport] = useState(initialDestination)
   const [passengers, setPassengers] = useState(initialPassengers)

  // Initialize searchTerm from params.slug
  // const [searchTerm, setSearchTerm] = useState(params.slug.replace(/-/g, " "))
 
   useEffect(() => {
     setIsClient(true)
    //  setSearchTerm(params.slug.replace(/-/g, " "))
     const dest = searchParams.get("toWhere")
     if (dest && dest !== toAirport) setToAirport(dest)
     const from = searchParams.get("fromWhere")
     if (from && from !== fromAirport) setFromAirport(from)
     const pax = searchParams.get("passengers")
     if (pax && pax !== passengers) setPassengers(pax)
   }, [searchParams, toAirport, fromAirport, passengers,params.slug])
 
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    regions: [],
    difficulties: [],
    showResultsWith: [],
    reviewScores: [],
    timeOfDay: [],
    languages: [],
    priceRange: [0, 100],
  })

  const filterOptions = [
    { names: "Our top picks", id: "top-picks" },
    { names: "Lowest price", id: "lowest-price" },
    { names: "Best reviewed", id: "best-reviewed" },
  ]

  // Get unique values for filters
  const uniqueCategories = useMemo(() => {
    return [...new Set(attractions.map((a) => a.category))]
  }, [attractions])

  const uniqueRegions = useMemo(() => {
    return [...new Set(attractions.map((a) => a.region))]
  }, [attractions])

  const uniqueDifficulties = useMemo(() => {
    return [...new Set(attractions.map((a) => a.difficulty))]
  }, [attractions])

  // Static filter options for features not in data structure
  const showResultsWithOptions = [
    { id: "free-cancellation", label: "Free cancellation", total: 45 },
    { id: "skip-the-line", label: "Skip the line", total: 32 },
    { id: "audio-guide", label: "Audio guide", total: 28 },
    { id: "group-discount", label: "Group discount", total: 15 },
    { id: "wheelchair-accessible", label: "Wheelchair accessible", total: 22 },
  ]

  const reviewScoreOptions = [
    { id: "excellent", label: "Excellent: 9+", total: 25 },
    { id: "very-good", label: "Very good: 8+", total: 38 },
    { id: "good", label: "Good: 7+", total: 42 },
    { id: "fair", label: "Fair: 6+", total: 48 },
  ]

  const timeOfDayOptions = [
    { id: "morning", label: "Morning (6AM - 12PM)", total: 35 },
    { id: "afternoon", label: "Afternoon (12PM - 6PM)", total: 42 },
    { id: "evening", label: "Evening (6PM - 10PM)", total: 28 },
    { id: "night", label: "Night (10PM - 6AM)", total: 12 },
  ]

  const languageOptions = [
    { id: "english", label: "English", total: 48 },
    { id: "spanish", label: "Spanish", total: 32 },
    { id: "french", label: "French", total: 28 },
    { id: "german", label: "German", total: 25 },
    { id: "italian", label: "Italian", total: 22 },
    { id: "chinese", label: "Chinese", total: 18 },
  ]

  // Filter and sort attractions based on tab selection
  const getFilteredAttractions = (sortType: string) => {
    const filtered = attractions.filter((attraction) => {
      // const matchesSearch =
      //   attraction.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      //   attraction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      //   attraction.location.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = filters.categories.length === 0 || filters.categories.includes(attraction.category)
      const matchesRegion = filters.regions.length === 0 || filters.regions.includes(attraction.region)
      const matchesDifficulty =
        filters.difficulties.length === 0 || filters.difficulties.includes(attraction.difficulty)
      const price = Number.parseFloat(attraction.price.replace("$", ""))
      const matchesPrice = price >= filters.priceRange[0] && price <= filters.priceRange[1]

      return matchesCategory && matchesRegion && matchesDifficulty && matchesPrice
    })

    // Sort based on tab selection
    switch (sortType) {
      case "top-picks":
        filtered.sort((a, b) => {
          const scoreA = a.rating * 0.7 + (a.reviews / 1000) * 0.3
          const scoreB = b.rating * 0.7 + (b.reviews / 1000) * 0.3
          return scoreB - scoreA
        })
        break
      case "lowest-price":
        filtered.sort((a, b) => {
          const priceA = Number.parseFloat(a.price.replace("$", ""))
          const priceB = Number.parseFloat(b.price.replace("$", ""))
          return priceA - priceB
        })
        break
      case "best-reviewed":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }

    return filtered
  }

  // const handleFilterChange = (filterType: keyof FilterState, value: any) => {
  //   setFilters((prev) => ({
  //     ...prev,
  //     [filterType]: value,
  //   }))
  // }

  if (!isClient) {
    return <AttractionLoading />
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {" "}
      {/* Added flex-col and min-h-screen here */}
      <NavAttraction />
      <div className="flex-1">
        {" "}
        {/* This div will now grow to fill available space */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 py-2">
          {/* Breadcrumb */}
          <div className="inline-flex items-center mb-2">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/attractions" className="text-base font-bold">
                    Attractions
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href={`/attraction/${params.slug}`}
                    className="text-base font-bold text-blue-600 hover:text-blue-800"
                  >
                    {params.slug}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <h1 className="text-2xl font-bold mb-2"> attractions</h1>
          <p className="text-gray-600 mb-4">Search results</p>
          <div className="flex flex-col md:flex-row gap-x-6">
            {/* Search and Filter Controls - Sticky Sidebar */}
            <div className="w-full md:w-1/4 flex-shrink-0">
              {/* <div className="hidden md:flex flex-col bg-white rounded-lg shadow-sm border sticky top-4">
                {/* Sticky Filter Header */}
                <div className="border-b bg-white rounded-t-lg sticky top-0 z-10">
                  <p className="py-3 text-lg ml-3 font-semibold text-gray-600">Filter by:</p>
                </div>
                {/* Scrollable Filter Content */}
                <div className="flex-1">
                  {" "}
                  {/* Removed maxHeight and overflow-y-auto */}
                  {/* <div className="flex-col space-y-4 p-2"> */}
                    {/* Location Filter */}
                    {/* <div className="flex-col rounded-md">
                      <p className="text-gray-700 p-1 text-base font-semibold">Location</p>
                      <div className="p-2">
                        <AttractionFilter
                          items={uniqueRegions.map((region) => ({
                            id: region,
                            label: region,
                            total: attractions.filter((a) => a.region === region).length,
                          }))}
                          selectedItems={filters.regions}
                          onSelectionChange={(selected) => handleFilterChange("regions", selected)}
                        />
                      </div>
                    </div> */}
                    {/* Category Filter */}
                    {/* <div className="flex-col">
                      <p className="text-gray-700 p-1 text-base font-semibold">Category:</p>
                      <div className="p-2">
                        <AttractionPopular
                          items={uniqueCategories.map((category) => ({
                            id: category,
                            label: category,
                            total: attractions.filter((a) => a.category === category).length,
                          }))}
                          selectedItems={filters.categories}
                          onSelectionChange={(selected) => handleFilterChange("categories", selected)}
                        />
                      </div>
                    </div> */}
                    {/* Show Results With Filter */}
                    {/* <div className="flex-col">
                      <p className="text-gray-700 p-1 text-base font-semibold">Show results with</p>
                      <div className="p-2">
                        <AttractionPopular
                          items={showResultsWithOptions}
                          selectedItems={filters.showResultsWith}
                          onSelectionChange={(selected) => handleFilterChange("showResultsWith", selected)}
                        />
                      </div>
                    </div> */}
                    {/* Review Score Filter */}
                    {/* <div className="flex-col">
                      <p className="text-gray-700 p-1 text-base font-semibold">Review Score</p>
                      <div className="p-2">
                        <AttractionPopular
                          items={reviewScoreOptions}
                          selectedItems={filters.reviewScores}
                          onSelectionChange={(selected) => handleFilterChange("reviewScores", selected)}
                        />
                      </div>
                    </div> */}
                    {/* Time of Day Filter */}
                    {/* <div className="flex-col">
                      <p className="text-gray-700 p-1 text-base font-semibold">Time of day</p>
                      <div className="p-2">
                        <AttractionPopular
                          items={timeOfDayOptions}
                          selectedItems={filters.timeOfDay}
                          onSelectionChange={(selected) => handleFilterChange("timeOfDay", selected)}
                        />
                      </div>
                    </div> */}
                    {/* Languages Filter */}
                    {/* <div className="flex-col">
                      <p className="text-gray-700 p-1 text-base font-semibold">Languages</p>
                      <div className="p-2">
                        <AttractionPopular
                          items={languageOptions}
                          selectedItems={filters.languages}
                          onSelectionChange={(selected) => handleFilterChange("languages", selected)}
                        />
                      </div>
                    </div> */}
                    {/* Difficulty Level Filter */}
                    {/* <div className="flex-col pb-4">
                      <p className="text-gray-700 p-1 text-base font-semibold">Difficulty Level</p>
                      <div className="p-2">
                        <AttractionPopular
                          items={uniqueDifficulties.map((difficulty) => ({
                            id: difficulty,
                            label: difficulty,
                            total: attractions.filter((a) => a.difficulty === difficulty).length,
                          }))}
                          selectedItems={filters.difficulties}
                          onSelectionChange={(selected) => handleFilterChange("difficulties", selected)}
                        />
                      </div>
                    </div> */}
                  {/* </div> */}
                {/* </div> */}
              </div> 
            </div>
            {/* Attractions Tabs - Uses natural page scroll */}
            <div className="w-full md:w-3/4 flex-1 min-w-0">
              <Tabs defaultValue="top-picks" className="w-full">
                {/* Sticky Tabs Header */}
                <div className="sticky top-0 z-10 bg-white pb-4">
                  <TabsList className="border bg-gray-200 text-gray-700 rounded-full p-3 w-full justify-evenly hover:border">
                    {filterOptions.map((filter) => (
                      <TabsTrigger
                        key={filter.id}
                        value={filter.id}
                        className="font-semibold text-base md:text-lg hover:bg-white hover:border-gray-300 w-full rounded-full data-[state=active]:border data-[state=active]:bg-white data-[state=active]:border-b-0"
                      >
                        {filter.names}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>
                {/* Tabs Content - Natural flow, uses browser scroll */}
                {filterOptions.map((filter) => {
                  const filteredAttractions = getFilteredAttractions(filter.id)

                  return (
                    <TabsContent key={filter.id} value={filter.id} className="mt-4">
                      {filteredAttractions.length > 0 ? (
                        <>
                          <div className="space-y-1">
                            {filteredAttractions.map((attraction) => (
                              <Link key={attraction.id} href='/attractions/product'>
                                <Card className="overflow-hidden hover:shadow-lg p-3 space-x-3 mb-5 flex cursor-pointer">
                                  <div className="w-1/3 flex-shrink-0">
                                    <Image
                                      src={attraction.image || "/placeholder.svg"}
                                      alt={attraction.name}
                                      width={350}
                                      height={200}
                                      className="border rounded-md w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="flex-col py-2 md:py-0 w-2/3 flex justify-between">
                                    <div>
                                      <div className="flex justify-between items-start mb-2">
                                        <div className="flex-col">
                                          <p className="text-lg font-semibold text-gray-800">{attraction.name}</p>
                                          <p className="text-sm flex items-center space-x-1 text-gray-400">
                                            <LocateFixedIcon className="w-4 h-4" />
                                            <span>{attraction.location}</span>
                                          </p>
                                        </div>
                                        <div className="flex-col bg-gray-100 p-2 text-sm font-semibold text-gray-700 border rounded-md">
                                          <p className="font-semibold text-base text-right">{attraction.rating}</p>
                                          <p className="text-gray-500 text-sm text-right border-b-2">
                                            {attraction.difficulty}
                                          </p>
                                          <p className="text-gray-500 text-xs">
                                            {attraction.reviews.toLocaleString()} reviews
                                          </p>
                                        </div>
                                      </div>
                                      <p className="py-1 text-gray-500 text-base font-medium line-clamp-2">
                                        {attraction.description}
                                      </p>
                                    </div>
                                    <div className="flex-col">
                                      <div className="flex justify-between items-center mb-3">
                                        <div className="flex-col">
                                          <p className="text-sm text-gray-500">{attraction.duration}</p>
                                          <p className="text-sm text-gray-500 flex items-center space-x-1">
                                            <LocateIcon className="w-4 h-4" />
                                            <span>{attraction.category}</span>
                                          </p>
                                        </div>
                                        <div className="flex-col text-right">
                                          <p className="text-sm text-gray-500">
                                            <span>From </span>
                                            <span className="text-xl text-gray-700 font-semibold">
                                              {attraction.price}
                                            </span>
                                          </p>
                                          <p className="text-sm text-gray-500">{attraction.region}</p>
                                        </div>
                                      </div>
                                      <div className="flex justify-end">
                                        <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                                          See availability
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                </Card>
                              </Link>
                            ))}
                          </div>
                        </>
                      ) : (
                        <div className="text-center py-12">
                          <div className="text-6xl mb-4">🔍</div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">No attractions found</h3>
                          <p className="text-gray-600 mb-4">
                            Try adjusting your search criteria or filters to find more attractions.
                          </p>
                          <Button
                            onClick={() => {
                              setSearchTerm("")
                              setFilters({
                                categories: [],
                                regions: [],
                                difficulties: [],
                                showResultsWith: [],
                                reviewScores: [],
                                timeOfDay: [],
                                languages: [],
                                priceRange: [0, 100],
                              })
                            }}
                            variant="outline"
                          >
                            Clear All Filters
                          </Button>
                        </div>
                      )}
                    </TabsContent>
                  )
                })}
              </Tabs>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
