"use client"

import React, { useEffect, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
	type CarouselApi,
} from "@/components/ui/carousel";
import { Bed, MarsStroke } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

function RoomDailog() {
	const plugin = React.useRef(
		Autoplay({ delay: 2000, stopOnInteraction: true })
	);
	const [api, setApi] = useState<CarouselApi>();
	const [current, setCurrent] = useState(0);

	useEffect(() => {
		if (!api) {
			return;
		}

		setCurrent(api.selectedScrollSnap());

		api.on("select", () => {
			setCurrent(api.selectedScrollSnap());
		});
	}, [api]);

	const scrollToSlide = (index: number) => {
		if (api) {
			api.scrollTo(index);
		}
	};
	return (
		<div className="p-1 flex flex-col md:flex-row gap-0 md:gap-4">
			<div className="flex-col md:w-3/4 w-full">
				<Carousel
					plugins={[plugin.current]}
					setApi={setApi}
					onMouseEnter={plugin.current.stop}
					onMouseLeave={plugin.current.reset}
					className="w-full relative">
					<CarouselContent>
						{Array.from({ length: 5 }).map((_, index) => (
							<CarouselItem key={index}>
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
				<div className="grid grid-cols-9 gap-2 py-2">
					{Array.from({ length: 10 }).map((_, index) => (
						<Card
							key={index}
							className={`cursor-pointer hover:scale-105 ${
								current === index
									? "ring-2 ring-blue-500 bg-blue-50"
									: "hover:bg-gray-50"
							}`}
							onClick={() => scrollToSlide(index)}>
							<CardContent className="flex aspect-square items-center justify-center p-2">
								<span className="text-lg font-semibold">{index + 1}</span>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
			<div className="md:w-3/6 w-full py-2 flex-col">
				<div className="flex-col">
					<p className="font-semibold text-lg text-blue-500">Executive Suite</p>
					<div className="grid grid-cols-4 gap-2">
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
						<div className="flex space-x-1 items-center">
							<Bed />
							<p className="text-sm">Executive </p>
						</div>
					</div>
				</div>
				<p className="py-2 font-semibold text-sm text-black">Room Type : </p>
				<p className="font-semibold text-sm text-black">Bed room : </p>
				<p className="font-semibold text-sm text-black">Living room : </p>

				<p className="py-1">Living room : </p>

				<p className="py-2">
					Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi
					obcaecati facilis in nemo totam doloribus suscipit eveniet, aliquid
					temporibus magni ipsam maiores blanditiis. Accusantium quo maxime
					nobis rerum voluptates voluptatum!
				</p>

				<div className="flex-col">
					<p className="font-semibold text-sm text-black">
						In your private kitchenete
					</p>
					<div className="grid grid-cols-2 gap-1 items-center py-2">
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite </p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
					</div>
				</div>

				<div className="flex-col">
					<p className="font-semibold text-sm text-black">
						In your private bathroom
					</p>
					<div className="grid grid-cols-2 gap-1 items-center py-2">
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite </p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
					</div>
				</div>

				<div className="flex-col">
					<p className="font-semibold text-sm text-black">facilities</p>
					<div className="grid grid-cols-2 gap-1 items-center py-2">
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite </p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
						<div className="flex space-x-1 items-center">
							<MarsStroke />
							<p className="text-sm">Executive Suite</p>
						</div>
					</div>
				</div>

				<p className="font-semibold text-sm text-black">Smoking:</p>
			</div>
		</div>
	);
}

export default RoomDailog;
