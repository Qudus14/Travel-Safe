"use client"

import React, { useEffect, useState } from 'react'
import { NavHome } from '@/components/nav-ui/nav-home'
import SearchFilter from '@/components/home-ui/search-filter';
import Footer from '@/components/ui/footer';
import { useRouter, useSearchParams } from 'next/navigation';
import HomeLoading from './loading';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface PageProps {
  params: {
    search: string
  }
}

const priceCategories = [
  { title: "Our top picks", id: "Our top picks" },
  { title: "Hotel & Apartment", id: "Hotel and Apartment" },
  { title: "Residence", id: "Residence" },
  { title: "Resort", id: "Resort" },
  { title: "Stand Space", id: "Stand Space" },
]

function Page({ params }: PageProps) {
  const searchParams = useSearchParams() 
  const router = useRouter() 
  const [isClient, setIsClient] = useState(false) 
   const initialDestination = searchParams.get("toWhere") ?? "Miami – All airports" // Corrected param name
   const initialFrom = searchParams.get("fromWhere") ?? "New York – All airports" // Corrected param name
   const initialPassengers = searchParams.get("passengers") ?? "1 Adult, Economy" // New line
   const [fromAirport, setFromAirport] = useState(initialFrom)
   const [toAirport, setToAirport] = useState(initialDestination)
   const [passengers, setPassengers] = useState(initialPassengers) // New line

   useEffect(() => {
    setIsClient(true)
     const dest = searchParams.get("toWhere") // Corrected param name
     if (dest && dest !== toAirport) setToAirport(dest)
     const from = searchParams.get("fromWhere") // Corrected param name
     if (from && from !== fromAirport) setFromAirport(from)
     const pax = searchParams.get("passengers") // New line
     if (pax && pax !== passengers) setPassengers(pax) // New line
   }, [searchParams, toAirport, fromAirport, passengers]) // Add passengers to dependencies

   if (!isClient) {
	return(<HomeLoading/> )
  }

  const handleClick = () => {
    router.push ("/home/product")
  }

 return (
    <>
    <NavHome />
      <div className="container mx-auto flex flex-col md:flex-row pt-24 md:pt-20 gap-x-6">
        <SearchFilter />
        <div className="w-full">
			<div className="mr-10 flex-col space-y-2 ml-8 md:ml-0">
				<div className='flex justify-between items-center p-2'>
          <p className="text-lg mb-0.5 text-gray-700 font-semibold">
					Search by property name
				</p>
				<p className="text-lg mb-0.5 text-gray-700 font-semibold">
					Search by property name
				</p>
        </div>
           <Tabs defaultValue="Our top picks" className="w-full">
                        <TabsList>
                          <div className='border text-gray-700 rounded-md p-3 w-full justify-evenly hover:border bg-slate-100 grid grid-cols-3 md:grid-cols-5 gap-y-3 gap-x-3 md:gap-x-0 gap-2 md:gap-y-0 mb-10 md:mb-4 px-2 py-2'>{priceCategories.map((price_category) => (
                            <TabsTrigger
                              key={price_category.id}
                              value={price_category.id}
                              className="font-semibold text-base md:text-lg hover:bg-white hover:border-gray-300 w-full rounded-md data-[state=active]:border data-[state=active]:bg-white data-[state=active]:border-b-0"
                            >
                              {price_category.title}
                            </TabsTrigger>
                          ))}
						  </div>
                        </TabsList>
                        {priceCategories.map((price_category) => (
                          <TabsContent key={price_category.id} value={price_category.id} className="mt-3">
                         <div className="flex-col px-3 md:px-0">
					<Card className="w-full h-full md:h-72 mb-5 p-4 flex-col md:flex-row flex space-x-0 md:space-x-5">
						<Image
							src="placeholder.svg"
							alt="placeholder.svg"
							width={350}
							height="200"
							className="border rounded-md w-full"
						/>
						<div className="flex-col py-2 md:py-0 w-full items-center">
							<div className="flex justify-between items-center">
								<p className="text-lg font-semibold text-black">
									LakeSide Motel warefront
								</p>
								<p className="bg-red-500 p-2 text-sm font-semibold text-white border border-red-500 rounded-md">
									Book now and get 15% off
								</p>
							</div>
							<p className="py-1">Reviews</p>

							<div className="flex-col items-center">
								<p className="text-gray-700 font-semibold">LakeSide Motel</p>
								<div className="flex gap-x-10 items-center py-1">
									<p className="md:w-3/4 w-4/5">
										LakeSide Motel akeSide Motel akeSide Motel akeSide Motel
										akeSide Motel akeSide Motel akeSide Motel akeSide Motel
										akeSide Motel akeSide Motel{" "}
									</p>
									<div className="md:w-1/3 w-1/4">
										<p className="p-2 w-20 text-sm font-semibold bg-green-500 border border-green-500 rounded-md text-white">
											10% OFF
										</p>
										<p className="text-sm font-semibold text-gray-500">
											1 room 2 days
										</p>
									</div>
								</div>
							</div>

							<div className="flex justify-between items-center">
								<p className="p-2 bg-blue-500 border cursor-pointer border-blue-500 text-base font-semibold text-white rounded-md" onClick={handleClick}>
									See availability
								</p>
								<div className="flex-col ite ms-center">
									<div className="flex space-x-2 items-center">
										<span className="text-sm font-semibold text-red-500">
											$130
										</span>
										<span className="text-base font-semibold text-gray-500">
											$170
										</span>
									</div>
									<p className="text-sm font-semibold text-gray-500">
										LakeSide Motel
									</p>
								</div>
							</div>
						</div>
					</Card>
				</div>
                          </TabsContent>
                        ))}
                      </Tabs>  
			</div>
			<div>

         


				<div className="p-2 justify-items-center">
					<Button className="w-40 text-sm font-semibold text-blue-500 hover:text-blue-500/95 hover:bg-blue-200 bg-blue-100">
						Load More results
					</Button>
				</div>
			</div>
		</div>
      </div>
      <Footer />
    </>
  );
 }

export default Page
