"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Plane,
  Hotel,
  Car,
  Ticket,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

type SearchType = "stays" | "flights" | "taxis" | "attractions";

export function SearchHero() {
  const [searchType, setSearchType] = useState<SearchType>("stays");
  const [destination, setDestination] = useState("");
  const router = useRouter();

  const searchTypes = [
    { id: "stays" as SearchType, label: "Stays", icon: Hotel },
    { id: "flights" as SearchType, label: "Flights", icon: Plane },
    { id: "taxis" as SearchType, label: "Taxis", icon: Car },
    { id: "attractions" as SearchType, label: "Attractions", icon: Ticket },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/${searchType}?q=${encodeURIComponent(destination)}`);
  };

  return (
    <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white text-center mb-4">
            Your Journey Starts Here
          </h1>
          <p className="text-lg md:text-xl text-white/90 text-center mb-12">
            Search stays, flights, taxis, and attractions all in one place
          </p>

          {/* Search Type Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {searchTypes.map((type) => {
              const Icon = type.icon;
              return (
                <motion.button
                  key={type.id}
                  onClick={() => setSearchType(type.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 md:px-6 py-3 rounded-lg flex items-center space-x-2 transition-all ${
                    searchType === type.id
                      ? "bg-white text-blue-600 shadow-lg"
                      : "bg-white/20 text-white hover:bg-white/30"
                  }`}
                >
                  <Icon className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="text-sm md:text-base">{type.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Search Form */}
          <motion.div
            key={searchType}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl p-4 md:p-6"
          >
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    placeholder={
                      searchType === "flights"
                        ? "From where?"
                        : searchType === "taxis"
                          ? "Pickup location"
                          : "Where to?"
                    }
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="pl-10 h-12 md:h-14 text-base"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input type="date" className="pl-10 h-12 md:h-14 text-base" />
                </div>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="number"
                    placeholder="Guests"
                    defaultValue="2"
                    className="pl-10 h-12 md:h-14 text-base"
                  />
                </div>
              </div>
              <Button
                type="submit"
                className="w-full h-12 md:h-14 text-base md:text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
