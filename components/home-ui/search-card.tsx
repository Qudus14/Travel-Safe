import React from "react";
import { Card } from "../ui/card";
import Image from "next/image";
import { Button } from "../ui/button";

function SearchCard() {
	return (
		<div className="w-full md:w-3/4">
			<div className="mr-10 flex-col space-y-2 ml-8 md:ml-0">
				<p className="text-lg mb-0.5 text-gray-700 font-semibold">
					Search by property name
				</p>

				<div className="flex items-center md:gap-x-44 gap-x-0">
					<div className="flex items-start border space-x-0 border-blue-400 rounded-md mb-3">
						<p className="text-gray-600 text-xs lg:text-sm font-semibold hover:text-blue-400 hover:bg-slate-300 p-1 lg:p-2 border-r border-blue-400 cursor-pointer">
							Our top picks
						</p>
						<p className="text-gray-600 text-xs lg:text-sm font-semibold hover:text-blue-400 hover:bg-slate-300 p-1 lg:p-2 border-r border-blue-400 cursor-pointer">
							Hotel and Apartment
						</p>
						<p className="text-gray-600 text-xs lg:text-sm font-semibold hover:text-blue-400 hover:bg-slate-300 p-1 lg:p-2 border-r border-blue-400 cursor-pointer">
							Residence
						</p>
						<p className="text-gray-600 hover:text-blue-400 text-xs lg:text-sm font-semibold hover:bg-slate-300 p-1 lg:p-2 border-r border-spacing-x-0 border-blue-400 cursor-pointer">
							Resort
						</p>
						<p className="text-xs lg:text-sm font-semibold text-gray-600 cursor-pointer hover:text-blue-400 hover:bg-slate-300 p-1 lg:p-2">
							Stand Space
						</p>
					</div>

					{/* <div className="w-48 hidden lg:block mb-3">
						<ComboBox />
					</div> */}
				</div>
			</div>
			<div>
				<div className="flex-col px-3 md:px-0">
					<Card className="w-full h-full md:h-72 mb-2 p-4 flex-col md:flex-row flex space-x-0 md:space-x-5">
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
								<p className="p-2 bg-blue-500 border border-blue-500 text-base font-semibold text-white rounded-md">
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
				<div className="flex-col px-3 md:px-0">
					<Card className="w-full h-full md:h-72 mb-2 p-4 flex-col md:flex-row flex space-x-0 md:space-x-5">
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
								<p className="p-2 bg-blue-500 border border-blue-500 text-base font-semibold text-white rounded-md">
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
				<div className="flex-col px-3 md:px-0">
					<Card className="w-full h-full md:h-72 mb-2 p-4 flex-col md:flex-row flex space-x-0 md:space-x-5">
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
								<p className="p-2 bg-blue-500 border border-blue-500 text-base font-semibold text-white rounded-md">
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
				<div className="flex-col px-3 md:px-0">
					<Card className="w-full h-full md:h-72 mb-2 p-4 flex-col md:flex-row flex space-x-0 md:space-x-5">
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
								<p className="p-2 bg-blue-500 border border-blue-500 text-base font-semibold text-white rounded-md">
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
				<div className="flex-col px-3 md:px-0">
					<Card className="w-full h-full md:h-72 mb-2 p-4 flex-col md:flex-row flex space-x-0 md:space-x-5">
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
								<p className="p-2 bg-blue-500 border border-blue-500 text-base font-semibold text-white rounded-md">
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
				<div className="flex-col px-3 md:px-0">
					<Card className="w-full h-full md:h-72 mb-2 p-4 flex-col md:flex-row flex space-x-0 md:space-x-5">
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
								<p className="p-2 bg-blue-500 border border-blue-500 text-base font-semibold text-white rounded-md">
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

				<div className="p-2 justify-items-center">
					<Button className="w-40 text-sm font-semibold text-blue-500 hover:text-blue-500/95 hover:bg-blue-200 bg-blue-100">
						Load More results
					</Button>
				</div>
			</div>
		</div>
	);
}

export default SearchCard;