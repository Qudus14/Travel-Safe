"use client";

import {
	BedDouble,
	CarFront,
	CarTaxiFront,
	FerrisWheel,
	MenuIcon,
	Plane,
	PlaneLanding,
} from "lucide-react";
import { Button } from "../ui/button";
import { useSidebar } from "../ui/sidebar";
import Link from "next/link";

export function SiteHeader() {
	const { toggleSidebar } = useSidebar();

	return (
		<header className="flex sticky top-0 z-50 w-full items-center border-b bg-background">
			<div className="flex justify-between h-[--header-height] w-full items-center gap-2 md:px-14 px-5">
				<Link href="/">
					<div className="flex items-center space-x-1">
						<Plane className="h-5 w-5 text-blue-500" />
						<p className="text-base font-bold text-blue-500">My Dream Place</p>
					</div>
				</Link>
				<div className="hidden md:flex space-x-5 cursor-pointer capitalize text-sm font-semibold text-gray-500">
					<Link href="/" className="flex items-center space-x-1">
						<BedDouble className="h-5 w-5" />
						<p>Stays</p>
					</Link>
					<Link href="/flight" className="flex items-center space-x-1">
						<PlaneLanding className="h-5 w-5" />
						<p>Flights</p>
					</Link>
					<Link href="/car-rental" className="flex items-center space-x-1">
						<CarFront className="h-5 w-5" />
						<p>Car rentals</p>
					</Link>
					<Link href="/attractions" className="flex items-center space-x-1">
						<FerrisWheel className="h-5 w-5" />
						<p>Attractions</p>
					</Link>
					<Link href="/taxi" className="flex items-center space-x-1">
						<CarTaxiFront className="h-5 w-5" />
						<p>Airport taxis</p>
					</Link>
				</div>
				<div className="hidden md:flex space-x-6 cursor-pointer">
					<div className="flex space-x-4 ">
						<Button
							variant="outline"
							className="text-base font-semibold text-blue-500 hover:text-blue-500 bg-slate-50 hover:bg-slate-100/95 border-none hover:border-blue-500">
							Register
						</Button>
						<Button
							variant="outline"
							className="text-base font-semibold text-white hover:text-white bg-blue-500 hover:bg-blue-500/95 border-none hover:border-white">
							Sign In
						</Button>
					</div>
				</div>
				<Button
					className="h-10 w-10 md:hidden sm:block"
					variant="ghost"
					size="icon"
					onClick={toggleSidebar}>
					<MenuIcon />
				</Button>
			</div>
		</header>
	);
}
