"use client"

import Image from "next/image";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { useState } from "react";
import { DatePicker } from "../ui/date-picker";

const items = [
	{
		id: "recents",
		label: "Recents",
		total: 100,
	},
	{
		id: "home",
		label: "Home",
		total: 100,
	},
	{
		id: "applications",
		label: "Applications",
		total: 100,
	},
	{
		id: "desktop",
		label: "Desktop",
		total: 100,
	},
	{
		id: "downloads",
		label: "Downloads",
		total: 100,
	},
	{
		id: "documents",
		label: "Documents",
		total: 100,
	},
] as const;

export function Overview() {
	const [searchTerm, setSearchTerm] = useState("");

	return (
		<div className="flex-col h-full bg-slate-100 md:py-7 py-3 md:p-4 p-2 md:px-14 px-5">
			<div className="md:flex-row flex flex-col items-center md:gap-4 gap-0">
				<div className="w-full md:w-3/4 flex-col p-3">
					<div className="py-2">
						<p className="text-lg font-semibold text-gray-600">
							Plan and book our perfect with expert advice
						</p>
						<p className="text-sm font-semibold text-gray-600">
							star (4.5) Reviews
						</p>
						<p className="text-sm font-semibold text-gray-600">
							plan and book our perfect with expert advice
						</p>
					</div>
					<div className="space-y-1">
						<div className="flex-col py-4 bg-white rounded-sm p-3">
							<p className="text-lg font-bold text-gray-600 py-1">
								plan and book our perfect with expert advice
							</p>
							<p className="text-sm font-semibold text-gray-600 mb-2">
								Lorem ipsum dolor, sit amet consectetur adipisicing elit.
								Quisquam, eius sint distinctio molestiae ad, neque incidunt
								perspiciatis debitis minus tenetur beatae eveniet adipisci
								itaque, laudantium totam suscipit in ut fugiat.
							</p>
							<p className="text-sm font-semibold text-gray-600">
								Lorem ipsum dolor, sit amet consectetur adipisicing elit.
								Quisquam, eius sint distinctio molestiae ad, neque incidunt
								perspiciatis debitis minus tenetur beatae eveniet adipisci
								itaque, laudantium totam suscipit in ut fugiat. Lorem, ipsum
								dolor sit amet consectetur adipisicing elit. Reiciendis ducimus
								delectus nostrum quo earum alias labore, quisquam cumque eaque,
								harum magnam. Neque optio repellat officiis natus sunt, earum
								qui placeat.
							</p>
						</div>
						<div className="flex-col py-4 bg-white rounded-sm p-3">
							<p className="text-lg font-bold text-gray-600 py-1">
								Top facilities
							</p>
							<div className="flex-col items-center">
								{items.map((item) => (
									<div key={item.id} className="flex gap-8 px-1">
										<div className="md:space-x-2 items-center space-x-0 md:w-1/4 w-full grid grid-cols-2">
											<span className="text-sm text-gray-500 py-2 font-semibold">
												{item.total}
											</span>
											<span className="text-sm text-gray-500 font-semibold">
												{item.label}
											</span>
										</div>
										<div className="md:space-x-2 space-x-0 items-center md:w-3/4 w-full grid grid-cols-2">
											<span className="text-sm text-gray-500 py-2 font-semibold">
												{item.total}
											</span>
											<span className="text-sm text-gray-500 font-semibold">
												{item.label}
											</span>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
				<div className="md:w-1/4 w-full p-2 md:p-4">
					<Image
						src="placeholder.svg"
						alt="placeholder.svg"
						width={350}
						height="200"
						className="border rounded-md w-full"
					/>
					<div className="flex-col py-2">
						<p className="text-base font-semibold text-gray-600">
							Explore the area
						</p>
						<div className="flex-col items-center">
							{items.map((item) => (
								<div key={item.id} className="flex justify-between px-1">
									<div className="space-x-3">
										<span className="text-sm text-gray-500 py-2 font-semibold">
											{item.total}
										</span>
										<span className="text-sm text-gray-500 font-semibold">
											{item.label}
										</span>
									</div>
									<span className="text-sm text-gray-500 font-semibold">
										{item.total}
									</span>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
			<div className="flex-col px-2">
				<p className="text-lg font-semibold text-gray-600 py-2">
					Available rooms
				</p>
				<div className="text-black rounded-md border bg-slate-50 p-2">
					<form className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2">
						<Input
							type="text"
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							placeholder="Where are you going ?"
							className="w-full px-4 py-1 border border-gray-300 rounded-md outline-none placeholder:text-sm"
						/>
						
						<DatePicker />
						<DatePicker />
						{/* <ComboBox /> */}
						<Button
							type="submit"
							className="bg-blue-600 text-base font-semibold hover:bg-blue-500/90">
							Search
						</Button>
					</form>
				</div>
				<div className="py-2 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-5">
					<Image
						src="placeholder.svg"
						alt="placeholder.svg"
						width={350}
						height="200"
						className="border rounded-md w-full"
					/>
					<Card className="flex-col h-full w-full">
						<Image
							src="placeholder.svg"
							alt="placeholder.svg"
							width={350}
							height="200"
							className="border rounded-md w-full"
						/>
						<p className="px-3 py-2 text-gray-600 text-base font-semibold">
							Reserve suite
						</p>
						<div className="flex-col items-center">
							{items.map((item) => (
								<div key={item.id} className="flex justify-between px-3">
									<div className="space-x-3 font-semibold">
										<span className="text-sm text-gray-500">{item.total}</span>
										<span className="text-sm text-gray-500">{item.label}</span>
									</div>
								</div>
							))}
						</div>
						<div className="py-2 px-3">
							<Button className="bg-blue-500 hover:bg-blue-500/95 text-white hover:text-white text-sm font-semibold w-full">
								Reserve suite
							</Button>
						</div>
					</Card>

					<Card className="flex-col h-full w-full">
						<Image
							src="placeholder.svg"
							alt="placeholder.svg"
							width={350}
							height="200"
							className="border rounded-md w-full"
						/>
						<p className="px-3 py-2 text-gray-600 text-base font-semibold">
							Reserve suite
						</p>
						<div className="flex-col items-center">
							{items.map((item) => (
								<div key={item.id} className="flex justify-between px-3">
									<div className="space-x-3">
										<span className="text-sm font-semibold text-gray-500">
											{item.total}
										</span>
										<span className="text-sm font-semibold text-gray-500">
											{item.label}
										</span>
									</div>
								</div>
							))}
						</div>
						<div className="py-2 px-3">
							<Button className="bg-blue-500 hover:bg-blue-500/95 text-white hover:text-white text-sm font-semibold w-full">
								Reserve suite
							</Button>
						</div>
					</Card>
				</div>
			</div>
		</div>
	);
}
