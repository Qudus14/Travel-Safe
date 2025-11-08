"use client"

import React, { useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "../ui/card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
	type CarouselApi,
} from "@/components/ui/carousel";
import Image from "next/image";
import { Progress } from "../ui/progress";

export function GuestReview() {
	const plugin = React.useRef(
		Autoplay({ delay: 2000, stopOnInteraction: true })
	);
	const [api, setApi] = useState<CarouselApi>();

	return (
		<div className="flex-col h-full bg-slate-100 md:py-7 py-3 md:p-4 p-2 md:px-14 px-5">
			<div className=" flex items-center space-x-2 py-2">
				<p className="text-base text-white font-semibold bg-blue-700 p-2 rounded-md">
					7.7
				</p>
				<p className="text-base text-gray-800 font-semibold">Good</p>
				<p className="text-sm font-semibold text-gray-800">reviews</p>
				<p className="text-base text-blue-500 cursor-pointer font-semibold">
					Read all reviews
				</p>
			</div>

			<div className="flex-col py-2">
				<p className="text-base text-gray-800 font-semibold ">Categories:</p>
				<div className="grid md:grid-cols-2 lg:grid-cols-3 sm:grid-cols-1 md:gap-2 lg:gap-5 sm:gap-0 py-2">
					<div className="flex-col py-2md:py-1">
						<p className="flex justify-between">
							<span className="text-sm text-gray-800 font-semibold">staff</span>
							<span className="text-sm text-gray-800 font-semibold">7.5</span>
						</p>
						<Progress value={70} />
					</div>
					<div className="flex-col py-2 md:py-1">
						<p className="flex justify-between">
							<span className="text-sm text-gray-800 font-semibold">staff</span>
							<span className="text-sm text-gray-800 font-semibold">7.5</span>
						</p>
						<Progress value={70} />
					</div>
					<div className="flex-col py-2 md:py-1">
						<p className="flex justify-between">
							<span className="text-sm text-gray-800 font-semibold">staff</span>
							<span className="text-sm text-gray-800 font-semibold">7.5</span>
						</p>
						<Progress value={70} />
					</div>
					<div className="flex-col py-2 md:py-1">
						<p className="flex justify-between">
							<span className="text-sm text-gray-800 font-semibold">staff</span>
							<span className="text-sm text-gray-800 font-semibold">7.5</span>
						</p>
						<Progress value={70} />
					</div>
					<div className="flex-col py-2 md:py-1">
						<p className="flex justify-between">
							<span className="text-sm text-gray-800 font-semibold">staff</span>
							<span className="text-sm text-gray-800 font-semibold">7.5</span>
						</p>
						<Progress value={70} />
					</div>
					<div className="flex-col py-2 md:py-1">
						<p className="flex justify-between">
							<span className="text-sm text-gray-800 font-semibold">staff</span>
							<span className="text-sm text-gray-800 font-semibold">7.5</span>
						</p>
						<Progress value={70} />
					</div>
				</div>
			</div>

			<div className="flex-col py-2">
				<p className="text-base text-gray-800 font-semibold">
					Select topics to read reviews:
				</p>
				<div className="grid grid-cols-2 md:grid-cols-5 md:w-2/5 w-1/2 md:space-x-2 space-y-1 space-x-0 py-1 lg:gap-0 gap-2 ">
					<p className="text-sm text-gray-800 font-semibold border cursor-pointer rounded-full border-gray-500 p-2">
						+ Breakfast
					</p>
					<p className="text-sm text-gray-800 font-semibold border cursor-pointer rounded-full border-gray-500 p-2">
						+ Breakfast
					</p>
					<p className="text-sm text-gray-800 font-semibold border rounded-full cursor-pointer border-gray-500 p-2">
						+ Breakfast
					</p>
					<p className="text-sm text-gray-800 font-semibold border rounded-full cursor-pointer border-gray-500 p-2">
						+ Breakfast
					</p>
					<p className="text-sm text-gray-800 font-semibold border rounded-full cursor-pointer border-gray-500 p-2">
						+ Breakfast
					</p>
					<p className="text-sm text-gray-800 font-semibold border rounded-full cursor-pointer border-gray-500 p-2">
						+ Breakfast
					</p>
				</div>
			</div>

			<div className="flex-col py-2">
				<p className="text-base text-gray-800 font-semibold">
					Guess who stayed here loved
				</p>
				<Carousel
					plugins={[plugin.current]}
					setApi={setApi}
					onMouseEnter={plugin.current.stop}
					onMouseLeave={plugin.current.reset}
					className="w-full relative py-1">
					<CarouselContent>
						{Array.from({ length: 5 }).map((_, index) => (
							<CarouselItem
								key={index}
								className="md:basis-1/2 lg:basis-1/3">
								<div className="p-1">
									<Card>
										<CardContent className="flex-col aspect-square items-center justify-center p-6">
											<div className="flex-col p-2">
												{" "}
												<div className="flex items-center space-x-4">
													<Image
														src="placeholder.svg"
														alt="placeholder.svg"
														className="rounded-full"
														width={15}
														height={15}
													/>
													<div className="flex-col">
														<p className="text-sm text-gray-800 font-semibold">
															Yemisi
														</p>
														<p className="flex items-center space-x-2">
															<span>logo</span>
															<span className="text-xs text-gray-800">
																Turkey
															</span>
														</p>
													</div>
												</div>
												<p className="text-sm text-gray-800 font-semibold">
													Lorem ipsum dolor sit amet consectetur adipisicing
													elit. Officia unde labore quam nam ratione corporis
													dolore accusamus itaque. Harum dignissimos blanditiis
													facere quaerat autem culpa accusantium minus
													laudantium repellat! Quaerat!
												</p>
												<p className="text-blue-500 cursor-pointer">
													Read more
												</p>
											</div>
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

			<div className="justify-self-start p-2">
				<p className="border border-blue-500 rounded-md cursor-pointer p-2 hover:bg-blue-500/95 text-blue-500 text-sm font-semibold hover:text-white">
					Read all reviews
				</p>
			</div>
		</div>
	);
}
