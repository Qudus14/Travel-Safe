"use client";

import { NavCarRental } from "@/components/nav-ui/nav-car";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
	Carousel,
	CarouselApi,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import Footer from "@/components/ui/footer";
import { zodResolver } from "@hookform/resolvers/zod";
import Autoplay from "embla-carousel-autoplay";
import { ChevronDown, Star } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Drawer,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/components/ui/drawer";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import Loading from "@/app/loading";

const formSchema = z.object({
	name: z.string().min(1, {
		message: "Name is required.",
	}),
	address: z.string().min(5, {
		message: "Address must be at least 5 characters.",
	}),
	town_city: z.string().min(2, {
		message: "Town or City must be at least 2 characters.",
	}),
	phoneNumber: z.string().min(10, {
		message: "Phone Number must be at least 10 characters.",
	}),
	pick_up_locations: z.enum(["male", "female", "other"], {
		message: "Please select a pick up location.",
	}),
	pick_up_time: z.enum(["male", "female", "other"], {
		message: "Please select a pick up time.",
	}),
	pick_up_date: z.enum(["male", "female", "other"], {
		message: "Please select a pick up date.",
	}),
	drop_locations: z.enum(["male", "female", "other"], {
		message: "Please select a drop off location.",
	}),
	drop_date: z.enum(["male", "female", "other"], {
		message: "Please select a drop off date.",
	}),
	drop_time: z.enum(["male", "female", "other"], {
		message: "Please select a drop off time.",
	}),
});

function ProductPage() {
	  const [isClient, setIsClient] = useState(false)
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: "",
			address: "",
			town_city: "",
			phoneNumber: "",
			pick_up_locations: undefined,
			pick_up_date: undefined,
			pick_up_time: undefined,
			drop_locations: undefined,
			drop_date: undefined,
			drop_time: undefined,
		},
	});

	function onSubmit(values: z.infer<typeof formSchema>) {
		// Do something with the form values
		console.log(values);
	}

	const plugin = React.useRef(
		Autoplay({ delay: 2000, stopOnInteraction: true })
	);
	const [api, setApi] = useState<CarouselApi>();
	const [current, setCurrent] = useState(0);

	useEffect(() => {
		setIsClient(true)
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

	if (!isClient) {
		return <Loading />
	  }

	return (
		<div>
			<NavCarRental />
			<div className="px-5 md:px-14 pt-[70px] md:pt-[30px]">
				<div className="flex flex-col md:flex-row gap-0 md:gap-4">
					<div className="w-full md:w-2/6 p-4 mb-4 border rounded bg-zinc-50 flex-col justify-between">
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
											<Card className="h-[450px] md:h-[570px] lg:h-[550px]">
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
						<div className="flex gap-4 py-2">
							{Array.from({ length: 5 }).map((_, index) => (
								<Card
									key={index}
									className={`cursor-pointer hover:scale-105 ${
										current === index
											? "ring-2 ring-blue-500 bg-blue-50"
											: "hover:bg-gray-50"
									}`}
									onClick={() => scrollToSlide(index)}>
									<CardContent className="flex aspect-square items-center justify-center p-6">
										<span className="text-lg font-semibold">{index + 1}</span>
									</CardContent>
								</Card>
							))}
						</div>
					</div>
					<div className="w-full md:w-2/3 py-2 p-4 mb-4 border rounded bg-zinc-50 flex flex-col md:flex-row justify-between">
						<div className="flex-col p-2">
							<p className="font-semibold text-xl text-gray-700">
								Executive Suite
							</p>
							<p>
								<span className="text-gray-600">440 Reviews</span>
							</p>
							<p className="py-4 font-semibold text-sm text-black">
								Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fugit,
								ea saepe eaque, odit incidunt, repellendus eveniet ipsam cumque
								voluptate harum laudantium? Illum est excepturi quasi earum
								eligendi ullam et amet!
							</p>
							<div className="grid grid-cols-2 gap-3 gap-x-12">
								<div className="justify-between flex items-center">
									<span>Type Car</span>
									<span>Sport</span>
								</div>
								<div className="justify-between flex items-center">
									<span>Type Car</span>
									<span>Sport</span>
								</div>
								<div className="justify-between flex items-center">
									<span>Type Car</span>
									<span>Sport</span>
								</div>
								<div className="justify-between flex items-center">
									<span>Type Car</span>
									<span>Sport</span>
								</div>
							</div>
							<div className="flex justify-between items-center">
								<div className="flex-row">
									<p className="flex items-center">
										<span>$80.00</span>/
										<span className="text-gray-600 text-sm">days</span>
									</p>
									<p className="text-gray-600 text-sm">$100.00</p>
								</div>
								<Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold hover:text-white rounded-sm">
									Rent Now
								</Button>
							</div>
						</div>
					</div>
				</div>

				<div className="p-4 mb-4 border rounded bg-zinc-50 flex flex-col md:flex-row justify-between">
					<div>
						<h1 className="text-lg font-semibold">
							Reviews{" "}
							<span className="text-sm text-white font-semibold bg-blue-500 p-1 rounded">
								13
							</span>
						</h1>
						<div className="space-y-4 mb-3 p-3">
							<div className="flex gap-4">
								<Avatar>
									<AvatarImage src="/placeholder.svg?height=40&width=40" />
									<AvatarFallback>AS</AvatarFallback>
								</Avatar>
								<div className="flex-1">
									<div className="flex items-center justify-between mb-1">
										<h4 className="font-semibold">Alex Stanton</h4>
										<span className="text-sm text-gray-500">21 July 2022</span>
									</div>
									<p className="text-sm text-gray-600 mb-2">CEO at Bukalapak</p>
									<div className="flex items-center gap-1 mb-2">
										{[...Array(4)].map((_, i) => (
											<Star
												key={i}
												className="h-4 w-4 fill-yellow-400 text-yellow-400"
											/>
										))}
										<Star className="h-4 w-4 text-gray-300" />
									</div>
									<p className="text-sm text-gray-700">
										Lorem ipsum dolor sit amet, consectetur adipisicing elit.
										Tenetur, molestiae dignissimos? Aperiam quos necessitatibus
										cupiditate iusto recusandae dicta aut, minus vitae
										reiciendis, id nemo repellat, suscipit magni harum dolor
										debitis.
									</p>
								</div>
							</div>
						</div>
						<div className="space-y-4 mb-3 p-3">
							<div className="flex gap-4">
								<Avatar>
									<AvatarImage src="/placeholder.svg?height=40&width=40" />
									<AvatarFallback>AS</AvatarFallback>
								</Avatar>
								<div className="flex-1">
									<div className="flex items-center justify-between mb-1">
										<h4 className="font-semibold">Alex Stanton</h4>
										<span className="text-sm text-gray-500">21 July 2022</span>
									</div>
									<p className="text-sm text-gray-600 mb-2">CEO at Bukalapak</p>
									<div className="flex items-center gap-1 mb-2">
										{[...Array(4)].map((_, i) => (
											<Star
												key={i}
												className="h-4 w-4 fill-yellow-400 text-yellow-400"
											/>
										))}
										<Star className="h-4 w-4 text-gray-300" />
									</div>
									<p className="text-sm text-gray-700">
										Lorem ipsum dolor sit amet, consectetur adipisicing elit.
										Tenetur, molestiae dignissimos? Aperiam quos necessitatibus
										cupiditate iusto recusandae dicta aut, minus vitae
										reiciendis, id nemo repellat, suscipit magni harum dolor
										debitis.
									</p>
								</div>
							</div>
						</div>

						<p className="flex items-center space-x-1 justify-self-center cursor-pointer text-gray-800 hover:text-blue-600 hover:underline mt-2">
							<span>Show More</span>
							<span>
								<ChevronDown />
							</span>
						</p>
					</div>
				</div>

				<div className="flex flex-col md:flex-row gap-4">
					<div className="p-4 mb-4 border w-full rounded bg-zinc-50">
						<h3 className="text-gray-700 font-semibold text-base">Billing Info</h3>
						<h4 className="text-gray-700 font-semibold text-sm mb-2">Please enter your billing info</h4>
						<div className="p-2">
						<Form {...form}>
							<form
								onSubmit={form.handleSubmit(onSubmit)}
								className="space-y-6">
								<FormField
									control={form.control}
									name="name"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Name</FormLabel>
											<FormControl>
												<Input placeholder="Your name" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
								<FormField
									control={form.control}
									name="phoneNumber"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Phone Number</FormLabel>
											<FormControl>
												<Input placeholder="Phone Number" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>

								<FormField
									control={form.control}
									name="address"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Address</FormLabel>
											<FormControl>
												<Input placeholder="Address" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
								<FormField
									control={form.control}
									name="town_city"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Town / City</FormLabel>
											<FormControl>
												<Input placeholder="Town or City" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
							</form>
						</Form>
						</div>
					</div>

					<div className="p-4 mb-4 border w-full rounded bg-zinc-50">
						<h3 className="text-gray-700 font-semibold text-base">Rental Info</h3>
						<h4 className="text-gray-700 font-semibold text-sm mb-2">Please select your rental date</h4>
						<div className="p-2">
						<Form {...form}>
							<form
								onSubmit={form.handleSubmit(onSubmit)}
								className="space-y-6">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									<FormField
										control={form.control}
										name="pick_up_locations"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Pick-Up Locations</FormLabel>
												<Select
													onValueChange={field.onChange}
													defaultValue={field.value}>
													<FormControl>
														<SelectTrigger>
															<SelectValue placeholder="Select your city" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="male">Male</SelectItem>
														<SelectItem value="female">Female</SelectItem>
														<SelectItem value="other">Other</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="pick_up_date"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Pick-Up Date</FormLabel>
												<Select
													onValueChange={field.onChange}
													defaultValue={field.value}>
													<FormControl>
														<SelectTrigger>
															<SelectValue placeholder="Select your date" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="male">Male</SelectItem>
														<SelectItem value="female">Female</SelectItem>
														<SelectItem value="other">Other</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="pick_up_time"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Pick-Up Time</FormLabel>
												<Select
													onValueChange={field.onChange}
													defaultValue={field.value}>
													<FormControl>
														<SelectTrigger>
															<SelectValue placeholder="Select your time" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="male">Male</SelectItem>
														<SelectItem value="female">Female</SelectItem>
														<SelectItem value="other">Other</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									<FormField
										control={form.control}
										name="drop_locations"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Drop-Off Locations</FormLabel>
												<Select
													onValueChange={field.onChange}
													defaultValue={field.value}>
													<FormControl>
														<SelectTrigger>
															<SelectValue placeholder="Select your city" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="male">Male</SelectItem>
														<SelectItem value="female">Female</SelectItem>
														<SelectItem value="other">Other</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="drop_date"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Drop-Off Date</FormLabel>
												<Select
													onValueChange={field.onChange}
													defaultValue={field.value}>
													<FormControl>
														<SelectTrigger>
															<SelectValue placeholder="Select your date" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="male">Male</SelectItem>
														<SelectItem value="female">Female</SelectItem>
														<SelectItem value="other">Other</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={form.control}
										name="drop_time"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Drop-Off Time</FormLabel>
												<Select
													onValueChange={field.onChange}
													defaultValue={field.value}>
													<FormControl>
														<SelectTrigger>
															<SelectValue placeholder="Select your time" />
														</SelectTrigger>
													</FormControl>
													<SelectContent>
														<SelectItem value="male">Male</SelectItem>
														<SelectItem value="female">Female</SelectItem>
														<SelectItem value="other">Other</SelectItem>
													</SelectContent>
												</Select>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</form>
						</Form>
						</div>
					</div>
				</div>

				<div className="block lg:hidden">
					<Drawer>
						<DrawerTrigger className="p-4 mb-4 border rounded w-2/6 text-white bg-blue-500 font-semibold text-xl">
							Rent Now
						</DrawerTrigger>
						<DrawerContent>
							<DrawerHeader>
								<DrawerTitle>
									<h3 className="text-xl text-gray-800 font-semibold pb-2 p-4">
										Rental Summary
									</h3>
									<Separator className="my-2" />
								</DrawerTitle>
								<DrawerDescription>
									<p className="text-gray-800 font-semibold text-base mb-2">
										Lorem ipsum dolor, sit amet consectetur adipisicing elit.
										Sit quasi, maxime ipsum nemo cumque nam iure voluptates,
										nisi fuga minima ipsa mollitia a delectus accusantium ut
										adipisci error velit nihil.
									</p>
									<div className="flex space-x-6">
										<Image
											src="/placeholder.jpg"
											alt="ferarri"
											width={50}
											height={50}
											className="rounded"
										/>
										<div className="flex-col">
											<h4 className="text-sm text-gray-600 mb-2">
												CEO at Bukalapak
											</h4>
											<div className="flex items-center gap-1 mb-2">
												{[...Array(4)].map((_, i) => (
													<Star
														key={i}
														className="h-4 w-4 fill-yellow-400 text-yellow-400"
													/>
												))}
												<Star className="h-4 w-4 text-gray-300" />
											</div>
										</div>
									</div>

									<div className="h-px border-dashed border-t my-2 border-gray-500" />

									<div className="flex-col items-center justify-between">
										{[
											{
												id: "nonstop",
												pickupDate: "13 Jul,2025",
												pickupTime: "01:18 pm",
											},
										].map(({ id, pickupDate, pickupTime }) => (
											<div key={id} className="">
												<p className="flex justify-between text-sm text-gray-500 items-center">
													<span className="text-gray-500 font-semibold text-base">
														Sub Total
													</span>
													<span className="text-gray-700 font-semibold text-sm">
														{pickupDate}
													</span>
												</p>
												<p className="flex justify-between text-sm text-gray-500 items-center">
													<span className="text-gray-500 font-semibold text-sm">
														Tax
													</span>
													<span className="text-gray-700 font-semibold text-sm">
														{pickupTime}
													</span>
												</p>
											</div>
										))}
									</div>
								</DrawerDescription>
							</DrawerHeader>
							<DrawerFooter>
								<div className="h-px border-dashed border-t border-gray-500" />
								<div className="flex justify-between items-center text-base font-semibold p-2">
									<aside className="space-x-2">
										<Label className="text-gray-500 text-base">
											Total Rental Price
										</Label>
									</aside>
									<Label className="text-black font-semibold text-xl">
										US$417,054
									</Label>
								</div>
								<Button className="w-full p-2 bg-blue-500 hover:bg-blue-700 rounded text-lg ">
									<p className="font-semibold justify-items-center">Pay Now</p>
								</Button>
							</DrawerFooter>
						</DrawerContent>
					</Drawer>
				</div>
			</div>

			<Footer />
		</div>
	);
}

export default ProductPage;
