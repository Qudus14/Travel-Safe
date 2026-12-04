"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Plane, Clock, CheckCircle2, Star } from "lucide-react";
import { flights } from "../../components/data/mockData";
import { airlines } from "../../components/data/extendedData";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { NavFlight } from "@/components/nav-ui/nav-flight";
import Footer from "@/components/ui/footer";

interface Attraction {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  price: string;
}

const attractionsByRegion: Record<string, Attraction[]> = {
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
      description:
        "The city of love and lights. Discover romantic avenues, historic art, and exquisite cuisine.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.7,
      reviews: 9876,
      price: "$450",
    },
    {
      id: "7",
      name: "Tokyo",
      description:
        "A bustling metropolis blending traditional culture with futuristic innovation.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.9,
      reviews: 15000,
      price: "$600",
    },
    {
      id: "8",
      name: "Sydney",
      description:
        "Home to the iconic Opera House and beautiful beaches, offering a vibrant outdoor lifestyle.",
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
      description:
        "A popular route for business and leisure travelers, connecting two global hubs.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.5,
      reviews: 5678,
      price: "$600",
    },
    {
      id: "9",
      name: "Los Angeles to Tokyo",
      description:
        "Direct flights connecting the West Coast to the heart of Japan.",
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
      description:
        "Award-winning airline with a vast network, known for its excellent service.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.9,
      reviews: 20000,
      price: "$700",
    },
    {
      id: "10",
      name: "Emirates",
      description:
        "Luxury travel experience with a global reach and state-of-the-art aircraft.",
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
      description:
        "One of the busiest airports in the world, a major hub for international travel.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.6,
      reviews: 15000,
      price: "$100",
    },
    {
      id: "11",
      name: "Hartsfield-Jackson Atlanta International Airport (ATL)",
      description:
        "The world's busiest airport, serving as a major gateway to the Southeastern United States.",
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
      description:
        "Affordable flights to a beautiful Southeast Asian country, famous for its beaches and culture.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.7,
      reviews: 10000,
      price: "$500",
    },
    {
      id: "12",
      name: "Vietnam",
      description:
        "Discover the rich history and stunning landscapes of Vietnam on a budget.",
      image: "/placeholder.svg?height=400&width=400",
      rating: 4.6,
      reviews: 9000,
      price: "$550",
    },
  ],
};

function FlightPage() {
  const [loading, setLoading] = useState(true);
  const [flightsList, setFlightsList] = useState(flights);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setFlightsList(flights);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <LoadingSpinner message="Searching for flights..." />;
  }

  const categories = [
    {
      names: "Flights to Popular Destination",
      id: "Flights to Popular Destination",
    },
    { names: "Popular Flights Routes", id: "Popular Flights Routes" },
    { names: "Popular Airlines", id: "Popular Airlines" },
    { names: "Popular Airports", id: "Popular Airports" },
    { names: "Cheap Flights to Countries", id: "Cheap Flights to Countries" },
  ];

  const displayedFlights = showAll ? flightsList : flightsList.slice(0, 4);

  const whyTravelWithUs = [
    {
      title: "Best Price Guarantee",
      description: "Find a lower price? We'll match it.",
    },
    {
      title: "24/7 Customer Support",
      description: "We're here whenever you need us.",
    },
    {
      title: "Flexible Booking",
      description: "Free cancellation on most bookings.",
    },
    {
      title: "Trusted by Millions",
      description: "Join our community of happy travelers.",
    },
  ];

  return (
    <>
      <div className="bg-gray-50">
        {/* Hero Section with Search */}
        <div className="">
          <NavFlight />
        </div>

        <div className="max-w-7xl mt-28 mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          {/* Available Flights Grid */}
          <section>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h2 className="text-3xl font-bold mb-2">Available Flights</h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {displayedFlights.map((flight, index) => (
                <motion.div
                  key={flight.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <Link
                    href={`/flight/search?fromWhere=${encodeURIComponent(
                      flight.from
                    )}&toWhere=${encodeURIComponent(
                      flight.to
                    )}&departDate=${encodeURIComponent(
                      flight.departure
                    )}&returnDate=${encodeURIComponent(flight.arrival)}`}
                  >
                    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all h-full">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                            <Plane className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">
                              {flight.airline}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {flight.flightNumber}
                            </p>
                          </div>
                        </div>
                        {flight.available ? (
                          <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Available</span>
                          </div>
                        ) : (
                          <div className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                            Sold Out
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">
                            Departure
                          </p>
                          <p className="font-bold text-lg">
                            {flight.departure}
                          </p>
                          <p className="text-sm text-gray-700">
                            {flight.from.split("(")[0]}
                          </p>
                        </div>

                        <div className="flex flex-col items-center justify-center">
                          <div className="flex items-center space-x-2 text-gray-600 mb-2">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm">{flight.duration}</span>
                          </div>
                          <div className="w-full h-px bg-gray-300 relative">
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-2">
                              <span className="text-xs text-green-600 font-semibold">
                                {flight.stops === 0
                                  ? "Direct"
                                  : `${flight.stops} stop`}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-sm text-gray-600 mb-1">Arrival</p>
                          <p className="font-bold text-lg">{flight.arrival}</p>
                          <p className="text-sm text-gray-700">
                            {flight.to.split("(")[0]}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                          {flight.class}
                        </span>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">From</p>
                          <p className="text-2xl font-bold text-blue-600">
                            ${flight.price}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {!showAll && flightsList.length > 4 && (
              <div className="text-center mt-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowAll(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  Show More Flights
                </motion.button>
              </div>
            )}
          </section>

          {/* Fly with Partner Airlines */}
          <section data-aos="fade-up">
            <h2 className="text-3xl font-bold mb-8">
              Fly with Our Partner Airlines
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {airlines.map((airline, index) => (
                <motion.div
                  key={airline.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                    <Plane className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2 text-sm">{airline.name}</h3>
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span className="text-xs text-gray-600">
                      {airline.rating}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {airline.destinations} destinations
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* How to Book Cheap Flights - Accordion */}
          <section data-aos="fade-up">
            <h2 className="text-3xl font-bold mb-8">
              How to Book Cheap Flights?
            </h2>
            <Accordion
              type="single"
              collapsible
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <AccordionItem value="item-1" className="border-b px-6">
                <AccordionTrigger className="text-lg font-semibold hover:text-blue-600">
                  Book in Advance
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  Booking your flights 2-3 months in advance typically gives you
                  access to the best prices. Airlines often release their
                  cheapest seats early, and prices tend to increase as the
                  departure date approaches.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-b px-6">
                <AccordionTrigger className="text-lg font-semibold hover:text-blue-600">
                  Be Flexible with Dates
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  Flying mid-week (Tuesday-Thursday) is often cheaper than
                  weekends. Also, consider traveling during off-peak seasons
                  when demand is lower and prices drop significantly.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="border-b px-6">
                <AccordionTrigger className="text-lg font-semibold hover:text-blue-600">
                  Compare Multiple Airlines
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  Don&apos;t settle for the first option. Use our comparison tools to
                  check prices across different airlines and booking platforms.
                  Sometimes connecting flights can be significantly cheaper than
                  direct ones.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="px-6">
                <AccordionTrigger className="text-lg font-semibold hover:text-blue-600">
                  Sign Up for Price Alerts
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  Set up price alerts for your desired routes. We&apos;ll notify you
                  when prices drop, helping you book at the perfect moment and
                  save up to 40% on your flights.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          {/* Why Travel with Us */}
          <section data-aos="fade-up">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Why Travel with Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyTravelWithUs.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Explore Popular Destinations & Routes - Tabs */}
          <section data-aos="fade-up">
            <h2 className="text-3xl font-bold mb-8">
              Explore Popular Destinations & Routes
            </h2>
            <Tabs
              defaultValue="Flights to Popular Destination"
              className="w-full"
            >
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
              {categories.map((category, index) => (
                <TabsContent
                  key={category.id}
                  value={category.id}
                  className="mt-4"
                >
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                  >
                    {attractionsByRegion[category.id]?.map((attraction) => (
                      <Link
                        key={attraction.id}
                        href={`/flight/search?toWhere=${encodeURIComponent(
                          attraction.name
                        )}&category=${encodeURIComponent(category.id)}`}
                      >
                        <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                          <CardHeader className="p-0">
                            <div className="aspect-square relative overflow-hidden">
                              <Image
                                src={
                                  attraction.image ||
                                  "/placeholder.svg?height=400&width=400"
                                }
                                alt={attraction.name}
                                fill
                                className="object-cover hover:scale-110 transition-transform duration-300"
                              />
                            </div>
                          </CardHeader>
                          <CardContent className="p-4">
                            <CardTitle className="text-lg mb-2 line-clamp-1">
                              {attraction.name}
                            </CardTitle>
                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                              {attraction.description}
                            </p>
                            <div className="flex items-center gap-2 mb-3">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="text-sm font-medium">
                                  {attraction.rating}
                                </span>
                              </div>
                              <span className="text-sm text-muted-foreground">
                                ({attraction.reviews.toLocaleString()} reviews)
                              </span>
                            </div>
                          </CardContent>
                          <CardFooter className="p-4 pt-0 flex items-center justify-between">
                            <span className="text-2xl font-bold text-green-600">
                              {attraction.price}
                            </span>
                            <Button className="bg-blue-600 hover:bg-blue-700">
                              View Details
                            </Button>
                          </CardFooter>
                        </Card>
                      </Link>
                    )) || (
                      <div className="col-span-full text-center py-12">
                        <div className="text-6xl mb-4">🗺️</div>
                        <p className="text-muted-foreground text-lg mb-2">
                          No destinations found in this category
                        </p>
                        <p className="text-sm text-gray-500">
                          Check back soon for new exciting destinations!
                        </p>
                      </div>
                    )}
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default FlightPage;
