"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Command, CommandGroup, CommandItem, CommandList } from "@/components/ui/command"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { User } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@radix-ui/react-popover"

interface ComboBoxProps {
  initialPassengers?: string
  onPassengersChange: (passengersString: string) => void
}

export function ComboBox({ initialPassengers = "1 Adult, Economy", onPassengersChange }: ComboBoxProps) {
  const [open, setOpen] = React.useState(false)
  const [adults, setAdults] = React.useState(1)
  const [children, setChildren] = React.useState(0)
  const [rooms, setRooms] = React.useState(1)
  const [pets, setPets] = React.useState(false)

  // Parse initialPassengers string to set initial state for all values
  React.useEffect(() => {
    const parts = initialPassengers.split(", ")

    let parsedAdults = 1
    let parsedChildren = 0
    let parsedRooms = 1
    let parsedPets = false

    parts.forEach((part) => {
      const adultMatch = part.match(/(\d+)\sAdult/)
      const childMatch = part.match(/(\d+)\sChild/)
      const roomMatch = part.match(/(\d+)\sRoom/)

      if (adultMatch) {
        parsedAdults = Number.parseInt(adultMatch[1], 10)
      } else if (childMatch) {
        parsedChildren = Number.parseInt(childMatch[1], 10)
      } else if (roomMatch) {
        parsedRooms = Number.parseInt(roomMatch[1], 10)
      } else if (part.includes("Pets")) {
        parsedPets = true
      }
    })

    setAdults(parsedAdults)
    setChildren(parsedChildren)
    setRooms(parsedRooms)
    setPets(parsedPets)
  }, [initialPassengers])

  // Update the passengers string whenever counts or pet status changes
  React.useEffect(() => {
    let passengerText = `${adults} Adult${adults !== 1 ? "s" : ""}`
    if (children > 0) {
      passengerText += `, ${children} Child${children !== 1 ? "ren" : ""}`
    }
    if (rooms > 0) {
      passengerText += `, ${rooms} Room${rooms !== 1 ? "s" : ""}`
    }
    if (pets) {
      passengerText += ", Pets"
    }
    onPassengersChange(passengerText)
  }, [adults, children, rooms, pets, onPassengersChange])

  const handleIncrement = (type: "adults" | "children" | "rooms") => {
    if (type === "adults") setAdults((prev) => prev + 1)
    else if (type === "children") setChildren((prev) => prev + 1)
    else if (type === "rooms") setRooms((prev) => prev + 1)
  }

  const handleDecrement = (type: "adults" | "children" | "rooms") => {
    if (type === "adults" && adults > 1) setAdults((prev) => prev - 1)
    else if (type === "children" && children > 0) setChildren((prev) => prev - 1)
    else if (type === "rooms" && rooms > 1) setRooms((prev) => prev - 1)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full space-x-1 text-left font-semibold text-gray-500 bg-transparent"
        >
          <User className="opacity-80" />
          {`${adults} Adult${adults !== 1 ? "s" : ""}${children > 0 ? `, ${children} Child${children !== 1 ? "ren" : ""}` : ""}${rooms > 0 ? `, ${rooms} Room${rooms !== 1 ? "s" : ""}` : ""}${pets ? ", Pets" : ""}`}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[350px] p-2">
        <Command className="bg-blue-500/95">
          <CommandList>
            <CommandGroup>
              <CommandItem className="flex-col py-4 bg-gray-100 space-y-4">
                <div className="flex justify-between px-5 items-center w-full">
                  <p className="text-sm font-semibold">Adults</p>
                  <div className="flex items-center space-x-2 border rounded-3xl border-blue-500">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hover:bg-blue-100/95 rounded-full p-1 px-3 text-base font-semibold"
                      onClick={() => handleDecrement("adults")}
                      disabled={adults <= 1}
                    >
                      -
                    </Button>
                    <p className="cursor-text">{adults}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hover:bg-blue-100/95 rounded-full p-1 px-3 text-base font-semibold"
                      onClick={() => handleIncrement("adults")}
                    >
                      +
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between px-5 items-center w-full">
                  <p className="text-sm font-semibold">Children</p>
                  <div className="flex items-center space-x-2 border rounded-3xl border-blue-500">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hover:bg-blue-100/95 rounded-full p-1 px-3 text-base font-semibold"
                      onClick={() => handleDecrement("children")}
                      disabled={children <= 0}
                    >
                      -
                    </Button>
                    <p className="cursor-text">{children}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hover:bg-blue-100/95 rounded-full p-1 px-3 text-base font-semibold"
                      onClick={() => handleIncrement("children")}
                    >
                      +
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between px-5 items-center w-full">
                  <p className="text-sm font-semibold">Rooms</p>
                  <div className="flex items-center space-x-2 border rounded-3xl border-blue-500">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hover:bg-blue-100/95 rounded-full p-1 px-3 text-base font-semibold"
                      onClick={() => handleDecrement("rooms")}
                      disabled={rooms <= 1}
                    >
                      -
                    </Button>
                    <p className="cursor-text">{rooms}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hover:bg-blue-100/95 rounded-full p-1 px-3 text-base font-semibold"
                      onClick={() => handleIncrement("rooms")}
                    >
                      +
                    </Button>
                  </div>
                </div>
                <Separator className="w-full" />
                <div className="flex justify-between px-5 items-center w-full">
                  <p>Travel with pets?</p>
                  <Switch checked={pets} onCheckedChange={setPets} />
                </div>
                <div className="text-xs px-4 py-1 w-full">
                  <p className="cursor-text">Assistance animals aren&apos;t considered pets.</p>
                  <p className="text-blue-500 hover:underline cursor-pointer">
                    Read more about traveling with assistance animals
                  </p>
                </div>
                <Button
                  type="button" // Changed to type="button" to prevent form submission
                  className="border border-blue-500 text-blue-500 hover:text-blue-500 bg-white hover:bg-blue-100/95 font-semibold w-[calc(100%-40px)] mx-5"
                  onClick={() => setOpen(false)}
                >
                  Done
                </Button>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
