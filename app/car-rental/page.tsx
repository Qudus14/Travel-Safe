"use client";

import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import ProductRow from "../../components/car-ui/product";
import Footer from "@/components/ui/footer";
import { NavCarRental } from "@/components/nav-ui/nav-car";

// Define the Product interface
interface Product {
	asin: string;
	product_photo: string;
	product_title: string;
	product_byline?: string;
	product_price: string;
	product_original_price?: string;
	product_star_rating?: string;
	product_num_ratings?: string;
	sales_volume?: string;
	delivery?: string;
	product_badge?: string;
	product_url: string;
	is_best_seller?: boolean;
	is_amazon_choice?: boolean;
	is_prime?: boolean;
}

// Define the CategoryData interface
interface CategoryData {
	category: string;
	displayName: string;
	products: Product[];
	totalProducts: number;
	error?: string;
}

// Mock data for categories and products (expanded)
const mockCategories: CategoryData[] = [
	{
		category: "laptop",
		displayName: "Laptops",
		products: [
			{
				asin: "B0C1234567",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "UltraBook Pro 14-inch Laptop",
				product_byline: "by TechCorp",
				product_price: "$1299.99",
				product_original_price: "$1499.99",
				product_star_rating: "4.8",
				product_num_ratings: "2500",
				sales_volume: "5K+ bought in past month",
				delivery: "Free delivery by Tomorrow",
				product_url: "https://amazon.com/ultrabook-pro",
				is_best_seller: true,
				is_prime: true,
			},
			{
				asin: "B0C1234568",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Gaming Beast Xtreme Laptop",
				product_byline: "by GameTech",
				product_price: "$1899.00",
				product_star_rating: "4.7",
				product_num_ratings: "1800",
				sales_volume: "3K+ bought in past month",
				delivery: "Free delivery by Friday",
				product_url: "https://amazon.com/gaming-beast",
				is_amazon_choice: true,
				is_prime: true,
			},
			{
				asin: "B0C1234569",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Lightweight Traveler Laptop",
				product_byline: "by Portability Inc.",
				product_price: "$899.50",
				product_star_rating: "4.5",
				product_num_ratings: "1200",
				delivery: "Free delivery by Saturday",
				product_url: "https://amazon.com/lightweight-traveler",
				is_prime: true,
			},
			{
				asin: "B0C1234570",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Budget Friendly Laptop",
				product_byline: "by ValueTech",
				product_price: "$499.00",
				product_star_rating: "4.2",
				product_num_ratings: "3000",
				sales_volume: "7K+ bought in past month",
				delivery: "Free delivery by Monday",
				product_url: "https://amazon.com/budget-laptop",
			},
			{
				asin: "B0C1234571",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Convertible 2-in-1 Laptop",
				product_byline: "by FlexiTech",
				product_price: "$750.00",
				product_star_rating: "4.6",
				product_num_ratings: "950",
				delivery: "Free delivery by Tuesday",
				product_url: "https://amazon.com/convertible-laptop",
				is_prime: true,
			},
			{
				asin: "B0C1234572",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Chromebook for Students",
				product_byline: "by EduComp",
				product_price: "$299.99",
				product_star_rating: "4.0",
				product_num_ratings: "4000",
				sales_volume: "8K+ bought in past month",
				delivery: "Free delivery by Wednesday",
				product_url: "https://amazon.com/chromebook",
			},
		],
		totalProducts: 6,
	},
	{
		category: "bags",
		displayName: "Bags",
		products: [
			{
				asin: "B0D1234567",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Premium Leather Backpack",
				product_byline: "by StyleGear",
				product_price: "$79.99",
				product_original_price: "$99.99",
				product_star_rating: "4.6",
				product_num_ratings: "1500",
				sales_volume: "2K+ bought in past month",
				delivery: "Free delivery by Tomorrow",
				product_url: "https://amazon.com/leather-backpack",
				is_best_seller: true,
				is_prime: true,
			},
			{
				asin: "B0D1234568",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Travel Duffel Bag with Wheels",
				product_byline: "by Globetrotter",
				product_price: "$120.00",
				product_star_rating: "4.7",
				product_num_ratings: "900",
				delivery: "Free delivery by Friday",
				product_url: "https://amazon.com/travel-duffel",
				is_amazon_choice: true,
				is_prime: true,
			},
			{
				asin: "B0D1234569",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Compact Crossbody Bag",
				product_byline: "by UrbanCarry",
				product_price: "$35.50",
				product_star_rating: "4.4",
				product_num_ratings: "2000",
				sales_volume: "4K+ bought in past month",
				delivery: "Free delivery by Saturday",
				product_url: "https://amazon.com/crossbody-bag",
			},
			{
				asin: "B0D1234570",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Waterproof Laptop Messenger Bag",
				product_byline: "by CommuteGear",
				product_price: "$55.00",
				product_star_rating: "4.5",
				product_num_ratings: "1100",
				delivery: "Free delivery by Sunday",
				product_url: "https://amazon.com/messenger-bag",
				is_prime: true,
			},
			{
				asin: "B0D1234571",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Sports Gym Bag with Shoe Compartment",
				product_byline: "by ActiveLife",
				product_price: "$29.99",
				product_star_rating: "4.3",
				product_num_ratings: "1800",
				sales_volume: "3K+ bought in past month",
				delivery: "Free delivery by Monday",
				product_url: "https://amazon.com/gym-bag",
			},
		],
		totalProducts: 5,
	},
	{
		category: "cars accessories",
		displayName: "Car Accessories",
		products: [
			{
				asin: "B0E1234567",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Universal Car Phone Mount",
				product_byline: "by AutoGadget",
				product_price: "$15.99",
				product_star_rating: "4.5",
				product_num_ratings: "5000",
				sales_volume: "10K+ bought in past month",
				delivery: "Free delivery by Tomorrow",
				product_url: "https://amazon.com/car-phone-mount",
				is_best_seller: true,
				is_prime: true,
			},
			{
				asin: "B0E1234568",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Portable Car Vacuum Cleaner",
				product_byline: "by CleanRide",
				product_price: "$45.00",
				product_original_price: "$55.00",
				product_star_rating: "4.3",
				product_num_ratings: "2500",
				delivery: "Free delivery by Friday",
				product_url: "https://amazon.com/car-vacuum",
				is_prime: true,
			},
			{
				asin: "B0E1234569",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Long-lasting Car Air Freshener",
				product_byline: "by FreshDrive",
				product_price: "$8.99",
				product_star_rating: "4.0",
				product_num_ratings: "3000",
				sales_volume: "6K+ bought in past month",
				delivery: "Free delivery by Saturday",
				product_url: "https://amazon.com/car-air-freshener",
			},
			{
				asin: "B0E1234570",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Backseat Car Organizer",
				product_byline: "by RoadTrip",
				product_price: "$22.50",
				product_star_rating: "4.6",
				product_num_ratings: "1500",
				delivery: "Free delivery by Sunday",
				product_url: "https://amazon.com/car-seat-organizer",
				is_prime: true,
			},
		],
		totalProducts: 4,
	},
	{
		category: "gadget",
		displayName: "Gadgets",
		products: [
			{
				asin: "B0F1234567",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Smartwatch with Health Tracker",
				product_byline: "by FutureWear",
				product_price: "$199.99",
				product_star_rating: "4.7",
				product_num_ratings: "3000",
				sales_volume: "5K+ bought in past month",
				delivery: "Free delivery by Tomorrow",
				product_url: "https://amazon.com/smartwatch",
				is_best_seller: true,
				is_prime: true,
			},
			{
				asin: "B0F1234568",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Noise-Cancelling Wireless Earbuds",
				product_byline: "by AudioPro",
				product_price: "$89.00",
				product_original_price: "$100.00",
				product_star_rating: "4.6",
				product_num_ratings: "4000",
				delivery: "Free delivery by Friday",
				product_url: "https://amazon.com/earbuds",
				is_amazon_choice: true,
				is_prime: true,
			},
			{
				asin: "B0F1234569",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "High-Capacity Portable Power Bank",
				product_byline: "by ChargeUp",
				product_price: "$25.00",
				product_star_rating: "4.5",
				product_num_ratings: "5500",
				sales_volume: "9K+ bought in past month",
				delivery: "Free delivery by Saturday",
				product_url: "https://amazon.com/power-bank",
			},
			{
				asin: "B0F1234570",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Mini Drone with HD Camera",
				product_byline: "by SkyView",
				product_price: "$120.00",
				product_star_rating: "4.2",
				product_num_ratings: "800",
				delivery: "Free delivery by Sunday",
				product_url: "https://amazon.com/mini-drone",
				is_prime: true,
			},
			{
				asin: "B0F1234571",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Smart Home Speaker with AI Assistant",
				product_byline: "by VoiceHub",
				product_price: "$79.99",
				product_star_rating: "4.7",
				product_num_ratings: "2200",
				sales_volume: "4K+ bought in past month",
				delivery: "Free delivery by Monday",
				product_url: "https://amazon.com/smart-speaker",
				is_best_seller: true,
			},
		],
		totalProducts: 5,
	},
	{
		category: "televisio",
		displayName: "Televisions",
		products: [
			{
				asin: "B0G1234567",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "55-inch 4K Smart TV",
				product_byline: "by VisionTech",
				product_price: "$499.99",
				product_original_price: "$599.99",
				product_star_rating: "4.8",
				product_num_ratings: "6000",
				sales_volume: "8K+ bought in past month",
				delivery: "Free delivery by Tomorrow",
				product_url: "https://amazon.com/4k-smart-tv",
				is_best_seller: true,
				is_prime: true,
			},
			{
				asin: "B0G1234568",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "Portable Mini Projector",
				product_byline: "by CinemaGo",
				product_price: "$150.00",
				product_star_rating: "4.5",
				product_num_ratings: "1000",
				delivery: "Free delivery by Saturday",
				product_url: "https://amazon.com/mini-projector",
				is_prime: true,
			},
			{
				asin: "B0G1234569",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "75-inch QLED Ultra HD TV",
				product_byline: "by QuantumView",
				product_price: "$1499.00",
				product_original_price: "$1799.00",
				product_star_rating: "4.9",
				product_num_ratings: "1200",
				delivery: "Free delivery by Friday",
				product_url: "https://amazon.com/qled-tv",
				is_amazon_choice: true,
				is_prime: true,
			},
			{
				asin: "B0G1234570",
				product_photo: "/placeholder.svg?height=200&width=200",
				product_title: "High-Fidelity Soundbar",
				product_byline: "by AudioBlast",
				product_price: "$199.99",
				product_star_rating: "4.6",
				product_num_ratings: "2000",
				sales_volume: "3K+ bought in past month",
				delivery: "Free delivery by Sunday",
				product_url: "https://amazon.com/soundbar",
			},
		],
		totalProducts: 4,
	},
];

export default function AdvertisementPage() {
	return (
        <>
        <NavCarRental/>
		<div className="py-8 px-5 md:px-10">
			<div className="mt-6 relative border border-red-950 h-[500px] flex flex-col items-center">
				<Carousel className="w-full">
					<CarouselContent>
						<CarouselItem>Enjoy your dream vacation</CarouselItem>
						<CarouselItem>
							plan and book our perfect with expert advice
						</CarouselItem>
						<CarouselItem>travel tips</CarouselItem>
						<CarouselItem>
							destinaton information and inspiration from us
						</CarouselItem>
					</CarouselContent>
				</Carousel>
			</div>

			<div className="space-y-8 mt-4">
				{mockCategories.map((categoryData) => (
					<ProductRow
						key={categoryData.category}
						categoryName={categoryData.displayName}
						products={categoryData.products}
					/>
				))}
			</div>
		</div>
        <Footer/>
        </>
	);
}
