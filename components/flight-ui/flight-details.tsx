import React from "react";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "../ui/carousel";
import { Card, CardContent } from "../ui/card";

interface FlightDetailsProps {
	id: string;
	airlineLogo: string;
	airlineName: string;
	departureTime: string;
	departureAirport: string;
	arrivalTime: string;
	arrivalAirport: string;
	duration: string;
	stops: string;
	price: string;
	type: string;
	features: string[];
}

function FlightDetails({ f }: FlightDetailsProps) {
	return (
		<div>
			<div className="flex flex-col md:flex-row items-center">
				<section className="md:w-6/12 w-full">
					<div className="flex items-center space-x-2">
						<p className="space-x-2 py-2">
							<span className="p-2 bg-blue-600 rounded-md">Depart</span>
							<span>Wed,Jul 30</span>
						</p>
						<p>Duration {f.duration}</p>
					</div>

					<div className="flex items-center gap-7 py-2">
						{" "}
						<div className="flex-col space-y-3">
							<p className="text-gray-700 font-semibold text-base">
								{f.departureTime}
							</p>
							<p>Depart</p>
							<p className="text-gray-700 font-semibold text-base">
								{f.arrivalTime}
							</p>
						</div>
						<div className="border-r-2 border" />
						<div className="flex-col space-y-3">
							<p className="text-gray-700 font-semibold text-base">
								<span>{f.departureAirport}</span>
								<span>{f.airlineName}</span>
							</p>
							<p className="text-gray-700 text-base">Depart</p>
							<p className="text-gray-700 font-semibold text-base">
								<span>{f.departureAirport}</span>
								<span>Maimi itl</span>
							</p>
						</div>
					</div>
				</section>
				<section className="md:w-6/12 w-full">
					<div className="flex items-center space-x-2">
						<p className="space-x-2 py-2">
							<span className="p-2 bg-blue-600 rounded-md">Depart</span>
							<span>Wed,Jul 30</span>
						</p>
						<p>Duration {f.duration}</p>
					</div>

					<div className="flex items-center gap-7 py-2">
						{" "}
						<div className="flex-col space-y-3">
							<p className="text-gray-700 font-semibold text-base">
								{f.departureTime}
							</p>
							<p>Depart</p>
							<p className="text-gray-700 font-semibold text-base">
								{f.arrivalTime}
							</p>
						</div>
						<div className="border-r-2 border" />
						<div className="flex-col space-y-3">
							<p className="text-gray-700 font-semibold text-base">
								<span>{f.departureAirport}</span>
								<span>{f.airlineName}</span>
							</p>
							<p className="text-gray-700 text-base">Depart</p>
							<p className="text-gray-700 font-semibold text-base">
								<span>{f.departureAirport}</span>
								<span>Maimi itl</span>
							</p>
						</div>
					</div>
				</section>
				
			</div>
			<div>
				<Carousel className="relative">
					<CarouselContent>
						{Array.from({ length: 5 }).map((_, index) => (
							<CarouselItem
								key={index}
								className="pl-1 md:basis-1/2 lg:basis-1/3">
								<div className="p-1">
									<Card>
										<CardContent className="flex aspect-square items-center justify-center p-6">
											<span className="text-4xl font-semibold">
												{index + 1}
											</span>
										</CardContent>
									</Card>
								</div>
							</CarouselItem>
						))}
					</CarouselContent>
					<CarouselPrevious className="absolute left-5 w-9 h-9" />
					<CarouselNext className="absolute right-5 w-9 h-9" />
				</Carousel>
			</div>
		</div>
	);
}

export default FlightDetails;
