"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { ComboBox } from "../ui/combo-box";
import { DatePicker } from "../ui/date-picker";
import { motion } from "motion/react";

export function NavCarRental() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Initialize states from URL search parameters
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search-term") ?? "Search the car you need"
  );
  const [fromAirport, setFromAirport] = useState(
    searchParams.get("fromWhere") ?? "New York – All airports"
  );
  const [toAirport, setToAirport] = useState(
    searchParams.get("toWhere") ?? "Miami – All airports"
  );
  const [departDate, setDepartDate] = useState(
    searchParams.get("departDate") ?? "Wed, Jul 30"
  );
  const [returnDate, setReturnDate] = useState(
    searchParams.get("returnDate") ?? "Tue, Aug 05"
  );
  const [passengers, setPassengers] = useState(
    searchParams.get("passengers") ?? "1 Adult, Economy"
  );
  const [nonstopOnly, setNonstopOnly] = useState(
    searchParams.get("nonstop") === "true"
  );
  const [tripType, setTripType] = useState(
    searchParams.get("type") ?? "round-trip"
  );

  // Update states when URL search parameters change
  // This useEffect now only depends on searchParams, preventing internal state changes from looping.
  useEffect(() => {
    setSearchTerm(searchParams.get("searchTerm") ?? "Search the car you need");
    setFromAirport(searchParams.get("fromWhere") ?? "New York – All airports");
    setToAirport(searchParams.get("toWhere") ?? "Miami – All airports");
    setDepartDate(searchParams.get("departDate") ?? "Wed, Jul 30");
    setReturnDate(searchParams.get("returnDate") ?? "Tue, Aug 05");
    setPassengers(searchParams.get("passengers") ?? "1 Adult, Economy");
    setNonstopOnly(searchParams.get("nonstop") === "true");
    setTripType(searchParams.get("type") ?? "round-trip");
  }, [searchParams]); // Only re-run when searchParams object changes

  const handleSearch = () => {
    console.log("Performing search with:", {
      searchTerm,
      fromAirport,
      toAirport,
      departDate,
      returnDate,
      passengers,
      nonstopOnly,
      tripType,
    });
    router.push(
      `/car-rental/results?fromWhere=${encodeURIComponent(
        fromAirport
      )}&toWhere=${encodeURIComponent(
        toAirport
      )}&departDate=${encodeURIComponent(
        departDate
      )}&returnDate=${encodeURIComponent(
        returnDate
      )}&passengers=${encodeURIComponent(
        passengers
      )}&nonstop=${nonstopOnly}&type=${tripType}&searchTerm=${encodeURIComponent(
        searchTerm
      )}`
    );
  };

  return (
    <div className="flex-col mb-20 md:mb-10">
      <div className="relative h-[250px] bg-blue-500 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-white my-8"
        >
          <h1 className="text-2xl md:text-3xl font-bold mb-4">
            Premium Car Rentals
          </h1>
          <p className="text-xl md:text-2xl mb-4">
            Choose from our fleet of luxury and economy vehicles
          </p>
        </motion.div>
        <div className="text-black rounded-md -mb-8 border bg-slate-50 p-2 w-5/6 max-w-max md:mt-auto mt-5">
          {/* Input rows */}

          <div className="grid grid-cols-1 md:grid-cols-5 gap-2 items-end">
            {/* Airports */}
            <div className="col-span-2 grid grid-cols-2 gap-4">
              <div>
                <Label
                  htmlFor="from-airport"
                  className="text-sm font-semibold text-gray-500"
                >
                  From
                </Label>
                <Input
                  id="from-airport"
                  placeholder="From where ?"
                  className="text-lg font-semibold"
                  value={fromAirport}
                  onChange={(e) => setFromAirport(e.target.value)}
                />
              </div>
              <div className="relative">
                <Label
                  htmlFor="to-airport"
                  className="text-sm font-semibold text-gray-500"
                >
                  To
                </Label>
                <Input
                  id="to-airport"
                  placeholder="Where are you going ?"
                  className="text-lg font-semibold"
                  value={toAirport}
                  onChange={(e) => setToAirport(e.target.value)}
                />
              </div>
            </div>

            <div className="col-span-2 grid grid-cols-2 gap-2 relative">
              <DatePicker
                id="depart-date"
                label="Departure"
                placeholder="Jul 30, 2025"
                value={departDate}
                onChange={setDepartDate}
                inputClassName="text-lg font-semibold"
              />

              <div>
                <DatePicker
                  id="return-date"
                  label="Return"
                  placeholder="Aug 05, 2025"
                  value={returnDate}
                  onChange={setReturnDate}
                  inputClassName="text-lg font-semibold"
                />
              </div>
            </div>

            <div className="flex-1 relative">
              <Label
                htmlFor="pax"
                className="text-sm font-semibold text-gray-500"
              >
                Passengers
              </Label>
              <ComboBox
                initialPassengers={passengers}
                onPassengersChange={setPassengers}
              />
            </div>

            <div className="col-span-2 grid grid-cols-2 gap-4">
              <Input
                id="search-term"
                placeholder="search the car you need ?"
                className="text-lg font-semibold"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button
                type="submit"
                className="bg-blue-600 text-base font-semibold hover:bg-blue-500/90 items-center"
                onClick={handleSearch}
              >
                <Search className="h-5 w-5 mr-1" /> Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
