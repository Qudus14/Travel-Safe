"use client"

import { LocateIcon, LocateFixedIcon } from "lucide-react"
import Image from "next/image"
import { useState, useMemo } from "react"
import { Card } from "../ui/card"
import { Button } from "../ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import Link from "next/link"
import { AttractionFilter } from "./filter-ui"
import { AttractionPopular } from "./popular-ui"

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

interface AttractionSearchProps {
  attractions: Attraction[]
  currentSlug?: string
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

function AttractionSearch({ attractions, currentSlug }: AttractionSearchProps) {
  const [searchTerm, setSearchTerm] = useState("")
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
      const matchesSearch =
        attraction.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        attraction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        attraction.location.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = filters.categories.length === 0 || filters.categories.includes(attraction.category)

      const matchesRegion = filters.regions.length === 0 || filters.regions.includes(attraction.region)

      const matchesDifficulty =
        filters.difficulties.length === 0 || filters.difficulties.includes(attraction.difficulty)

      const price = Number.parseFloat(attraction.price.replace("$", ""))
      const matchesPrice = price >= filters.priceRange[0] && price <= filters.priceRange[1]

      return matchesSearch && matchesCategory && matchesRegion && matchesDifficulty && matchesPrice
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

  const handleFilterChange = (filterType: keyof FilterState, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }))
  }

  return (
    <div className="flex flex-col md:flex-row gap-x-6">
      {/* Search and Filter Controls - Sticky Sidebar */}
      <div className="w-full md:w-1/4 flex-shrink-0">
        <div className="hidden md:flex flex-col bg-white rounded-lg shadow-sm border sticky top-4">
          {/* Sticky Filter Header */}
          <div className="border-b bg-white rounded-t-lg sticky top-0 z-10">
            <p className="py-3 text-lg ml-3 font-semibold text-gray-600">Filter by:</p>
          </div>
          {/* Scrollable Filter Content */}
          <div className="flex-1 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 4rem - 50px)' }}>
            <div className="flex-col space-y-4 p-2">
              {/* Location Filter */}
              <div className="flex-col rounded-md">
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
              </div>

              {/* Category Filter */}
              <div className="flex-col">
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
              </div>

              {/* Show Results With Filter */}
              <div className="flex-col">
                <p className="text-gray-700 p-1 text-base font-semibold">Show results with</p>
                <div className="p-2">
                  <AttractionPopular
                    items={showResultsWithOptions}
                    selectedItems={filters.showResultsWith}
                    onSelectionChange={(selected) => handleFilterChange("showResultsWith", selected)}
                  />
                </div>
              </div>

              {/* Review Score Filter */}
              <div className="flex-col">
                <p className="text-gray-700 p-1 text-base font-semibold">Review Score</p>
                <div className="p-2">
                  <AttractionPopular
                    items={reviewScoreOptions}
                    selectedItems={filters.reviewScores}
                    onSelectionChange={(selected) => handleFilterChange("reviewScores", selected)}
                  />
                </div>
              </div>

              {/* Time of Day Filter */}
              <div className="flex-col">
                <p className="text-gray-700 p-1 text-base font-semibold">Time of day</p>
                <div className="p-2">
                  <AttractionPopular
                    items={timeOfDayOptions}
                    selectedItems={filters.timeOfDay}
                    onSelectionChange={(selected) => handleFilterChange("timeOfDay", selected)}
                  />
                </div>
              </div>

              {/* Languages Filter */}
              <div className="flex-col">
                <p className="text-gray-700 p-1 text-base font-semibold">Languages</p>
                <div className="p-2">
                  <AttractionPopular
                    items={languageOptions}
                    selectedItems={filters.languages}
                    onSelectionChange={(selected) => handleFilterChange("languages", selected)}
                  />
                </div>
              </div>

              {/* Difficulty Level Filter */}
              <div className="flex-col pb-4">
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
              </div>
            </div>
          </div>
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
                    <p className="text-sm text-gray-600 mb-6">Showing {filteredAttractions.length} attractions</p>
                    <div className="space-y-5">
                      {filteredAttractions.map((attraction) => (
                        <Link key={attraction.id} href={`/attractions/${attraction.slug}`}>
                          <Card className="overflow-hidden hover:shadow-lg transition-all duration-200 hover:scale-[1.02] p-3 space-x-3 mb-5 flex cursor-pointer">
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
                                    <p className="text-gray-500 text-sm text-right border-b-2">{attraction.difficulty}</p>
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
                                      <span className="text-xl text-gray-700 font-semibold">{attraction.price}</span>
                                    </p>
                                    <p className="text-sm text-gray-500">{attraction.region}</p>
                                  </div>
                                </div>

                                <div className="flex justify-end">
                                  <Button className="bg-blue-500 hover:bg-blue-600 text-white">See availability</Button>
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
  )
}

export default AttractionSearch
