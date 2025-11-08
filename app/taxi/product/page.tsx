"use client";

import Loading from "@/app/loading";
import { NavTaxi } from "@/components/nav-ui/nav-taxi";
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
import Footer from "@/components/ui/footer";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { zodResolver } from "@hookform/resolvers/zod";
import { BaggageClaim, SpaceIcon as MarsIcon, User } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
	airportName: z.string().min(2, {
		message: "Airport name must be at least 2 characters.",
	}),
	airportTerminal: z.string().min(1, {
		message: "Airport terminal is required.",
	}),
	dropoffAddress: z.string().min(5, {
		message: "Dropoff address must be at least 5 characters.",
	}),
	firstName: z.string().min(2, {
		message: "First name must be at least 2 characters.",
	}),
	lastName: z.string().min(2, {
		message: "Last name must be at least 2 characters.",
	}),
	gender: z.enum(["male", "female", "other"], {
		message: "Please select a gender.",
	}),
	email: z.string().email({
		message: "Please enter a valid email address.",
	}),
	phone: z.string().min(10, {
		message: "Phone number must be at least 10 characters.",
	}),
	whatsappNo: z.string().min(10, {
		message: "Whatsapp number must be at least 10 characters.",
	}),
});

function TaxiProductPage() {
	 const [isClient, setIsClient] = useState(false)
	

	 useEffect(() => {
			setIsClient(true)
	 },[])
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			airportName: "",
			airportTerminal: "",
			dropoffAddress: "",
			firstName: "",
			lastName: "",
			gender: undefined, // Set to undefined for initial state of Select
			email: "",
			phone: "",
			whatsappNo: "",
		},
	});

	function onSubmit(values: z.infer<typeof formSchema>) {
		// Do something with the form values
		console.log(values);
	}
if (!isClient) {
		return <Loading />
	  }
	return (
		<div>
			<NavTaxi />
			<main className="flex-1 pt-[100px] md:pt-[100px] mb-5 px-5 md:px-14">
				<div className="flex flex-col lg:flex-row gap-8">
					<div className="flex-col flex-1">
						<div className="p-4 mb-4 border rounded bg-zinc-50">
							<div className="flex flex-col md:flex-row ">
								<div className="md:w-3/4 w-full flex flex-col md:flex-row items-center gap-4">
									<Image
										src="/placeholder.svg?height=300&width=300"
										alt="car_image"
										width={300}
										height={300}
										className="border rounded-md h-[300px] md:h-full md:w-[300px] w-full object-cover"
									/>
									<div className="flex-col py-3">
										<Label className="text-lg font-semibold text-gray-700">
											Van - Standard
										</Label>
										<div className="flex items-center space-x-4">
											<li className="flex items-center">
												<span>
													<User className="w-5 h-5 mr-1" />
												</span>
												<span className="text-base font-semibold">
													7 Passengers
												</span>
											</li>
											<li>
												<span className="text-base font-semibold">AC</span>
											</li>
											<li className="flex items-center">
												<span>
													<BaggageClaim className="w-5 h-5 mr-1" />
												</span>
												<span className="text-base font-semibold">7</span>
											</li>
										</div>
										<div className="border-b-2 p-2" />
										<p className="text-lg font-semibold py-2 text-gray-700">
											Policies
										</p>
										<li>
											Lorem ipsum dolor sit amet consectetur adipisicing elit.
										</li>
										<li>
											{" "}
											Enim impedit dolor sunt cum aliquam magni vel similique
											laudantium quaerat itaque.
										</li>
										<li>
											{" "}
											In minus saepe natus explicabo labore dignissimos hic
											magni ipsum!
										</li>
									</div>
								</div>
							</div>
						</div>
						<div className="p-4 mb-4 border rounded text-gray-800 bg-zinc-50">
							<h1 className="font-semibold text-lg">Driver & Cab details </h1>
							<h5 className="text-base">
								Cab and driver details will be shared after booking is confirmed
							</h5>
						</div>
						<div className="p-4 mb-4 border rounded bg-zinc-50 flex flex-col md:flex-row justify-between">
							<div>
								<h1 className="text-lg font-semibold">
									Inclusions{" "}
									<span className="text-sm font-medium">
										(included in the price)
									</span>
								</h1>
								<div className="flex space-x-2 items-center">
									<aside>
										<MarsIcon className="w-5 h-5" />
									</aside>
									<Label>Driver allowace</Label>
								</div>
								<div className="flex space-x-2 items-center">
									<aside>
										<MarsIcon className="w-5 h-5" />
									</aside>
									<Label>only one pickup and drop (only one included)</Label>
								</div>
							</div>
							<Separator
								orientation="vertical"
								className="mx-3 h-20 hidden md:block"
							/>
							<div className="text-left mt-4 md:mt-0">
								<h1 className="text-lg font-semibold">
									Exclusions{" "}
									<span className="text-sm font-medium">
										(not included in the price)
									</span>
								</h1>
								<div className="flex space-x-2 items-center">
									<aside>
										<MarsIcon className="w-5 h-5" />
									</aside>
									<Label>Toll charges</Label>
								</div>
								<div className="flex space-x-2 items-center">
									<aside>
										<MarsIcon className="w-5 h-5" />
									</aside>
									<Label>Waiting charges</Label>
								</div>
								<div className="flex space-x-2 items-center">
									<aside>
										<MarsIcon className="w-5 h-5" />
									</aside>
									<Label>
										Additional fees apply for location beyound specific address
									</Label>
								</div>
							</div>
						</div>

						<div className="p-4 mb-4 border rounded bg-zinc-50">
							<Form {...form}>
								<form
									onSubmit={form.handleSubmit(onSubmit)}
									className="space-y-6">
									<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
										<FormField
											control={form.control}
											name="airportName"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Airport Name</FormLabel>
													<FormControl>
														<Input placeholder="Airport name" {...field} />
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
										<FormField
											control={form.control}
											name="airportTerminal"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Airport Terminal</FormLabel>
													<FormControl>
														<Input placeholder="Terminal 1" {...field} />
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
									</div>

									<FormField
										control={form.control}
										name="dropoffAddress"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Dropoff Address</FormLabel>
												<FormControl>
													<Input placeholder="Enter your address" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
										<FormField
											control={form.control}
											name="firstName"
											render={({ field }) => (
												<FormItem>
													<FormLabel>First Name</FormLabel>
													<FormControl>
														<Input placeholder="John" {...field} />
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
										<FormField
											control={form.control}
											name="lastName"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Last Name</FormLabel>
													<FormControl>
														<Input placeholder="Doe" {...field} />
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
									</div>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
										<FormField
											control={form.control}
											name="gender"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Gender</FormLabel>
													<Select
														onValueChange={field.onChange}
														defaultValue={field.value}>
														<FormControl>
															<SelectTrigger>
																<SelectValue placeholder="Select your gender" />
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
											name="email"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Email</FormLabel>
													<FormControl>
														<Input
															placeholder="Enter your email"
															type="email"
															{...field}
														/>
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
									</div>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
										<FormField
											control={form.control}
											name="phone"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Phone</FormLabel>
													<FormControl>
														<Input
															placeholder="+234 1234589123"
															type="tel"
															{...field}
														/>
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
										<FormField
											control={form.control}
											name="whatsappNo"
											render={({ field }) => (
												<FormItem>
													<FormLabel>Whatsapp No</FormLabel>
													<FormControl>
														<Input
															placeholder="+234 1234589123"
															type="tel"
															{...field}
														/>
													</FormControl>
													<FormMessage />
												</FormItem>
											)}
										/>
									</div>
								</form>
							</Form>
						</div>

                       
						<div className="block lg:hidden">
							<Drawer>
								<DrawerTrigger className="p-4 mb-4 border rounded w-2/4 text-white bg-blue-500 font-semibold text-xl">Submit Booking</DrawerTrigger>
								<DrawerContent>
									<DrawerHeader>
										<DrawerTitle>
											<h3 className="text-xl text-gray-800 font-semibold pb-2 p-4">
												Booking Summary
											</h3>
											<Separator className="my-2" />
										</DrawerTitle>
										<DrawerDescription>
											<div className="px-4 py-2">
												<h4 className="flex justify-between items-center text-gray-800 font-semibold text-lg">
													<span>Pick up</span>
													<Separator className="my-1 md:w-40 w-80" />
													<span>Drop off</span>
												</h4>
												<div className="flex-col items-center justify-between">
													{[
														{
															id: "nonstop",
															pickup: "Muritala airport",
															dropOff: "Lekki Phase 1",
															pickupDate: "13 Jul,2025",
															pickupTime: "01:18 pm",
														},
													].map(
														({
															id,
															pickup,
															pickupDate,
															dropOff,
															pickupTime,
														}) => (
															<div key={id} className="">
																<p className="flex justify-between text-sm text-gray-500 items-center mb-4">
																	<span>{pickup}....</span>
																	<span>{dropOff}....</span>
																</p>
																<p className="flex justify-between text-sm text-gray-500 items-center">
																	<span>Pickup Date</span>
																	<span>{pickupDate}</span>
																</p>
																<p className="flex justify-between text-sm text-gray-500 items-center">
																	<span>Pickup Time</span>
																	<span>{pickupTime}</span>
																</p>
															</div>
														)
													)}
												</div>
												<div className="my-2 h-px border-dashed border-t border-gray-500" />
												<div className="flex-col items-center justify-between">
													<h4 className="font-semibold text-left text-gray-700 text-base">
														Basic to do
													</h4>
													{[
														{ id: "nonstop", label: "Non-stop", amount: 5 },
														{
															id: "baggage",
															label: "Checked baggage included",
															amount: 4,
														},
														{
															id: "hide-budget",
															label: "Hide budget airlines",
															amount: 3,
														},
														{ id: "SUV", label: "SUV", amount: 2 },
													].map(({ id, label, amount }) => (
														<div
															key={id}
															className="flex justify-between items-center text-base font-semibold">
															<aside className="space-x-2">
																<Label htmlFor={id}>{label}</Label>
															</aside>
															<Label>{amount}</Label>
														</div>
													))}
												</div>
											</div>
										</DrawerDescription>
									</DrawerHeader>
									<DrawerFooter>
										<div className="h-px border-dashed border-t border-gray-500" />
										<div className="flex justify-between items-center text-base font-semibold p-2">
											<aside className="space-x-2">
												<Label className="text-gray-500 text-base">
													Total Fare
												</Label>
											</aside>
											<Label className="text-black font-semibold text-xl">
												US$417,054
											</Label>
										</div>
                                        <Button className="w-full p-2 bg-blue-500 hover:bg-blue-700 rounded text-lg "><p className="font-semibold justify-items-center">Book Now</p></Button>
									</DrawerFooter>
								</DrawerContent>
							</Drawer>
						</div>
					</div>

					<div className="hidden lg:block w-full lg:w-96 lg:sticky lg:top-4 h-fit bg-white border rounded order-first lg:order-last fixed bottom-0 left-0 lg:left-auto shadow-lg lg:shadow-none">
						<h3 className="text-xl text-gray-800 font-semibold pb-2 p-4">
							Booking Summary
						</h3>
						<Separator className="my-2" />
						<div className="px-4 py-2">
							<p className="flex justify-between items-center text-gray-800 font-semibold text-lg">
								<span>Pick up</span>
								<Separator className="my-1 md:w-40 w-80" />
								<span>Drop off</span>
							</p>
							<div className="flex-col items-center justify-between">
								{[
									{
										id: "nonstop",
										pickup: "Muritala airport",
										dropOff: "Lekki Phase 1",
										pickupDate: "13 Jul,2025",
										pickupTime: "01:18 pm",
									},
								].map(({ id, pickup, pickupDate, dropOff, pickupTime }) => (
									<div key={id} className="">
										<p className="flex justify-between text-sm text-gray-500 items-center mb-4">
											<span>{pickup}....</span>
											<span>{dropOff}....</span>
										</p>
										<p className="flex justify-between text-sm text-gray-500 items-center">
											<span>Pickup Date</span>
											<span>{pickupDate}</span>
										</p>
										<p className="flex justify-between text-sm text-gray-500 items-center">
											<span>Pickup Time</span>
											<span>{pickupTime}</span>
										</p>
									</div>
								))}
							</div>
							<div className="my-2 h-px border-dashed border-t border-gray-500" />
							<div className="flex-col items-center justify-between">
								<p className="font-semibold text-gray-700 text-base py-2">
									Basic to do
								</p>
								{[
									{ id: "nonstop", label: "Non-stop", amount: 5 },
									{
										id: "baggage",
										label: "Checked baggage included",
										amount: 4,
									},
									{
										id: "hide-budget",
										label: "Hide budget airlines",
										amount: 3,
									},
									{ id: "SUV", label: "SUV", amount: 2 },
								].map(({ id, label, amount }) => (
									<div
										key={id}
										className="flex justify-between items-center text-base font-semibold">
										<aside className="space-x-2">
											<Label htmlFor={id}>{label}</Label>
										</aside>
										<Label>{amount}</Label>
									</div>
								))}
							</div>
							<div className="my-2 h-px border-dashed border-t border-gray-500" />
							<div className="flex justify-between items-center text-base font-semibold p-2">
								<aside className="space-x-2">
									<Label className="text-gray-500 text-base">Total Fare</Label>
								</aside>
								<Label className="text-black font-semibold text-xl">
									US$417,054
								</Label>
							</div>
						</div>
					</div>
					<div className="h-64 lg:h-0 hidden lg:block">
						{/* space for mobile */}
					</div>
				</div>
			</main>
            <Footer />
		</div>
	);
}

export default TaxiProductPage;
