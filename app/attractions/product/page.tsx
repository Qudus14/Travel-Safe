import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Progress } from "@/components/ui/progress";
import { ArrowDown, BookMarked, Clock, Info, Star } from "lucide-react";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import Image from "next/image";
import React from "react";
import { Button } from "@/components/ui/button";
import {
	Drawer,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/components/ui/drawer";
import { Separator } from "@/components/ui/separator";

interface Attraction {
	id: string;
	slug: string;
	name: string;
	description: string;
	image: string;
	rating: number;
	reviews: number;
	price: string;
	location: string;
	category: string;
	region: string;
	fullDescription: string;
	highlights: string[];
	duration: string;
	difficulty: string;
	bestTimeToVisit: string;
	included: string[];
}

interface AttractionPageProps {
	params: {
		slug: string;
	};
}

function AttractionsProductPage({ params }: AttractionPageProps) {
	const invoices = [
		{
			invoice: "How to find the cheapest flights?",
			paymentStatus: "Look for flexible dates and consider budget airlines.",
			totalAmount: "Book in advance.",
			paymentMethod: "Set price alerts.",
		},
		{
			invoice: "What is the best time to book?",
			paymentStatus:
				"2-3 months before domestic travel, 3-6 months for international.",
			totalAmount: "Avoid peak seasons.",
			paymentMethod: "Mid-week flights are often cheaper.",
		},
		{
			invoice: "Can I change my flight after booking?",
			paymentStatus: "Depends on the airline's policy and fare rules.",
			totalAmount: "Fees may apply.",
			paymentMethod: "Contact customer service for assistance.",
		},
	];

	return (
		<div className="px-5 md:px-14 p-2 md:mt-4 mt-2">
			<div className="flex-col items-center mb-2">
				<Breadcrumb>
					<BreadcrumbList>
						<BreadcrumbItem>
							<BreadcrumbLink href="/" className="text-base font-bold">
								Home
							</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbLink
								href="/attractions"
								className="text-base font-bold">
								Attractions
							</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbLink
								href={`/attraction/${params.slug}`}
								className="text-base font-bold text-blue-600 hover:text-blue-800">
								{params.slug}
							</BreadcrumbLink>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>
				<h4 className="py-2 text-gray-800 font-semibold text-lg">
					Admission to the london Eye
				</h4>
				<h4 className="text-gray-800 font-medium text-base">
					Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex fugit
					dolorum unde?
				</h4>
			</div>

			<div className="flex md:flex-row flex-col gap-4 w-full">
				<Card className="md:w-3/4 w-full ">
					<Image
						src="/placegolder.jpg"
						alt="London"
						width={100}
						height={100}
						className="relative w-full h-[400px]"
					/>

					<Carousel className="absolute md:top-28 top-36 left-10">
						<CarouselContent>
							<CarouselItem>
								<div className="border rounded-md bg-slate-50 p-3 w-96">
									<div className="flex gap-4">
										<Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
										<h3 className="text-gray-800 text-lg font-semibold">4.5</h3>
										<div className="flex-1">
											<h4 className="text-sm font-semibold">Alex Stanton</h4>
											<p className="text-xs text-gray-600 mb-2">
												CEO at Bukalapak
											</p>
										</div>
									</div>
									<div className="flex-col">
										<div className="flex gap-4 items-center">
											<Avatar>
												<AvatarImage src="/placeholder.svg?height=40&width=40" />
												<AvatarFallback>AS</AvatarFallback>
											</Avatar>
											<h4 className="text-gray-700 font-semibold text-sm">
												Anthony
											</h4>
										</div>
										<p className="text-gray-600 font-semibold text-sm">
											Lorem ipsum dolor sit amet consectetur adipisicing elit.
											Quo ea explicabo cum rem quibusdam unde itaque. Dolore
											libero hic nesciunt eaque sapiente architecto facere.
											Natus doloribus exercitationem adipisci eveniet ipsam!
										</p>
									</div>
								</div>
							</CarouselItem>
						</CarouselContent>
						<CarouselPrevious className="absolute left-5 w-9 h-9" />
						<CarouselNext className="absolute right-5 w-9 h-9" />
					</Carousel>
				</Card>
				<Card className="md:w-3/12 w-full p-2">
					<div className="grid grid-cols-2 gap-3 ">
						<Image
							src="/placegolder.jpg"
							alt="London"
							width={100}
							height={110}
							className="w-full h-full border rounded-md"
						/>
						<div className="grid grid-flow-row gap-2">
							<Image
								src="/placegolder.jpg"
								alt="London"
								width={100}
								height={55}
								className="w-full h-full border rounded-md"
							/>
							<Image
								src="/placegolder.jpg"
								alt="London"
								width={100}
								height={55}
								className="w-full h-full border rounded-md"
							/>
						</div>
						<Image
							src="/placegolder.jpg"
							alt="London"
							width={100}
							height={110}
							className="w-full h-full border rounded-md"
						/>
						<Image
							src="/placegolder.jpg"
							alt="London"
							width={100}
							height={110}
							className="w-full border h-full rounded-md"
						/>
					</div>
				</Card>
			</div>

			<div className="flex md:flex-row flex-col gap-4 w-full py-3">
				<section className="md:w-3/4 w-full p-4">
					<div className="py-2 mb-1">
						<h4 className="flex items-center space-x-4">
							<BookMarked className="h-5 w-5 text-green-600" />
							<span className="text-base font-semibold text-green-600">
								Free cancelation available
							</span>
						</h4>
						<h4 className="flex items-center space-x-5">
							<Clock className="w-5 h-5 text-gray-700" />
							<span className="text-base font-semibold text-gray-700">
								Duration: 30 minutes
							</span>
						</h4>
					</div>

					<div className="py-3">
						<p className="text-gray-500 font-medium text-base">
							Lorem ipsum dolor sit amet consectetur adipisicing elit. In eos
							blanditiis laborum voluptates excepturi voluptas laboriosam
							reiciendis aspernatur ad quasi optio ullam ipsam nesciunt,
							doloribus voluptate dolore! Incidunt, voluptatum amet.
						</p>

						<p className="text-gray-500 font-medium text-base">
							Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa
							culpa neque, sint, nostrum porro, voluptas blanditiis incidunt
							nisi possimus eos nihil sequi necessitatibus quisquam? Cum
							repellendus officia quis harum laborum? Lorem ipsum dolor sit amet
							consectetur adipisicing elit. Earum provident vel ab, voluptate,
							magni dolores iste, placeat veritatis reiciendis fugiat mollitia.
							Quis enim nihil fuga, inventore officia totam explicabo libero!
						</p>
					</div>

					<div className="py-2">
						<h4 className="text-lg font-semibold text-gray-700 py-1">
							Why Visit
						</h4>
						<p className="flex items-center space-x-5 text-base font-medium text-gray-500">
							<BookMarked className="h-5 w-5 text-gray-500" />
							<span>
								Lorem ipsum dolor sit amet consectetur adipisicing elit.
							</span>
						</p>
						<p className="flex items-center space-x-5 text-base font-medium text-gray-500">
							<BookMarked className="h-5 w-5 text-gray-500" />
							<span>
								Iusto nihil dolore inventore dolor similique aliquam labore
								porro incidunt!
							</span>
						</p>
						<p className="flex items-center space-x-5 text-base font-medium text-gray-500">
							<BookMarked className="h-5 w-5 text-gray-500" />
							<span>
								Assumenda magnam facilis ex molestias in pariatur quos aliquam
								dignissimos tempora repellat.
							</span>
						</p>
					</div>

					<div className="py-2">
						<h4 className="text-lg font-semibold text-gray-700 py-1">
							What`s Included
						</h4>
						<p className="flex items-center space-x-5 text-base font-medium text-gray-500">
							<BookMarked className="h-5 w-5 text-gray-500" />
							<span>
								Lorem ipsum dolor sit amet consectetur adipisicing elit.
							</span>
						</p>
						<p className="flex items-center space-x-5 text-base font-medium text-gray-500">
							<BookMarked className="h-5 w-5 text-gray-500" />
							<span>
								Iusto nihil dolore inventore dolor similique aliquam labore
								porro incidunt!
							</span>
						</p>
					</div>

					<div className="py-2">
						<h4 className="text-lg font-semibold text-gray-700 py-1">
							Additional Information
						</h4>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint
							accusamus nisi repellat. Cumque beatae, ex modi odit distinctio
							commodi, illum magni soluta ut nihil asperiores, id perspiciatis
							delectus excepturi accusantium. Lorem ipsum dolor sit, amet
							consectetur adipisicing elit. Dolore provident perferendis ab
							dolor quis consequuntur ratione, repellat, hic, excepturi maxime
							aliquam voluptas a voluptate blanditiis harum ex possimus.
							Aliquid, dolor.
						</p>
					</div>

					<div className="py-2">
						<h4 className="text-lg font-semibold text-gray-700 py-1">
							Location
						</h4>
						<div>{/* Map */}</div>
					</div>

					<div className="py-2">
						<h4 className="text-lg font-semibold text-gray-700 py-1">
							User ratings
						</h4>
						<p className="space-x-3 flex items-center">
							<Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
							<span>4.5</span>
							<span>Excellent (4330 reviews)</span>
						</p>
						<div className="grid md:grid-cols-2 sm:grid-cols-1 md:gap-2 lg:gap-5 sm:gap-0 py-2">
							<div className="flex-col py-2 md:py-1">
								<p className="flex justify-between">
									<span className="text-sm text-gray-800 font-semibold">
										staff
									</span>
									<span className="text-sm text-gray-800 font-semibold">
										7.5
									</span>
								</p>
								<Progress value={70} />
							</div>
							<div className="flex-col py-2 md:py-1">
								<p className="flex justify-between">
									<span className="text-sm text-gray-800 font-semibold">
										staff
									</span>
									<span className="text-sm text-gray-800 font-semibold">
										7.5
									</span>
								</p>
								<Progress value={70} />
							</div>
							<div className="flex-col py-2 md:py-1">
								<p className="flex justify-between">
									<span className="text-sm text-gray-800 font-semibold">
										staff
									</span>
									<span className="text-sm text-gray-800 font-semibold">
										7.5
									</span>
								</p>
								<Progress value={70} />
							</div>
							<div className="flex-col py-2 md:py-1">
								<p className="flex justify-between">
									<span className="text-sm text-gray-800 font-semibold">
										staff
									</span>
									<span className="text-sm text-gray-800 font-semibold">
										7.5
									</span>
								</p>
								<Progress value={70} />
							</div>
						</div>
					</div>

					<div className="py-2">
						<h4 className="text-lg font-semibold text-gray-700 py-1">
							What guest loved most
						</h4>
						<Carousel className="p-2">
							<CarouselContent>
								{Array.from({ length: 5 }).map((_, index) => (
									<CarouselItem
										key={index}
										className="md:basis-1/3 lg:basis-1/4">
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

					<div className="py-2">
						<h4 className="text-lg font-semibold text-gray-700 py-1">
							Traveler photos
						</h4>
						<Carousel className="p-2">
							<CarouselContent>
								{Array.from({ length: 5 }).map((_, index) => (
									<CarouselItem key={index} className="md:basis-1/2">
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

					<div className="py-2">
						<h4 className="text-lg font-semibold text-gray-700 py-1">
							Frequently asked questions
						</h4>
						<Table className="w-full rounded-md border">
							<TableBody>
								{invoices.map((invoice) => (
									<TableRow key={invoice.invoice}>
										<TableCell className="font-semibold p-0">
											<Collapsible className="p-2">
												<CollapsibleTrigger className="flex justify-between items-center w-full text-gray-700 font-semibold text-base py-2 px-4 hover:bg-gray-50 transition-colors">
													<span className="flex-grow text-left">
														{invoice.invoice}
													</span>
													<ArrowDown className="h-4 w-4 shrink-0 transition-transform duration-200 data-[state=open]:rotate-180" />
												</CollapsibleTrigger>
												<CollapsibleContent className="py-2 px-4 text-sm text-gray-600">
													<p>{invoice.paymentStatus}</p>
													<p>{invoice.totalAmount}</p>
													<p>{invoice.paymentMethod}</p>
												</CollapsibleContent>
											</Collapsible>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</section>

				<section className="md:w-3/12 w-full p-2">
					<div className="py-2">
						<h4 className="text-lg font-semibold text-gray-700 py-1">
							Tickets and prices
						</h4>
						<h4 className="text-lg font-semibold text-gray-700 py-1">
							Search ticket availability by date
						</h4>
						<p className="text-lg font-semibold text-blue-700 py-1">
							show more dates
						</p>
					</div>
					<Carousel className="">
						<CarouselContent>
							{Array.from({ length: 5 }).map((_, index) => (
								<CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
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

					<Card className="hidden md:block p-3 mt-5">
						<h4 className="text-lg font-semibold text-gray-700 py-1">
							Standard Experience
						</h4>
						<p className="flex items-center space-x-5 text-sm text-gray-400 font-semibold">
							<Info />
							<span>Non-refundable</span>
						</p>
						<h5 className="text-gray-700 font-semibold text-sm py-1">
							How many tickets?
						</h5>
						{/* People */}

						<div className="flex-col py-2">
							<h4 className="text-lg font-semibold text-gray-700 ">Total $0</h4>
							<p className="text-sm font-medium text-gray-400">
								includes taxes and fees
							</p>
						</div>
						<div className="justify-self-end">
							<Button className=" py-5 font-semibold text-white hover:text-white bg-blue-600 hover:bg-blue-700">
								Next
							</Button>
						</div>
					</Card>

					<div className="block lg:hidden p-3 mt-5">
						<Drawer>
							<DrawerTrigger className="p-4 mb-4 border rounded w-2/4 text-white bg-blue-500 font-semibold text-xl">
								Submit Booking
							</DrawerTrigger>
							<DrawerContent>
								<DrawerHeader>
									<DrawerTitle>
										<h3 className="text-xl text-gray-800 font-semibold pb-2 p-4">
											Booking Summary
										</h3>
										<Separator className="my-2" />
									</DrawerTitle>
									<DrawerDescription>
										<Card className="p-3 mt-5">
											<h4 className="text-lg font-semibold text-gray-700 py-1">
												Standard Experience
											</h4>
											<p className="flex items-center space-x-5 text-sm text-gray-400 font-semibold">
												<Info />
												<span>Non-refundable</span>
											</p>
											<h5 className="text-gray-700 font-semibold text-sm py-1">
												How many tickets?
											</h5>
											{/* People */}

											<div className="flex-col py-2">
												<h4 className="text-lg font-semibold text-gray-700 ">
													Total $0
												</h4>
												<p className="text-sm font-medium text-gray-400">
													includes taxes and fees
												</p>
											</div>
										</Card>
									</DrawerDescription>
								</DrawerHeader>
								<DrawerFooter>
									<div className="justify-self-end">
										<Button className=" py-5 font-semibold text-white hover:text-white bg-blue-600 hover:bg-blue-700">
											Next
										</Button>
									</div>
								</DrawerFooter>
							</DrawerContent>
						</Drawer>
					</div>
				</section>
			</div>
		</div>
	);
}

export default AttractionsProductPage;
