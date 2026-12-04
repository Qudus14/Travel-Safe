"use client";

import { motion } from "motion/react";
import { HeroCarousel } from "../../components/HeroCarousel";
import { ScrollableCardRow } from "../../components/ScrollableCardRow";
import { Star, MapPin, ArrowRight } from "lucide-react";
import {
  travelTips,
  popularHotels,
  destinations,
} from "../../components/data/extendedData";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import Link from "next/link";
import { useHotel } from "@/hooks/hotel/use-hotel";
import { useEffect } from "react";

function HomePage() {
  // console.log("This is hope page");
  const { hotels, loading, error, getAvailableHotel } = useHotel();
  useEffect(() => {
    getAvailableHotel();
  }, [getAvailableHotel]);
  return (
    <div>
      {/* Hero Carousel with Search */}
      <HeroCarousel />

      {/* Enjoy Your Dream Vacation Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">HotelsPage</h2>
            <p className="text-xl text-gray-600">
              Plan and book your perfect trip with expert advice, travel tips,
              destination information and inspiration from us
            </p>
          </motion.div>

          <ScrollableCardRow title="" subtitle="">
            {travelTips.map((tip, index) => (
              <motion.div
                key={tip.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="min-w-[320px] md:min-w-[380px] snap-start"
              >
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="relative h-56 overflow-hidden">
                    <ImageWithFallback
                      src={`https://source.unsplash.com/800x600/?${encodeURIComponent(
                        tip.image,
                      )}`}
                      alt={tip.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                      {tip.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{tip.title}</h3>
                    <p className="text-gray-600">{tip.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </ScrollableCardRow>
        </div>
      </section>

      {/* Get Inspiration Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollableCardRow
            title="Get Inspiration for Your Next Trip"
            subtitle="Discover amazing destinations around the world"
          >
            {destinations.map((dest, index) => (
              <Link key={dest.id} href={`/flights?destination=${dest.name}`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="min-w-[300px] md:min-w-[350px] snap-start"
                >
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full hover:shadow-xl transition-all">
                    <div className="relative h-64">
                      <ImageWithFallback
                        src={dest.image}
                        alt={dest.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <div className="flex items-center space-x-2 mb-2">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{dest.country}</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-1">{dest.name}</h3>
                        <p className="text-sm text-white/90">
                          {dest.description}
                        </p>
                      </div>
                    </div>
                    <div className="p-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Flights from</p>
                        <p className="text-2xl font-bold text-blue-600">
                          ${dest.flightPrice}
                        </p>
                      </div>
                      <ArrowRight className="w-6 h-6 text-gray-400" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </ScrollableCardRow>
        </div>
      </section>

      {/* Popular Hotels Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollableCardRow
            title="Popular Hotels"
            subtitle="Stay at the world's most loved hotels"
          >
            {popularHotels.map((hotel, index) => (
              <Link key={hotel.id} href={`/stays/${hotel.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="min-w-[320px] md:min-w-[380px] snap-start"
                >
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full hover:shadow-xl transition-shadow">
                    <div className="relative h-56">
                      <ImageWithFallback
                        src={`https://source.unsplash.com/800x600/?${encodeURIComponent(
                          hotel.image,
                        )}`}
                        alt={hotel.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-lg flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="font-semibold">{hotel.rating}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold mb-2">{hotel.name}</h3>
                      <div className="flex items-center space-x-1 text-gray-600 mb-3">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{hotel.location}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        {hotel.reviews.toLocaleString()} reviews
                      </p>
                      <div className="flex items-center justify-between pt-3 border-t">
                        <div>
                          <p className="text-sm text-gray-600">Starting from</p>
                          <p className="text-2xl font-bold text-blue-600">
                            ${hotel.price}
                            <span className="text-sm text-gray-500">
                              /night
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </ScrollableCardRow>
        </div>
      </section>

      {/* Large Banner */}
      <section
        className="relative h-96 overflow-hidden mb-4"
        data-aos="fade-up"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1565444007614-6b38c78224df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJwbGFuZSUyMGZseWluZyUyMHN1bnNldHxlbnwxfHx8fDE3NzEyNTQ5NzR8MA&ixlib=rb-4.1.0&q=80&w=1080)`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/90" />
        </div>

        <div className="relative h-full flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready for Your Next Adventure?
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Join millions of travelers who trust TravelHub for unforgettable
              journeys
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
            >
              Start Exploring Now
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
