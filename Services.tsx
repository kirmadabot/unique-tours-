import { Service, Destination, Package, Testimonial, FAQItem, GalleryItem } from "./types";

export const SERVICES_DATA: Service[] = [
  {
    id: "flights",
    title: "Flight Booking",
    description: "Domestic and international flight ticketing at highly competitive rates, with instant seat selection, flight updates, and easy rescheduling.",
    iconName: "Plane",
    badge: "Best Fare Guarantee"
  },
  {
    id: "hotels",
    title: "Hotel Reservations",
    description: "Handpicked premium accommodations worldwide, from cozy budget hotels to 5-star luxury resorts, with exclusive partner discounts.",
    iconName: "Hotel"
  },
  {
    id: "bus",
    title: "Bus Booking",
    description: "Reliable intercity bus ticket bookings with sleeper, semi-sleeper, AC, and luxury multi-axle coaches connecting major hubs.",
    iconName: "Bus"
  },
  {
    id: "trains",
    title: "Train Tickets",
    description: "Authorised IRCTC train ticket bookings, assisting with seating options, Tatkal booking help, and waitlist tracking.",
    iconName: "Train"
  },
  {
    id: "rentals",
    title: "Car Rentals",
    description: "Comfortable sedans, spacious SUVs (Innova, Ertiga), and luxury coaches for outstation trips, airport transfers, and local Bidar sightseeing.",
    iconName: "Car"
  },
  {
    id: "domestic",
    title: "Domestic Tours",
    description: "Tailored leisure and pilgrimage tour packages across India, covering Kerala, Kashmir, Himachal Pradesh, Ooty, Coorg, and more.",
    iconName: "Compass",
    badge: "Most Popular"
  },
  {
    id: "intl",
    title: "International Tours",
    description: "All-inclusive overseas vacation planning to Dubai, Thailand, Bali, Singapore, Maldives, Europe, and South East Asia.",
    iconName: "Globe"
  },
  {
    id: "visa",
    title: "Visa Assistance",
    description: "Complete documentation guidance, visa form submission, slot booking, and interview coaching for a stress-free travel application.",
    iconName: "FileCheck"
  }
];

export const DESTINATIONS_DATA: Destination[] = [
  {
    id: "goa",
    name: "Goa",
    region: "domestic",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    duration: "3 Nights / 4 Days",
    priceStarts: "₹8,499",
    highlights: ["Baga & Calangute Beach", "Mandovi River Cruise", "Dudhsagar Waterfalls", "Old Goa Churches"],
    description: "An iconic escape filled with scenic beaches, rich Portuguese history, vibrant night markets, and thrilling watersports."
  },
  {
    id: "kashmir",
    name: "Kashmir",
    region: "domestic",
    image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80",
    duration: "5 Nights / 6 Days",
    priceStarts: "₹19,999",
    highlights: ["Shikara Ride in Dal Lake", "Gulmarg Gondola Ride", "Pahalgam Valley", "Srinagar Mughal Gardens"],
    description: "Known as 'Paradise on Earth', offering snow-covered peaks, lush meadows, pristine lakes, and warm Kashmiri hospitality."
  },
  {
    id: "kerala",
    name: "Kerala",
    region: "domestic",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    duration: "4 Nights / 5 Days",
    priceStarts: "₹14,499",
    highlights: ["Munnar Tea Plantations", "Alleppey Houseboat Stay", "Thekkady Wildlife Sanctuary", "Kochi Fort"],
    description: "A tranquil sanctuary famous for its emerald backwaters, rolling hills of tea, ayurvedic wellness, and tropical spice gardens."
  },
  {
    id: "manali",
    name: "Manali & Shimla",
    region: "domestic",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80",
    duration: "5 Nights / 6 Days",
    priceStarts: "₹12,999",
    highlights: ["Solang Valley Adventure", "Rohtang Pass Snow View", "Hadimba Temple", "Mall Road Shopping"],
    description: "A majestic mountain getaway perfect for adventure seekers, paragliding, river rafting, and breathtaking valley vistas."
  },
  {
    id: "andaman",
    name: "Andaman Islands",
    region: "domestic",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
    duration: "4 Nights / 5 Days",
    priceStarts: "₹18,500",
    highlights: ["Radhanagar Beach Havelock", "Cellular Jail Sound & Light", "Coral Reef Snorkeling", "Neil Island"],
    description: "Exotic white-sand beaches, crystal clear waters, rich historical landmarks, and world-class scuba diving spots."
  },
  {
    id: "dubai",
    name: "Dubai",
    region: "international",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    duration: "4 Nights / 5 Days",
    priceStarts: "₹45,000",
    highlights: ["Burj Khalifa Observation Deck", "Desert Safari with BBQ", "Dubai Mall & Fountain Show", "Future Museum"],
    description: "A futuristic oasis blending ultra-modern architecture, luxury shopping, thrilling desert safaris, and pristine beaches."
  },
  {
    id: "bali",
    name: "Bali",
    region: "international",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    duration: "5 Nights / 6 Days",
    priceStarts: "₹38,000",
    highlights: ["Ubud Sacred Monkey Forest", "Uluwatu Sunset Temple", "Nusa Penida Day Tour", "Kuta Beach Surfing"],
    description: "An enchanting island of volcanic mountains, ancient spiritual temples, lush rice terraces, and vibrant coral reefs."
  },
  {
    id: "thailand",
    name: "Thailand",
    region: "international",
    image: "https://images.unsplash.com/photo-1528181304800-2f1258bb9ffd?auto=format&fit=crop&w=800&q=80",
    duration: "4 Nights / 5 Days",
    priceStarts: "₹29,999",
    highlights: ["Bangkok Buddhist Temples", "Coral Island Speedboat Tour", "Phuket Phi Phi Islands", "Thai Street Food Safari"],
    description: "Known as the 'Land of Smiles', featuring bustling cities, vibrant street life, majestic temples, and tropical beaches."
  },
  {
    id: "singapore",
    name: "Singapore",
    region: "international",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80",
    duration: "4 Nights / 5 Days",
    priceStarts: "₹52,000",
    highlights: ["Gardens by the Bay", "Sentosa Island Cable Car", "Universal Studios", "Marina Bay Sands SkyPark"],
    description: "A clean, modern garden-city filled with futuristic attractions, diverse culinary hubs, and luxury entertainment complexes."
  },
  {
    id: "maldives",
    name: "Maldives",
    region: "international",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    duration: "3 Nights / 4 Days",
    priceStarts: "₹65,000",
    highlights: ["Overwater Villa Stay", "Snorkeling with Sea Turtles", "Private Sunset Dinner Cruise", "Ayurvedic Spa"],
    description: "The ultimate tropical indulgence with private island resorts, overwater villas, romantic sandbanks, and infinite blue horizons."
  }
];

export const PACKAGES_DATA: Package[] = [
  // Family
  {
    id: "fam-kerala",
    name: "Classic Kerala Family Escape",
    category: "family",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    duration: "5 Nights / 6 Days",
    priceStarts: "₹18,500/person",
    route: "Kochi - Munnar - Thekkady - Alleppey Houseboat",
    features: ["Private AC Innova Cab", "Kids Stay Free under 5", "Munnar Spice Tour", "Daily Breakfast & Dinner included"]
  },
  {
    id: "fam-himachal",
    name: "Himachal Family Snow Wonders",
    category: "family",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    duration: "6 Nights / 7 Days",
    priceStarts: "₹21,000/person",
    route: "Delhi - Shimla - Manali - Solang Valley - Delhi",
    features: ["Premium hotels with valley view", "Snow suit rental included", "Apple orchards stroll", "Local Himachali guide"]
  },
  // Honeymoon
  {
    id: "honeymoon-maldives",
    name: "Maldives Ultra-Luxury Romance",
    category: "luxury",
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80",
    duration: "3 Nights / 4 Days",
    priceStarts: "₹85,000/person",
    route: "Male - Private Island Overwater Bungalow - Male",
    features: ["All-inclusive premium meals & drinks", "Speedboat transfers", "Honeymoon bed decoration & fruit platter", "Free couples massage"]
  },
  {
    id: "honeymoon-bali",
    name: "Tropical Bali Romantic Rendezvous",
    category: "honeymoon",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80",
    duration: "5 Nights / 6 Days",
    priceStarts: "₹39,500/person",
    route: "Ubud Private Pool Villa - Seminyak Beach Front Resort",
    features: ["Floating breakfast in private pool", "Bali swing photo session", "Uluwatu Sunset tour with Kecak dance", "Candlelight dinner on the beach"]
  },
  // Pilgrimage
  {
    id: "pilgrim-chardham",
    name: "Sacred Char Dham Yatra (Ex-Dehradun)",
    category: "pilgrimage",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0db?auto=format&fit=crop&w=800&q=80",
    duration: "11 Nights / 12 Days",
    priceStarts: "₹38,000/person",
    route: "Yamunotri - Gangotri - Kedarnath - Badrinath",
    features: ["Pure vegetarian meals (Sattvik)", "Helicopter booking assistance (Kedarnath)", "Experienced local pandits for pujas", "Doctors-on-call setup"]
  },
  {
    id: "pilgrim-jyotirlinga",
    name: "Maharashtra Pancha Jyotirlinga Tour",
    category: "pilgrimage",
    image: "https://images.unsplash.com/photo-1608958416734-7a2e5fe6e3cf?auto=format&fit=crop&w=800&q=80",
    duration: "5 Nights / 6 Days",
    priceStarts: "₹16,800/person",
    route: "Pune - Bhimashankar - Trimbakeshwar - Grishneshwar - Aundha - Parli",
    features: ["VIP Darshan pass assistance", "AC Tempo Traveller transport", "Clean, spiritual guest houses", "Comfortable travel pace for elders"]
  },
  // Adventure
  {
    id: "adv-ladakh",
    name: "Leh Ladakh Bike Expedition",
    category: "adventure",
    image: "https://images.unsplash.com/photo-1483168527879-c66136b56105?auto=format&fit=crop&w=800&q=80",
    duration: "7 Nights / 8 Days",
    priceStarts: "₹24,500/person",
    route: "Leh - Sham Valley - Nubra Valley - Pangong Lake - Leh",
    features: ["Royal Enfield 500cc/Himalayan Bike", "Support vehicle with oxygen cylinders & mechanic", "Inner Line Permit included", "Premium lakeside luxury camps"]
  },
  // International
  {
    id: "intl-europe",
    name: "Highlights of Europe Grandeur",
    category: "international",
    image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=800&q=80",
    duration: "8 Nights / 9 Days",
    priceStarts: "₹1,45,000/person",
    route: "Paris (France) - Brussels (Belgium) - Amsterdam (Netherlands) - Zurich (Switzerland)",
    features: ["Eiffel Tower 2nd Level Entry", "Seine River Cruise in Paris", "Schengen Visa guidance", "Indian dinners at restaurants daily"]
  },
  {
    id: "intl-singapore",
    name: "Singapore & Malaysia City Explorer",
    category: "international",
    image: "https://images.unsplash.com/photo-1542156822-6924d1a71aba?auto=format&fit=crop&w=800&q=80",
    duration: "5 Nights / 6 Days",
    priceStarts: "₹59,000/person",
    route: "Kuala Lumpur (2N) - Genting Highlands (1N) - Singapore (3N)",
    features: ["Batu Caves tour", "Universal Studios entry ticket", "Gardens by the bay double dome tickets", "Interstate luxury bus transfer"]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "rev1",
    name: "Mohammed Ibrahim",
    location: "Bidar",
    stars: 5,
    date: "1 Month Ago",
    comment: "Excellent service! We booked family flight tickets and hotel bookings to Kashmir through Unique Tours & Travels. Everything was seamless, the hotel selected in Srinagar was top-notch with a gorgeous valley view. Truly the best and most trustworthy travel agency in Bidar.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "rev2",
    name: "Shweta Kulkarni",
    location: "Bidar",
    stars: 5,
    date: "2 Weeks Ago",
    comment: "Extremely helpful and professional staff. I wanted to organize a group pilgrimage tour for my parents to Chardham. They customized everything perfectly, keeping the walking limits and comfort of senior citizens in mind. Highly recommend their personalized holiday planning services!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "rev3",
    name: "Vinay Patil",
    location: "Bidar",
    stars: 5,
    date: "3 Months Ago",
    comment: "I regularly book flights and hire cars from Unique Tours & Travels for corporate visits. They provide well-maintained neat cars and extremely polite drivers. Their pricing is transparent with no hidden charges. Very fast responses on WhatsApp also. 5 stars absolute deserve!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "rev4",
    name: "Aman Preet Singh",
    location: "Hyderabad / Bidar",
    stars: 5,
    date: "3 Days Ago",
    comment: "Highly efficient team. They assisted me with urgent flight bookings and hotel reservation in Goa. Excellent pricing and very prompt responses. Unique Tours is our go-to partner for all travels now.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&q=80"
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: "Where is Unique Tours & Travels located in Bidar?",
    answer: "We are centrally located in Bidar, Karnataka, near Megure Eye Care on KEB Road. You are welcome to visit our office for in-person consultation and customized holiday planning."
  },
  {
    question: "Do you assist with flight check-ins and hotel transfers?",
    answer: "Yes, we handle end-to-end travel services. When you book flights with us, we assist with web check-ins, meal/seat preferences, and arrange reliable airport hotel transfers so you travel with absolute confidence."
  },
  {
    question: "Can I customize the listed tour packages?",
    answer: "Absolutely! Every package is 100% customizable. You can adjust the duration, upgrade your hotels, add specific sightseeing attractions, or choose your preferred vehicle type to suit your personal schedule and budget."
  },
  {
    question: "What is your booking process and payment options?",
    answer: "To request a booking, you can submit an inquiry through our website, call us directly, or send us a message on WhatsApp. We accept Google Pay, PhonePe, Bank Transfers, and Cash at our office. A deposit is required to confirm bookings, with the balance payable before travel."
  },
  {
    question: "Do you provide urgent Tatkal train ticket bookings?",
    answer: "Yes, we provide authorized train ticketing services and guide you throughTatkal rules, waitlist predictions, and find the best routes connecting Bidar, Hyderabad, Bangalore, and other destinations."
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "g1",
    url: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80",
    caption: "Luxury Flights Boarding Setup",
    category: "transport"
  },
  {
    id: "g2",
    url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80",
    caption: "Premium Beachfront Resort Getaway",
    category: "beaches"
  },
  {
    id: "g3",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    caption: "Breath-taking Snowy Mountain Valleys",
    category: "mountains"
  },
  {
    id: "g4",
    url: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=600&q=80",
    caption: "Spiritual Heritage Pilgrimages",
    category: "heritage"
  },
  {
    id: "g5",
    url: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80",
    caption: "Smiling Happy Families Traveling",
    category: "happy-travelers"
  },
  {
    id: "g6",
    url: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80",
    caption: "Our Fleet of Comfortable SUVs & Sedans",
    category: "transport"
  }
];
