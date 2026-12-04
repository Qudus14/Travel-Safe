// Extended data for enhanced features

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  flightPrice: number;
  popular: boolean;
}

export interface Airline {
  id: string;
  name: string;
  logo: string;
  rating: number;
  destinations: number;
}

export interface CarRental {
  id: string;
  brand: string;
  model: string;
  year: number;
  type: string;
  seats: number;
  transmission: string;
  fuelType: string;
  pricePerDay: number;
  features: string[];
  image: string;
  available: boolean;
  rating: number;
}

export interface TravelTip {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

export const destinations: Destination[] = [
  {
    id: "dest-1",
    name: "Bali",
    country: "Indonesia",
    image:
      "https://images.unsplash.com/photo-1581229553379-4136ac065921?q=80&w=1080",
    description: "Tropical paradise with stunning beaches",
    flightPrice: 599,
    popular: true,
  },
  {
    id: "dest-2",
    name: "Swiss Alps",
    country: "Switzerland",
    image:
      "https://images.unsplash.com/photo-1713959989861-2425c95e9777?q=80&w=1080",
    description: "Breathtaking mountain landscapes",
    flightPrice: 799,
    popular: true,
  },
  {
    id: "dest-3",
    name: "New York City",
    country: "USA",
    image:
      "https://images.unsplash.com/photo-1513563326940-e76e4641069e?q=80&w=1080",
    description: "The city that never sleeps",
    flightPrice: 299,
    popular: true,
  },
  {
    id: "dest-4",
    name: "Tokyo",
    country: "Japan",
    // Real URL: Shinjuku/Tokyo night lights
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1080",
    description: "Modern metropolis meets tradition",
    flightPrice: 899,
    popular: true,
  },
  {
    id: "dest-5",
    name: "Paris",
    country: "France",
    // Real URL: Eiffel Tower at sunset
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1080",
    description: "City of lights and romance",
    flightPrice: 549,
    popular: true,
  },
  {
    id: "dest-6",
    name: "Dubai",
    country: "UAE",
    // Real URL: Burj Khalifa and Downtown Dubai
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1080",
    description: "Luxury and adventure combined",
    flightPrice: 699,
    popular: false,
  },
];

export const airlines: Airline[] = [
  {
    id: "airline-1",
    name: "Emirates",
    logo: "emirates airline logo",
    rating: 4.8,
    destinations: 150,
  },
  {
    id: "airline-2",
    name: "Singapore Airlines",
    logo: "singapore airlines logo",
    rating: 4.9,
    destinations: 130,
  },
  {
    id: "airline-3",
    name: "Qatar Airways",
    logo: "qatar airways logo",
    rating: 4.7,
    destinations: 160,
  },
  {
    id: "airline-4",
    name: "Lufthansa",
    logo: "lufthansa airline logo",
    rating: 4.6,
    destinations: 200,
  },
  {
    id: "airline-5",
    name: "British Airways",
    logo: "british airways logo",
    rating: 4.5,
    destinations: 180,
  },
  {
    id: "airline-6",
    name: "Air France",
    logo: "air france logo",
    rating: 4.6,
    destinations: 175,
  },
];

export const carRentals: CarRental[] = [
  {
    id: "car-1",
    brand: "Tesla",
    model: "Model 3",
    year: 2024,
    type: "Electric Sedan",
    seats: 5,
    transmission: "Automatic",
    fuelType: "Electric",
    pricePerDay: 120,
    features: [
      "Autopilot",
      "Premium Sound",
      "GPS",
      "Bluetooth",
      "USB Charging",
    ],
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=1080", // Real Tesla Link
    available: true,
    rating: 4.9,
  },
  {
    id: "car-2",
    brand: "BMW",
    model: "X5",
    year: 2024,
    type: "Luxury SUV",
    seats: 7,
    transmission: "Automatic",
    fuelType: "Hybrid",
    pricePerDay: 150,
    features: ["Leather Seats", "Panoramic Roof", "GPS", "Heated Seats", "4WD"],
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1080", // Real BMW Link
    available: true,
    rating: 4.8,
  },
  {
    id: "car-3",
    brand: "Mercedes-Benz",
    model: "E-Class",
    year: 2024,
    type: "Luxury Sedan",
    seats: 5,
    transmission: "Automatic",
    fuelType: "Diesel",
    pricePerDay: 130,
    features: [
      "Premium Interior",
      "GPS",
      "Bluetooth",
      "Sunroof",
      "Ambient Lighting",
    ],
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1080", // Real Mercedes Link
    available: true,
    rating: 4.7,
  },
  {
    id: "car-4",
    brand: "Toyota",
    model: "Camry",
    year: 2024,
    type: "Midsize Sedan",
    seats: 5,
    transmission: "Automatic",
    fuelType: "Hybrid",
    pricePerDay: 65,
    features: [
      "Backup Camera",
      "GPS",
      "Bluetooth",
      "USB Ports",
      "Cruise Control",
    ],
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=1080", // Real Toyota Link
    available: true,
    rating: 4.6,
  },
  {
    id: "car-5",
    brand: "Jeep",
    model: "Wrangler",
    year: 2024,
    type: "Off-Road SUV",
    seats: 5,
    transmission: "Manual",
    fuelType: "Gasoline",
    pricePerDay: 95,
    features: ["4WD", "Removable Top", "GPS", "Off-Road Tires", "Bluetooth"],
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1080", // Real Jeep Link
    available: true,
    rating: 4.8,
  },
  {
    id: "car-6",
    brand: "Audi",
    model: "A4",
    year: 2024,
    type: "Sport Sedan",
    seats: 5,
    transmission: "Automatic",
    fuelType: "Gasoline",
    pricePerDay: 110,
    features: [
      "Sport Mode",
      "GPS",
      "Premium Sound",
      "Leather Seats",
      "LED Lights",
    ],
    image:
      "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=1080", // Real Audi Link
    available: false,
    rating: 4.7,
  },
];

export const travelTips: TravelTip[] = [
  {
    id: "tip-1",
    title: "Beach Getaways",
    description: "Discover the world's most beautiful beaches",
    image: "tropical beach paradise palm",
    category: "Beach",
  },
  {
    id: "tip-2",
    title: "Mountain Adventures",
    description: "Explore breathtaking mountain destinations",
    image: "mountain hiking adventure",
    category: "Adventure",
  },
  {
    id: "tip-3",
    title: "City Breaks",
    description: "Urban exploration and cultural experiences",
    image: "city architecture modern",
    category: "City",
  },
  {
    id: "tip-4",
    title: "Wildlife Safaris",
    description: "Unforgettable wildlife encounters",
    image: "wildlife safari africa",
    category: "Nature",
  },
  {
    id: "tip-5",
    title: "Cultural Heritage",
    description: "Immerse in rich cultural traditions",
    image: "ancient temple culture",
    category: "Culture",
  },
];

export const popularHotels = [
  {
    id: "hotel-1",
    name: "Ocean Paradise Resort",
    location: "Maldives",
    rating: 4.9,
    price: 450,
    image:
      "https://images.unsplash.com/photo-1738407282253-979e31f45785?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHBvb2x8ZW58MXx8fHwxNzcxMzE5MTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    reviews: 2847,
  },
  {
    id: "hotel-2",
    name: "Alpine Luxury Lodge",
    location: "Swiss Alps",
    rating: 4.8,
    price: 380,
    image: "luxury mountain hotel alps",
    reviews: 1523,
  },
  {
    id: "hotel-3",
    name: "Metropolitan Suite Hotel",
    location: "New York",
    rating: 4.7,
    price: 320,
    image: "luxury hotel new york city",
    reviews: 3241,
  },
  {
    id: "hotel-4",
    name: "Ryokan Traditional Inn",
    location: "Tokyo",
    rating: 4.9,
    price: 280,
    image: "traditional japanese ryokan",
    reviews: 987,
  },
  {
    id: "hotel-5",
    name: "Parisian Boutique Hotel",
    location: "Paris",
    rating: 4.8,
    price: 340,
    image: "boutique hotel paris elegant",
    reviews: 2156,
  },
];

export const flightDestinationRoutes = {
  popular: [
    { from: "New York", to: "London", price: 599 },
    { from: "Los Angeles", to: "Tokyo", price: 899 },
    { from: "Dubai", to: "Singapore", price: 450 },
    { from: "Paris", to: "Rome", price: 199 },
    { from: "Sydney", to: "Bali", price: 350 },
  ],
  cheap: [
    { from: "Berlin", to: "Prague", price: 89 },
    { from: "Bangkok", to: "Hanoi", price: 75 },
    { from: "Miami", to: "Cancun", price: 120 },
    { from: "Madrid", to: "Barcelona", price: 65 },
    { from: "Dubai", to: "Cairo", price: 140 },
  ],
  direct: [
    { from: "London", to: "New York", price: 650 },
    { from: "Singapore", to: "Sydney", price: 550 },
    { from: "Tokyo", to: "Seoul", price: 280 },
    { from: "Dubai", to: "Mumbai", price: 320 },
    { from: "Paris", to: "Dubai", price: 420 },
  ],
};
