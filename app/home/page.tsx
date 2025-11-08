"use client"

import React, { useEffect, useState } from "react";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { NavPublic } from "@/components/nav-ui/nav-public";
import Loading from "../loading";

function HomePage() {
const [isClient, setIsClient] = useState(false)

useEffect(()=>{
	setIsClient(true)
},[])

	 if (!isClient) {
	return(<Loading/> )
  }

	return (
		<div className="px-5 md:px-10">
			<div className="relative border border-red-950 h-[500px] flex flex-col items-center">
				<Carousel className="w-full">
					<CarouselContent>
						<CarouselItem>Enjoy your dream vacation</CarouselItem>
						<CarouselItem>
							plan and book our perfect with expert advice
						</CarouselItem>
						<CarouselItem>travel tips</CarouselItem>
						<CarouselItem>
							destinaton information and inspiration from us
						</CarouselItem>
					</CarouselContent>
				</Carousel>
				<div className="rounded-md mt-auto md:-mb-24 -mb-14 border bg-slate-50 p-2 w-5/6 max-w-max">
					<NavPublic />
				</div>
			</div>

			<div className="md:mt-28 mt-16">
				<Link href="/product"><p className="text-xl font-sans font-bold text-gray-800">
					Enjoy your dream vacation
				</p></Link>
				<p className="py-2 text-black font-medium">
					Plan and book our perfect with expert advice, travel tips, destinaton
					information and inspiration from us
				</p>
				<div className="grid md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-4 gap-2 space-x-3 mb-5 p-2">
					<div className="flex-col">
									<Card className="w-full h-80 mb-2">
										<CardContent>
											<p>Card Content</p>
										</CardContent>
									</Card>
									<div className="ml-3">
										<p className="text-sm font-semibold">New Zealand</p>
										<p className="text-xs">150 Properties</p>
									</div>
								</div><div className="flex-col">
									<Card className="w-full h-80 mb-2">
										<CardContent>
											<p>Card Content</p>
										</CardContent>
									</Card>
									<div className="ml-3">
										<p className="text-sm font-semibold">New Zealand</p>
										<p className="text-xs">150 Properties</p>
									</div>
								</div><div className="flex-col">
									<Card className="w-full h-80 mb-2">
										<CardContent>
											<p>Card Content</p>
										</CardContent>
									</Card>
									<div className="ml-3">
										<p className="text-sm font-semibold">New Zealand</p>
										<p className="text-xs">150 Properties</p>
									</div>
								</div><div className="flex-col">
									<Card className="w-full h-80 mb-2">
										<CardContent>
											<p>Card Content</p>
										</CardContent>
									</Card>
									<div className="ml-3">
										<p className="text-sm font-semibold">New Zealand</p>
										<p className="text-xs">150 Properties</p>
									</div>
								</div>
				</div>
			</div>

			<div className="py-2">
				<p className="text-xl font-sans font-bold text-gray-800 mb-2">
					Get Inspiration for your next trip
				</p>
				<div className="grid md:grid-cols-3 sm:grid-cols-1 gap-3 space-x-3 mb-5 p-2">
					<div className="">
				<Card className="w-full h-60">
					<CardContent>
						<p>Card Content</p>
					</CardContent>
				</Card>
			</div>
			<div className="">
				<Card className="w-full h-60">
					<CardContent>
						<p>Card Content</p>
					</CardContent>
				</Card>
			</div>
			<div className="">
				<Card className="w-full h-60">
					<CardContent>
						<p>Card Content</p>
					</CardContent>
				</Card>
			</div>
				</div>
			</div>

			<div className="py-2">
				<p className="text-xl font-sans font-bold text-gray-800 mb-2">
					Popular Hotel
				</p>
				<div className="grid md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-4 gap-2 space-x-3 mb-5 p-2">
					<div className="flex-col">
									<Card className="w-full h-80 mb-2">
										<CardContent>
											<p>Card Content</p>
										</CardContent>
									</Card>
									<div className="ml-3">
										<p className="text-sm font-semibold">New Zealand</p>
										<p className="text-xs">150 Properties</p>
									</div>
								</div>
					<div className="flex-col">
									<Card className="w-full h-80 mb-2">
										<CardContent>
											<p>Card Content</p>
										</CardContent>
									</Card>
									<div className="ml-3">
										<p className="text-sm font-semibold">New Zealand</p>
										<p className="text-xs">150 Properties</p>
									</div>
								</div>
					<div className="flex-col">
									<Card className="w-full h-80 mb-2">
										<CardContent>
											<p>Card Content</p>
										</CardContent>
									</Card>
									<div className="ml-3">
										<p className="text-sm font-semibold">New Zealand</p>
										<p className="text-xs">150 Properties</p>
									</div>
								</div>
					<div className="flex-col">
									<Card className="w-full h-80 mb-2">
										<CardContent>
											<p>Card Content</p>
										</CardContent>
									</Card>
									<div className="ml-3">
										<p className="text-sm font-semibold">New Zealand</p>
										<p className="text-xs">150 Properties</p>
									</div>
								</div>

				</div>
			</div>

			<div className="flex-col">
				<Card className="w-full h-48 mb-2">
					<CardContent>
						<p>Card Content</p>
					</CardContent>
				</Card>
				<div className="justify-items-center py-3 md:py-6">
					<p className="text-lg font-semibold">Explore the world with My Dream place</p>
					<p className="text-sm text-blue-500">Discover new places and experiences</p>
				</div>
			</div>
		</div>
	);
}

export default HomePage;
