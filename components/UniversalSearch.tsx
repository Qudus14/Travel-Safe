"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, Plane, Hotel, Car, MapPin } from "lucide-react";
import { Input } from "./ui/input";

interface UniversalSearchProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
}

export function UniversalSearch({
  onSearch,
  placeholder = "Search...",
}: UniversalSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    }
    setIsOpen(false);
  };

  const quickLinks = [
    { icon: Hotel, label: "Stays", path: "/stays" },
    { icon: Plane, label: "Flights", path: "/flights" },
    { icon: Car, label: "Car Rentals", path: "/taxis" },
    { icon: MapPin, label: "Attractions", path: "/attractions" },
  ];

  return (
    <>
      {/* Search Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="flex items-center space-x-2 bg-white rounded-lg px-4 py-2 shadow-md hover:shadow-lg transition-shadow"
      >
        <Search className="w-5 h-5 text-gray-600" />
        <span className="text-gray-600 hidden md:inline">{placeholder}</span>
      </motion.button>

      {/* Search Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            {/* Search Panel */}
            <motion.div
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              className="fixed top-0 left-0 right-0 z-50 p-4 md:p-8"
            >
              <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-2xl p-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <Search className="w-6 h-6 text-gray-400" />
                    <form onSubmit={handleSearch} className="flex-1">
                      <Input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search for stays, flights, car rentals, or attractions..."
                        className="text-lg border-none shadow-none focus:ring-0"
                        autoFocus
                      />
                    </form>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                    >
                      <X className="w-6 h-6 text-gray-600" />
                    </button>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-sm text-gray-600 mb-3">Quick Links</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {quickLinks.map((link) => {
                        const Icon = link.icon;
                        return (
                          <a
                            key={link.path}
                            href={link.path}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                              <Icon className="w-5 h-5 text-blue-600" />
                            </div>
                            <span className="font-medium">{link.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
