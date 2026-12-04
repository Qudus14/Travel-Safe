"use client";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Star,
  Users,
  CheckCircle2,
  Gauge,
  Fuel,
  Settings,
} from "lucide-react";
import { carRentals } from "../../components/data/extendedData";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import { Button } from "../../components/ui/button";
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";
import Image from "next/image";
import Link from "next/link";
import { NavTaxi } from "@/components/nav-ui/nav-taxi";
import Footer from "@/components/ui/footer";

function Taxis() {
  const [loading, setLoading] = useState(true);
  const [carList, setCarList] = useState(carRentals);
  const [filteredCars, setFilteredCars] = useState(carRentals);

  useEffect(() => {
    setTimeout(() => {
      setCarList(carRentals);
      setFilteredCars(carRentals);
      setLoading(false);
    }, 1000);
  }, []);

  const filterCars = (type: string) => {
    if (type === "all") {
      setFilteredCars(carList);
    } else {
      setFilteredCars(
        carList.filter((car) =>
          car.type.toLowerCase().includes(type.toLowerCase())
        )
      );
    }
  };

  if (loading) {
    return <LoadingSpinner message="Finding perfect vehicles for you..." />;
  }

  const carTypes = ["all", "sedan", "suv", "electric", "luxury"];

  return (
    <>
      <div className="bg-gray-50 min-h-screen">
        {/* Hero Section */}
        <div>
          <NavTaxi />
        </div>

        <div className="max-w-7xl mt-28 mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="inline-flex bg-white rounded-xl shadow-md p-1">
                {carTypes.map((type) => (
                  <TabsTrigger
                    key={type}
                    value={type}
                    onClick={() => filterCars(type)}
                    className="capitalize px-6 py-2"
                  >
                    {type === "all" ? "All Vehicles" : type}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </motion.div>

          {/* Car Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <Link href={`/taxis/${car.id}`}>
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all h-full">
                    <div className="relative h-56 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
                      <Image
                        src={car.image}
                        alt={`${car.brand} ${car.model}`}
                        width={50}
                        height={50}
                        className="w-full h-full object-contain transition-transform duration-500 hover:scale-110"
                      />
                      {!car.available && (
                        <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
                          Rented
                        </div>
                      )}
                      {car.available && (
                        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1.5 rounded-full text-sm font-semibold flex items-center space-x-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Available</span>
                        </div>
                      )}
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                        {car.year}
                      </div>
                      <div className="absolute bottom-4 right-4 flex items-center bg-blue-600 text-white px-3 py-1.5 rounded-lg">
                        <Star className="w-4 h-4 fill-current mr-1" />
                        <span className="font-semibold">{car.rating}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="mb-4">
                        <p className="text-sm text-gray-500 mb-1">
                          {car.brand}
                        </p>
                        <h3 className="text-2xl font-bold mb-1">{car.model}</h3>
                        <p className="text-sm text-gray-600">{car.type}</p>
                      </div>

                      {/* Car Specs */}
                      <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b">
                        <div className="flex flex-col items-center text-center">
                          <Users className="w-5 h-5 text-blue-600 mb-1" />
                          <span className="text-xs text-gray-600">
                            {car.seats} Seats
                          </span>
                        </div>
                        <div className="flex flex-col items-center text-center">
                          <Settings className="w-5 h-5 text-blue-600 mb-1" />
                          <span className="text-xs text-gray-600">
                            {car.transmission}
                          </span>
                        </div>
                        <div className="flex flex-col items-center text-center">
                          <Fuel className="w-5 h-5 text-blue-600 mb-1" />
                          <span className="text-xs text-gray-600">
                            {car.fuelType}
                          </span>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {car.features.slice(0, 3).map((feature) => (
                          <span
                            key={feature}
                            className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                        {car.features.length > 3 && (
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            +{car.features.length - 3} more
                          </span>
                        )}
                      </div>

                      {/* Price */}
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div>
                          <p className="text-sm text-gray-600">Price per day</p>
                          <p className="text-3xl font-bold text-blue-600">
                            ${car.pricePerDay}
                          </p>
                        </div>
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                          <Gauge className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredCars.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">
                No vehicles found in this category
              </p>
              <Button
                onClick={() => filterCars("all")}
                className="mt-4"
                variant="outline"
              >
                Show All Vehicles
              </Button>
            </div>
          )}

          {/* Why Choose Us Section */}
          <section className="mt-20" data-aos="fade-up">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Choose Our Car Rental Service?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Best Rates Guaranteed",
                  description:
                    "We offer competitive pricing with no hidden fees",
                  icon: "💰",
                },
                {
                  title: "24/7 Customer Support",
                  description: "Our team is always ready to assist you",
                  icon: "🎧",
                },
                {
                  title: "Flexible Rental Options",
                  description: "Daily, weekly, or monthly rentals available",
                  icon: "📅",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow"
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Taxis;
