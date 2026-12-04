// Mock data for stays, flights, taxis, and attractions

export interface Stay {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  image: string;
  amenities: string[];
  available: boolean;
  description: string;
  rooms: number;
}

export interface Flight {
  id: string;
  airline: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  stops: number;
  available: boolean;
  class: string;
  flightNumber: string;
}

export interface Taxi {
  id: string;
  vehicleType: string;
  driver: string;
  rating: number;
  price: number;
  capacity: number;
  available: boolean;
  features: string[];
  estimatedTime: string;
  image: string;
}

export interface Attraction {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  price: number;
  image: string;
  category: string;
  duration: string;
  available: boolean;
  description: string;
  highlights: string[];
}

export const stays: Stay[] = [
  {
    id: "stay-1",
    name: "Luxury Ocean View Resort",
    location: "Malibu, California",
    rating: 4.8,
    reviews: 342,
    price: 299,
    image: "luxury hotel oceanview",
    amenities: ["Pool", "Spa", "Restaurant", "WiFi", "Gym", "Beach Access"],
    available: true,
    description:
      "Experience luxury at its finest with breathtaking ocean views, world-class amenities, and exceptional service.",
    rooms: 12,
  },
  {
    id: "stay-2",
    name: "Downtown Business Hotel",
    location: "New York, NY",
    rating: 4.5,
    reviews: 521,
    price: 189,
    image: "modern business hotel downtown",
    amenities: ["WiFi", "Gym", "Restaurant", "Meeting Rooms"],
    available: true,
    description:
      "Perfect for business travelers in the heart of the city with easy access to major attractions.",
    rooms: 8,
  },
  {
    id: "stay-3",
    name: "Mountain Retreat Cabin",
    location: "Aspen, Colorado",
    rating: 4.9,
    reviews: 198,
    price: 349,
    image: "cozy mountain cabin snow",
    amenities: ["Fireplace", "Kitchen", "Hot Tub", "Mountain View"],
    available: true,
    description:
      "Escape to the mountains in this cozy retreat with stunning views and modern amenities.",
    rooms: 4,
  },
  {
    id: "stay-4",
    name: "Boutique City Center Hotel",
    location: "Paris, France",
    rating: 4.7,
    reviews: 687,
    price: 259,
    image: "boutique hotel paris elegant",
    amenities: ["WiFi", "Restaurant", "Bar", "Concierge"],
    available: false,
    description:
      "Charming boutique hotel in the heart of Paris with classic French elegance.",
    rooms: 6,
  },
];

export const flights: Flight[] = [
  {
    id: "flight-1",
    airline: "SkyWings Airlines",
    from: "New York (JFK)",
    to: "London (LHR)",
    departure: "10:30 AM",
    arrival: "10:45 PM",
    duration: "7h 15m",
    price: 599,
    stops: 0,
    available: true,
    class: "Economy",
    flightNumber: "SW4521",
  },
  {
    id: "flight-2",
    airline: "Global Airways",
    from: "Los Angeles (LAX)",
    to: "Tokyo (NRT)",
    departure: "1:15 PM",
    arrival: "5:30 PM +1",
    duration: "11h 15m",
    price: 899,
    stops: 0,
    available: true,
    class: "Business",
    flightNumber: "GA7832",
  },
  {
    id: "flight-3",
    airline: "Continental Express",
    from: "Chicago (ORD)",
    to: "Paris (CDG)",
    departure: "8:00 PM",
    arrival: "10:30 AM +1",
    duration: "8h 30m",
    price: 549,
    stops: 1,
    available: true,
    class: "Economy",
    flightNumber: "CE2341",
  },
  {
    id: "flight-4",
    airline: "Pacific Airlines",
    from: "San Francisco (SFO)",
    to: "Sydney (SYD)",
    departure: "11:00 PM",
    arrival: "9:30 AM +2",
    duration: "14h 30m",
    price: 1299,
    stops: 0,
    available: false,
    class: "Premium Economy",
    flightNumber: "PA9654",
  },
];

export const taxis: Taxi[] = [
  {
    id: "taxi-1",
    vehicleType: "Sedan",
    driver: "John Miller",
    rating: 4.8,
    price: 45,
    capacity: 4,
    available: true,
    features: ["AC", "WiFi", "Water Bottles", "Phone Charger"],
    estimatedTime: "5 mins",
    image: "black sedan car",
  },
  {
    id: "taxi-2",
    vehicleType: "SUV",
    driver: "Sarah Johnson",
    rating: 4.9,
    price: 65,
    capacity: 6,
    available: true,
    features: ["AC", "WiFi", "Large Trunk", "Child Seats", "Premium Sound"],
    estimatedTime: "8 mins",
    image: "luxury suv black",
  },
  {
    id: "taxi-3",
    vehicleType: "Luxury Sedan",
    driver: "Michael Chen",
    rating: 5.0,
    price: 95,
    capacity: 4,
    available: true,
    features: ["AC", "WiFi", "Premium Interior", "Refreshments", "Newspapers"],
    estimatedTime: "12 mins",
    image: "luxury sedan premium",
  },
  {
    id: "taxi-4",
    vehicleType: "Minivan",
    driver: "Emma Wilson",
    rating: 4.7,
    price: 75,
    capacity: 8,
    available: false,
    features: ["AC", "WiFi", "Extra Luggage Space", "Child Seats"],
    estimatedTime: "15 mins",
    image: "minivan family",
  },
];

export const attractions: Attraction[] = [
  {
    id: "attraction-1",
    name: "Grand Museum Tour",
    location: "New York, NY",
    rating: 4.9,
    reviews: 1234,
    price: 45,
    // Real URL: Modern Museum Interior
    image:
      "https://images.unsplash.com/photo-1566054752221-4206ba700c8a?q=80&w=1080",
    category: "Museum",
    duration: "3 hours",
    available: true,
    description:
      "Explore world-renowned art collections with an expert guide through centuries of masterpieces.",
    highlights: [
      "Expert Guide",
      "Skip-the-Line Access",
      "Audio Guide Included",
    ],
  },
  {
    id: "attraction-2",
    name: "City Bike Adventure",
    location: "San Francisco, CA",
    rating: 4.7,
    reviews: 876,
    price: 35,
    // Real URL: San Francisco Golden Gate Bike
    image:
      "https://images.unsplash.com/photo-1505245208761-ba47250f368c?q=80&w=1080",
    category: "Outdoor Activity",
    duration: "2.5 hours",
    available: true,
    description:
      "Discover the city's best sights on a guided bike tour including the Golden Gate Bridge.",
    highlights: ["Bike & Helmet Included", "Small Groups", "Photo Stops"],
  },
  {
    id: "attraction-3",
    name: "Historic Walking Tour",
    location: "Boston, MA",
    rating: 4.8,
    reviews: 654,
    price: 29,
    // Real URL: Historic brick street/Boston style
    image:
      "https://images.unsplash.com/photo-1510151172157-0402e862080a?q=80&w=1080",
    category: "Cultural",
    duration: "2 hours",
    available: true,
    description:
      "Walk through history on the Freedom Trail with engaging stories from the American Revolution.",
    highlights: ["Licensed Guide", "Historic Sites", "Group Photos"],
  },
  {
    id: "attraction-4",
    name: "Sunset Cruise Experience",
    location: "Miami, FL",
    rating: 5.0,
    reviews: 432,
    price: 89,
    // Real URL: Sunset on a boat/ocean
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1080",
    category: "Water Activity",
    duration: "3 hours",
    available: false,
    description:
      "Sail into the sunset with champagne, hors d'oeuvres, and breathtaking views of the Miami skyline.",
    highlights: ["Drinks Included", "Live Music", "Dinner Option"],
  },
];
