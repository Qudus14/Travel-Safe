"use client";

import Footer from "@/components/ui/footer";
import Image from "next/image";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Overview } from "@/components/home-ui/overview";
import { Rooms } from "@/components/home-ui/room";
import { GuestReview } from "@/components/home-ui/guest-reviews";

function Page() {
	return (
		<>
			<div className="md:p-4 p-2 md:px-14 px-5">
				<div className="flex h-[415px] md:gap-4 gap-0">
					<Image
						src="placeholder.svg"
						alt="placeholder.svg"
						width={350}
						height="200"
						className="border rounded-md md:w-3/4 w-full"
					/>
					<div className="flex-col w-1/4 space-y-4 md:block hidden">
						<Image
							src="placeholder.svg"
							alt="placeholder.svg"
							width={350}
							height="200"
							className="border rounded-md w-full"
						/>
						<Image
							src="placeholder.svg"
							alt="placeholder.svg"
							width={350}
							height="200"
							className="border rounded-md w-full"
						/>
					</div>
				</div>
			</div>

			<Tabs defaultValue="overview">
				<TabsList className="flex space-x-5 md:px-14 px-5 justify-start items-center w-full">
					<TabsTrigger value="overview" className="font-semibold">
						Overview
					</TabsTrigger>
					<TabsTrigger value="rooms" className="font-semibold">
						Rooms
					</TabsTrigger>
					<TabsTrigger value="guest-review" className="font-semibold">
						Guest reviews
					</TabsTrigger>
				</TabsList>
				<TabsContent value="overview">
					<Overview />
				</TabsContent>
				<TabsContent value="rooms">
					<Rooms />
				</TabsContent>
				<TabsContent value="guest-review">
					<GuestReview />
				</TabsContent>
			</Tabs>

			<Footer />
		</>
	);
}

export default Page;
