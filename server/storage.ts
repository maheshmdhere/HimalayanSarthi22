import {
  users,
  tourPackages,
  cabServices,
  inquiries,
  type User,
  type InsertUser,
  type TourPackage,
  type InsertTourPackage,
  type CabService,
  type InsertCabService,
  type Inquiry,
  type InsertInquiry,
} from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getTourPackages(): Promise<TourPackage[]>;
  getTourPackagesByCategory(category: string): Promise<TourPackage[]>;
  getTourPackage(id: number): Promise<TourPackage | undefined>;
  createTourPackage(tourPackage: InsertTourPackage): Promise<TourPackage>;

  getCabServices(): Promise<CabService[]>;
  getCabService(id: number): Promise<CabService | undefined>;
  createCabService(cabService: InsertCabService): Promise<CabService>;

  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  getInquiries(): Promise<Inquiry[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private tourPackages: Map<number, TourPackage>;
  private cabServices: Map<number, CabService>;
  private inquiries: Map<number, Inquiry>;
  private currentUserId: number;
  private currentPackageId: number;
  private currentCabId: number;
  private currentInquiryId: number;

  constructor() {
    this.users = new Map();
    this.tourPackages = new Map();
    this.cabServices = new Map();
    this.inquiries = new Map();
    this.currentUserId = 1;
    this.currentPackageId = 1;
    this.currentCabId = 1;
    this.currentInquiryId = 1;

    this.initializeData();
  }

  private initializeData() {
    // Initialize tour packages
    const packages: Omit<TourPackage, "id" | "createdAt">[] = [
      // Himachal Pradesh Packages
      {
        title: "Shimla Manali Paradise",
        category: "himachal",
        description:
          "Experience the best of Himachal Pradesh with this comprehensive tour covering the colonial charm of Shimla and the adventure hub of Manali.",
        duration: "6 Days / 5 Nights",
        price: 18999,
        originalPrice: 24999,
        rating: "4.8",
        reviewCount: 124,
        imageUrl:
          "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Shimla", "Manali", "Solang Valley", "Rohtang Pass"],
        inclusions: [
          "Accommodation",
          "Daily Breakfast",
          "Transportation",
          "Sightseeing",
          "Local Guide",
        ],
        exclusions: [
          "Lunch & Dinner",
          "Personal Expenses",
          "Adventure Activities",
          "Travel Insurance",
        ],
        itinerary: [
          "Day 1: Arrival in Shimla, Mall Road exploration",
          "Day 2: Shimla local sightseeing - Jakhu Temple, Ridge",
          "Day 3: Shimla to Manali via Kullu Valley",
          "Day 4: Manali local tour - Hadimba Temple, Vashisht",
          "Day 5: Solang Valley adventure activities",
          "Day 6: Departure from Manali",
        ],
        isPopular: true,
      },
      {
        title: "Dharamshala Dalhousie Explorer",
        category: "himachal",
        description:
          "Discover the spiritual essence and colonial beauty of Dharamshala and Dalhousie with breathtaking mountain views.",
        duration: "6 Days / 5 Nights",
        price: 17999,
        originalPrice: 22999,
        rating: "4.6",
        reviewCount: 98,
        imageUrl:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Dharamshala", "McLeod Ganj", "Dalhousie", "Khajjiar"],
        inclusions: [
          "Hotel Stay",
          "Breakfast",
          "Cab Service",
          "Guide",
          "Monastery Visit",
        ],
        exclusions: ["Meals (L&D)", "Personal Shopping", "Tips", "Insurance"],
        itinerary: [
          "Day 1: Arrival in Dharamshala",
          "Day 2: McLeod Ganj - Dalai Lama Temple",
          "Day 3: Dharamshala to Dalhousie",
          "Day 4: Dalhousie sightseeing",
          "Day 5: Khajjiar - Mini Switzerland",
          "Day 6: Departure",
        ],
        isPopular: false,
      },
      {
        title: "Kasol Tosh Hippie Trail",
        category: "himachal",
        description:
          "Experience the bohemian culture of Parvati Valley with visits to Kasol, Tosh, and Malana villages.",
        duration: "5 Days / 4 Nights",
        price: 14999,
        originalPrice: 19999,
        rating: "4.7",
        reviewCount: 156,
        imageUrl:
          "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Kasol", "Tosh", "Malana", "Chalal"],
        inclusions: [
          "Guesthouse Stay",
          "Breakfast",
          "Transportation",
          "Trekking Guide",
        ],
        exclusions: ["Lunch & Dinner", "Personal Expenses", "Tips"],
        itinerary: [
          "Day 1: Delhi to Kasol",
          "Day 2: Kasol to Tosh village",
          "Day 3: Tosh to Malana trek",
          "Day 4: Malana to Chalal",
          "Day 5: Return to Delhi",
        ],
        isPopular: true,
      },
      {
        title: "Spiti Valley Adventure",
        category: "himachal",
        description:
          "Explore the remote and pristine Spiti Valley with its ancient monasteries and stunning landscapes.",
        duration: "8 Days / 7 Nights",
        price: 32999,
        originalPrice: 39999,
        rating: "4.9",
        reviewCount: 67,
        imageUrl:
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Kaza", "Key Monastery", "Tabo", "Pin Valley"],
        inclusions: [
          "Accommodation",
          "All Meals",
          "Transportation",
          "Permits",
          "Guide",
        ],
        exclusions: ["Personal Expenses", "Medical Kit", "Travel Insurance"],
        itinerary: [
          "Day 1-2: Delhi to Kaza via Shimla",
          "Day 3: Kaza local sightseeing",
          "Day 4: Key Monastery and Kibber",
          "Day 5: Tabo ancient monastery",
          "Day 6: Pin Valley National Park",
          "Day 7-8: Return journey to Delhi",
        ],
        isPopular: false,
      },
      {
        title: "Kinnaur Kailash Circuit",
        category: "himachal",
        description:
          "Sacred journey through Kinnaur district with views of Kailash peaks and ancient temples.",
        duration: "7 Days / 6 Nights",
        price: 25999,
        originalPrice: 31999,
        rating: "4.5",
        reviewCount: 89,
        imageUrl:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Kalpa", "Sangla", "Chitkul", "Reckong Peo"],
        inclusions: ["Hotel Stay", "All Meals", "Transportation", "Permits"],
        exclusions: ["Personal Expenses", "Tips", "Travel Insurance"],
        itinerary: [
          "Day 1: Delhi to Shimla",
          "Day 2: Shimla to Kalpa",
          "Day 3: Kalpa to Sangla",
          "Day 4: Sangla to Chitkul",
          "Day 5: Chitkul sightseeing",
          "Day 6: Return to Shimla",
          "Day 7: Shimla to Delhi",
        ],
        isPopular: false,
      },
      {
        title: "Bir Billing Paragliding Special",
        category: "himachal",
        description:
          "Adventure package focused on paragliding at Bir Billing, world's second-highest paragliding site.",
        duration: "4 Days / 3 Nights",
        price: 12999,
        originalPrice: 16999,
        rating: "4.8",
        reviewCount: 203,
        imageUrl:
          "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Bir", "Billing", "Dharamkot"],
        inclusions: [
          "Accommodation",
          "Breakfast",
          "Paragliding",
          "Transportation",
        ],
        exclusions: [
          "Lunch & Dinner",
          "Personal Expenses",
          "Additional Activities",
        ],
        itinerary: [
          "Day 1: Arrival at Bir",
          "Day 2: Paragliding at Billing",
          "Day 3: Bir monastery tour",
          "Day 4: Departure",
        ],
        isPopular: true,
      },
      {
        title: "Chamba Bharmour Heritage",
        category: "himachal",
        description:
          "Explore the ancient heritage of Chamba and Bharmour with their historic temples and traditional culture.",
        duration: "5 Days / 4 Nights",
        price: 16999,
        originalPrice: 21999,
        rating: "4.4",
        reviewCount: 45,
        imageUrl:
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Chamba", "Bharmour", "Manimahesh"],
        inclusions: [
          "Heritage Hotel Stay",
          "All Meals",
          "Guide",
          "Transportation",
        ],
        exclusions: ["Personal Expenses", "Tips", "Travel Insurance"],
        itinerary: [
          "Day 1: Arrival in Chamba",
          "Day 2: Chamba heritage walk",
          "Day 3: Chamba to Bharmour",
          "Day 4: Manimahesh Lake trek",
          "Day 5: Return journey",
        ],
        isPopular: false,
      },
      {
        title: "Kullu Manikaran Spiritual",
        category: "himachal",
        description:
          "Spiritual journey through Kullu Valley including the holy hot springs of Manikaran Sahib.",
        duration: "4 Days / 3 Nights",
        price: 13999,
        originalPrice: 17999,
        rating: "4.6",
        reviewCount: 112,
        imageUrl:
          "https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Kullu", "Manikaran", "Kasol", "Malana"],
        inclusions: [
          "Hotel Stay",
          "Breakfast",
          "Transportation",
          "Gurudwara Visit",
        ],
        exclusions: ["Lunch & Dinner", "Personal Donations", "Shopping"],
        itinerary: [
          "Day 1: Arrival in Kullu",
          "Day 2: Kullu to Manikaran",
          "Day 3: Manikaran to Kasol",
          "Day 4: Return to Delhi",
        ],
        isPopular: false,
      },

      // Kashmir Packages
      {
        title: "Kashmir Valley Delight",
        category: "kashmir",
        description:
          "Experience the paradise on earth with stays in houseboats, gardens, and pristine lakes of Kashmir.",
        duration: "7 Days / 6 Nights",
        price: 24999,
        originalPrice: 32999,
        rating: "4.9",
        reviewCount: 89,
        imageUrl:
          "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg"],
        inclusions: [
          "Houseboat Stay",
          "Hotel Accommodation",
          "All Meals",
          "Shikara Ride",
          "Transportation",
        ],
        exclusions: [
          "Flight Tickets",
          "Personal Expenses",
          "Tips",
          "Travel Insurance",
        ],
        itinerary: [
          "Day 1: Arrival in Srinagar, Dal Lake",
          "Day 2: Srinagar gardens tour",
          "Day 3: Srinagar to Gulmarg",
          "Day 4: Gulmarg Gondola, Pahalgam",
          "Day 5: Pahalgam valley exploration",
          "Day 6: Sonamarg day trip",
          "Day 7: Departure from Srinagar",
        ],
        isPopular: true,
      },
      {
        title: "Gulmarg Adventure Special",
        category: "kashmir",
        description:
          "Winter sports and adventure activities in the skiing capital of India with gondola rides and snow activities.",
        duration: "5 Days / 4 Nights",
        price: 21999,
        originalPrice: 28999,
        rating: "4.8",
        reviewCount: 67,
        imageUrl:
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Gulmarg", "Tangmarg", "Alpather Lake"],
        inclusions: [
          "Hotel Stay",
          "Breakfast",
          "Gondola Ride",
          "Skiing Equipment",
          "Guide",
        ],
        exclusions: [
          "Lunch & Dinner",
          "Personal Gear",
          "Additional Activities",
        ],
        itinerary: [
          "Day 1: Arrival in Gulmarg",
          "Day 2: Gondola Phase 1 & 2",
          "Day 3: Skiing lessons",
          "Day 4: Alpather Lake trek",
          "Day 5: Departure",
        ],
        isPopular: true,
      },
      {
        title: "Leh Ladakh Kashmir Combo",
        category: "kashmir",
        description:
          "Combined tour of Kashmir and Ladakh covering the best of both regions in one comprehensive package.",
        duration: "10 Days / 9 Nights",
        price: 45999,
        originalPrice: 55999,
        rating: "4.7",
        reviewCount: 134,
        imageUrl:
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Srinagar", "Leh", "Nubra Valley", "Pangong Lake"],
        inclusions: [
          "Accommodation",
          "All Meals",
          "Transportation",
          "Permits",
          "Oxygen Cylinder",
        ],
        exclusions: ["Flight Tickets", "Personal Expenses", "Travel Insurance"],
        itinerary: [
          "Day 1-3: Kashmir Valley tour",
          "Day 4: Srinagar to Leh",
          "Day 5-6: Leh acclimatization",
          "Day 7: Nubra Valley",
          "Day 8: Pangong Lake",
          "Day 9: Leh local sightseeing",
          "Day 10: Departure",
        ],
        isPopular: false,
      },
      {
        title: "Amarnath Yatra Kashmir",
        category: "kashmir",
        description:
          "Sacred pilgrimage to Amarnath Cave combined with Kashmir sightseeing for a spiritual journey.",
        duration: "8 Days / 7 Nights",
        price: 35999,
        originalPrice: 42999,
        rating: "4.6",
        reviewCount: 78,
        imageUrl:
          "https://images.unsplash.com/photo-1587474260584-136574528ed5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Srinagar", "Pahalgam", "Amarnath Cave", "Baltal"],
        inclusions: [
          "Accommodation",
          "All Meals",
          "Yatra Registration",
          "Transportation",
          "Guide",
        ],
        exclusions: ["Personal Expenses", "Medical Kit", "Helicopter Ride"],
        itinerary: [
          "Day 1: Arrival in Srinagar",
          "Day 2: Srinagar to Pahalgam",
          "Day 3-4: Amarnath Yatra",
          "Day 5: Return to Srinagar",
          "Day 6: Gulmarg day trip",
          "Day 7: Srinagar sightseeing",
          "Day 8: Departure",
        ],
        isPopular: false,
      },
      {
        title: "Kashmir Honeymoon Package",
        category: "kashmir",
        description:
          "Romantic getaway for couples with luxury houseboats, candlelight dinners, and private shikara rides.",
        duration: "6 Days / 5 Nights",
        price: 29999,
        originalPrice: 38999,
        rating: "4.9",
        reviewCount: 156,
        imageUrl:
          "https://images.unsplash.com/photo-1583979302179-64b8b783abce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Srinagar", "Gulmarg", "Pahalgam"],
        inclusions: [
          "Luxury Houseboat",
          "Candlelight Dinner",
          "Private Shikara",
          "Room Decoration",
        ],
        exclusions: [
          "Flight Tickets",
          "Personal Shopping",
          "Additional Activities",
        ],
        itinerary: [
          "Day 1: Romantic arrival in Srinagar",
          "Day 2: Private Dal Lake experience",
          "Day 3: Gulmarg gondola for two",
          "Day 4: Pahalgam valley romance",
          "Day 5: Srinagar gardens tour",
          "Day 6: Sweet departure",
        ],
        isPopular: true,
      },
      {
        title: "Kashmir Tulip Festival",
        category: "kashmir",
        description:
          "Special spring tour during the famous tulip festival at Indira Gandhi Memorial Tulip Garden.",
        duration: "5 Days / 4 Nights",
        price: 22999,
        originalPrice: 29999,
        rating: "4.8",
        reviewCount: 92,
        imageUrl:
          "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Srinagar", "Tulip Garden", "Cheshmashahi"],
        inclusions: [
          "Hotel Stay",
          "Festival Entry",
          "Garden Tour",
          "Transportation",
        ],
        exclusions: ["Meals", "Personal Expenses", "Photography Charges"],
        itinerary: [
          "Day 1: Arrival and Dal Lake",
          "Day 2: Tulip Garden festival",
          "Day 3: Mughal Gardens tour",
          "Day 4: Gulmarg day trip",
          "Day 5: Departure",
        ],
        isPopular: false,
      },
      {
        title: "Kashmir Winter Wonderland",
        category: "kashmir",
        description:
          "Experience Kashmir in winter with snow activities, traditional Kangri warming, and winter sports.",
        duration: "6 Days / 5 Nights",
        price: 26999,
        originalPrice: 34999,
        rating: "4.5",
        reviewCount: 73,
        imageUrl:
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Srinagar", "Gulmarg", "Dachigam"],
        inclusions: [
          "Heated Accommodation",
          "Winter Gear",
          "Snow Activities",
          "Kangri Experience",
        ],
        exclusions: [
          "Heavy Winter Clothing",
          "Personal Expenses",
          "Medical Kit",
        ],
        itinerary: [
          "Day 1: Winter arrival in Srinagar",
          "Day 2: Frozen Dal Lake experience",
          "Day 3: Gulmarg snow activities",
          "Day 4: Winter wildlife at Dachigam",
          "Day 5: Traditional winter culture",
          "Day 6: Departure",
        ],
        isPopular: false,
      },

      // Uttarakhand Packages
      {
        title: "Rishikesh Haridwar Spiritual",
        category: "uttarakhand",
        description:
          "Sacred journey to the yoga capital and holy city with Ganga Aarti, adventure sports, and spiritual experiences.",
        duration: "5 Days / 4 Nights",
        price: 15999,
        originalPrice: 21999,
        rating: "4.7",
        reviewCount: 156,
        imageUrl:
          "https://images.unsplash.com/photo-1544946503-7ea5657e2c20?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Rishikesh", "Haridwar", "Mussoorie"],
        inclusions: [
          "Hotel Stay",
          "Daily Breakfast",
          "Ganga Aarti",
          "Temple Visits",
          "Transportation",
        ],
        exclusions: [
          "Lunch & Dinner",
          "Adventure Activities",
          "Personal Expenses",
        ],
        itinerary: [
          "Day 1: Arrival in Rishikesh",
          "Day 2: Rishikesh adventure activities",
          "Day 3: Rishikesh to Haridwar",
          "Day 4: Haridwar to Mussoorie",
          "Day 5: Departure from Mussoorie",
        ],
        isPopular: true,
      },
      {
        title: "Char Dham Yatra Complete",
        category: "uttarakhand",
        description:
          "Complete spiritual circuit covering all four sacred Dhams - Yamunotri, Gangotri, Kedarnath, and Badrinath.",
        duration: "12 Days / 11 Nights",
        price: 48999,
        originalPrice: 58999,
        rating: "4.8",
        reviewCount: 234,
        imageUrl:
          "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Yamunotri", "Gangotri", "Kedarnath", "Badrinath"],
        inclusions: [
          "Accommodation",
          "All Meals",
          "Helicopter (if needed)",
          "Ponies",
          "Guide",
        ],
        exclusions: [
          "Personal Expenses",
          "Tips",
          "Medical Expenses",
          "Travel Insurance",
        ],
        itinerary: [
          "Day 1-2: Delhi to Yamunotri",
          "Day 3-4: Yamunotri to Gangotri",
          "Day 5-7: Gangotri to Kedarnath",
          "Day 8-10: Kedarnath to Badrinath",
          "Day 11-12: Badrinath to Delhi",
        ],
        isPopular: true,
      },
      {
        title: "Valley of Flowers Trek",
        category: "uttarakhand",
        description:
          "UNESCO World Heritage trek through the Valley of Flowers with diverse alpine flora and Hemkund Sahib.",
        duration: "8 Days / 7 Nights",
        price: 28999,
        originalPrice: 36999,
        rating: "4.9",
        reviewCount: 89,
        imageUrl:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Valley of Flowers", "Hemkund Sahib", "Govindghat"],
        inclusions: [
          "Camping",
          "All Meals",
          "Trek Guide",
          "Permits",
          "Medical Kit",
        ],
        exclusions: [
          "Personal Gear",
          "Tips",
          "Personal Expenses",
          "Travel Insurance",
        ],
        itinerary: [
          "Day 1: Delhi to Haridwar",
          "Day 2: Haridwar to Govindghat",
          "Day 3: Trek to Ghangaria",
          "Day 4: Valley of Flowers",
          "Day 5: Hemkund Sahib",
          "Day 6-7: Return trek",
          "Day 8: Return to Delhi",
        ],
        isPopular: false,
      },
      {
        title: "Nainital Jim Corbett",
        category: "uttarakhand",
        description:
          "Perfect combination of hill station beauty and wildlife safari in India's oldest national park.",
        duration: "6 Days / 5 Nights",
        price: 19999,
        originalPrice: 26999,
        rating: "4.6",
        reviewCount: 167,
        imageUrl:
          "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Nainital", "Jim Corbett", "Bhimtal", "Naukuchiatal"],
        inclusions: [
          "Hotel Stay",
          "Breakfast",
          "Safari",
          "Boating",
          "Transportation",
        ],
        exclusions: [
          "Lunch & Dinner",
          "Personal Expenses",
          "Additional Activities",
        ],
        itinerary: [
          "Day 1: Arrival in Nainital",
          "Day 2: Nainital local sightseeing",
          "Day 3: Nainital to Jim Corbett",
          "Day 4: Corbett wildlife safari",
          "Day 5: Corbett to Bhimtal",
          "Day 6: Return to Delhi",
        ],
        isPopular: true,
      },
      {
        title: "Auli Skiing Adventure",
        category: "uttarakhand",
        description:
          "Winter sports paradise with skiing, snowboarding, and cable car rides with Himalayan views.",
        duration: "5 Days / 4 Nights",
        price: 23999,
        originalPrice: 31999,
        rating: "4.7",
        reviewCount: 98,
        imageUrl:
          "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Auli", "Joshimath", "Badrinath"],
        inclusions: [
          "Hotel Stay",
          "Skiing Equipment",
          "Cable Car",
          "Instructor",
          "All Meals",
        ],
        exclusions: ["Personal Gear", "Medical Kit", "Additional Lessons"],
        itinerary: [
          "Day 1: Delhi to Joshimath",
          "Day 2: Joshimath to Auli",
          "Day 3: Skiing at Auli",
          "Day 4: Cable car and sightseeing",
          "Day 5: Return to Delhi",
        ],
        isPopular: false,
      },
      {
        title: "Kedarnath Helicopter Tour",
        category: "uttarakhand",
        description:
          "Comfortable helicopter journey to Kedarnath temple avoiding the strenuous trek.",
        duration: "3 Days / 2 Nights",
        price: 35999,
        originalPrice: 42999,
        rating: "4.8",
        reviewCount: 67,
        imageUrl:
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Kedarnath", "Phata", "Guptkashi"],
        inclusions: [
          "Helicopter Ride",
          "VIP Darshan",
          "Hotel Stay",
          "All Meals",
        ],
        exclusions: ["Personal Expenses", "Tips", "Travel Insurance"],
        itinerary: [
          "Day 1: Delhi to Phata, helicopter to Kedarnath",
          "Day 2: Kedarnath darshan and return",
          "Day 3: Return to Delhi",
        ],
        isPopular: false,
      },
      {
        title: "Mussoorie Dhanaulti Hill Escape",
        category: "uttarakhand",
        description:
          "Queen of Hills experience with colonial charm, scenic beauty, and peaceful hill station vibes.",
        duration: "4 Days / 3 Nights",
        price: 14999,
        originalPrice: 19999,
        rating: "4.5",
        reviewCount: 134,
        imageUrl:
          "https://images.unsplash.com/photo-1626116651613-58fb9de7ea1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Mussoorie", "Dhanaulti", "Kempty Falls"],
        inclusions: [
          "Hotel Stay",
          "Breakfast",
          "Cable Car",
          "Local Sightseeing",
        ],
        exclusions: ["Lunch & Dinner", "Personal Expenses", "Shopping"],
        itinerary: [
          "Day 1: Arrival in Mussoorie",
          "Day 2: Mussoorie sightseeing",
          "Day 3: Dhanaulti day trip",
          "Day 4: Departure",
        ],
        isPopular: false,
      },
      {
        title: "Haridwar Rishikesh Yoga Retreat",
        category: "uttarakhand",
        description:
          "Spiritual and wellness retreat focusing on yoga, meditation, and Ayurvedic treatments.",
        duration: "7 Days / 6 Nights",
        price: 18999,
        originalPrice: 25999,
        rating: "4.6",
        reviewCount: 178,
        imageUrl:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Rishikesh", "Haridwar", "Beatles Ashram"],
        inclusions: [
          "Ashram Stay",
          "Yoga Classes",
          "Meditation",
          "Ayurvedic Meals",
          "Massage",
        ],
        exclusions: ["Personal Expenses", "Additional Treatments", "Shopping"],
        itinerary: [
          "Day 1: Arrival and orientation",
          "Day 2-5: Daily yoga and meditation",
          "Day 6: Ganga Aarti ceremony",
          "Day 7: Departure",
        ],
        isPopular: true,
      },

      // Religious Packages
      {
        title: "Golden Temple & Char Dham",
        category: "religious",
        description:
          "Combined spiritual journey to Golden Temple Amritsar and the sacred Char Dham circuit in Uttarakhand.",
        duration: "8 Days / 7 Nights",
        price: 28999,
        originalPrice: 36999,
        rating: "4.9",
        reviewCount: 203,
        imageUrl:
          "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Amritsar", "Kedarnath", "Badrinath"],
        inclusions: [
          "Temple Accommodation",
          "Langar Meals",
          "VIP Darshan",
          "Transportation",
        ],
        exclusions: ["Personal Expenses", "Donations", "Travel Insurance"],
        itinerary: [
          "Day 1: Arrival in Amritsar",
          "Day 2: Golden Temple experience",
          "Day 3: Travel to Uttarakhand",
          "Day 4-5: Kedarnath pilgrimage",
          "Day 6-7: Badrinath darshan",
          "Day 8: Return journey",
        ],
        isPopular: true,
      },
      {
        title: "Vaishno Devi Kashmir Combo",
        category: "religious",
        description:
          "Spiritual pilgrimage to Mata Vaishno Devi combined with Kashmir sightseeing for a complete experience.",
        duration: "7 Days / 6 Nights",
        price: 26999,
        originalPrice: 34999,
        rating: "4.7",
        reviewCount: 145,
        imageUrl:
          "https://images.unsplash.com/photo-1580477667995-2ada69ac26b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Katra", "Vaishno Devi", "Srinagar", "Gulmarg"],
        inclusions: [
          "Hotel Stay",
          "Helicopter Ride",
          "VIP Darshan",
          "Kashmir Tour",
        ],
        exclusions: ["Personal Expenses", "Donations", "Additional Activities"],
        itinerary: [
          "Day 1: Arrival in Katra",
          "Day 2: Vaishno Devi pilgrimage",
          "Day 3: Katra to Srinagar",
          "Day 4: Srinagar sightseeing",
          "Day 5: Gulmarg day trip",
          "Day 6: Dal Lake and gardens",
          "Day 7: Departure",
        ],
        isPopular: true,
      },
      {
        title: "Kumbh Mela Special Package",
        category: "religious",
        description:
          "Once-in-a-lifetime spiritual experience at the Kumbh Mela with VIP arrangements and guided tours.",
        duration: "5 Days / 4 Nights",
        price: 22999,
        originalPrice: 29999,
        rating: "4.8",
        reviewCount: 167,
        imageUrl:
          "https://images.unsplash.com/photo-1544946503-7ea5657e2c20?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Allahabad/Haridwar", "Triveni Sangam", "Akharas"],
        inclusions: [
          "VIP Accommodation",
          "Guided Tours",
          "Security",
          "All Meals",
        ],
        exclusions: ["Personal Expenses", "Donations", "Medical Kit"],
        itinerary: [
          "Day 1: Arrival and orientation",
          "Day 2: Shahi Snan experience",
          "Day 3: Akhara visits",
          "Day 4: Cultural programs",
          "Day 5: Departure",
        ],
        isPopular: false,
      },
      {
        title: "Shirdi Ajanta Ellora",
        category: "religious",
        description:
          "Spiritual journey to Shirdi Sai Baba temple combined with UNESCO World Heritage Ajanta-Ellora caves.",
        duration: "6 Days / 5 Nights",
        price: 24999,
        originalPrice: 31999,
        rating: "4.6",
        reviewCount: 123,
        imageUrl:
          "https://images.unsplash.com/photo-1587474260584-136574528ed5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Shirdi", "Ajanta", "Ellora", "Aurangabad"],
        inclusions: [
          "Hotel Stay",
          "VIP Darshan",
          "Cave Entry",
          "Guide",
          "Transportation",
        ],
        exclusions: ["Meals", "Personal Expenses", "Camera Charges"],
        itinerary: [
          "Day 1: Arrival in Shirdi",
          "Day 2: Shirdi temple visits",
          "Day 3: Shirdi to Aurangabad",
          "Day 4: Ajanta Caves",
          "Day 5: Ellora Caves",
          "Day 6: Departure",
        ],
        isPopular: false,
      },
      {
        title: "Tirupati Tirumala Balaji",
        category: "religious",
        description:
          "Sacred pilgrimage to Lord Venkateshwara at Tirupati with VIP darshan and accommodation arrangements.",
        duration: "4 Days / 3 Nights",
        price: 18999,
        originalPrice: 24999,
        rating: "4.8",
        reviewCount: 189,
        imageUrl:
          "https://images.unsplash.com/photo-1583979302179-64b8b783abce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Tirupati", "Tirumala", "Chandragiri"],
        inclusions: ["Hotel Stay", "VIP Darshan", "Prasadam", "Transportation"],
        exclusions: ["Personal Expenses", "Donations", "Additional Pujas"],
        itinerary: [
          "Day 1: Arrival in Tirupati",
          "Day 2: Tirumala darshan",
          "Day 3: Local temple tour",
          "Day 4: Departure",
        ],
        isPopular: true,
      },
      {
        title: "Dwarka Somnath Gujarat",
        category: "religious",
        description:
          "Pilgrimage to the sacred Dwarka and Somnath temples in Gujarat with coastal beauty and spirituality.",
        duration: "6 Days / 5 Nights",
        price: 21999,
        originalPrice: 28999,
        rating: "4.5",
        reviewCount: 98,
        imageUrl:
          "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Dwarka", "Somnath", "Nageshwar", "Bet Dwarka"],
        inclusions: ["Hotel Stay", "Temple Visits", "Boat Ride", "All Meals"],
        exclusions: ["Personal Expenses", "Donations", "Shopping"],
        itinerary: [
          "Day 1: Arrival in Dwarka",
          "Day 2: Dwarka temple and Bet Dwarka",
          "Day 3: Dwarka to Somnath",
          "Day 4: Somnath temple and beach",
          "Day 5: Nageshwar Jyotirlinga",
          "Day 6: Departure",
        ],
        isPopular: false,
      },
      {
        title: "Mathura Vrindavan Krishna",
        category: "religious",
        description:
          "Complete Krishna circuit covering Mathura, Vrindavan, and Gokul with temple visits and cultural experiences.",
        duration: "5 Days / 4 Nights",
        price: 16999,
        originalPrice: 22999,
        rating: "4.7",
        reviewCount: 156,
        imageUrl:
          "https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Mathura", "Vrindavan", "Gokul", "Govardhan"],
        inclusions: [
          "Heritage Hotel",
          "Temple Visits",
          "Cultural Programs",
          "Meals",
        ],
        exclusions: ["Personal Expenses", "Donations", "Shopping"],
        itinerary: [
          "Day 1: Arrival in Mathura",
          "Day 2: Mathura temple tour",
          "Day 3: Vrindavan exploration",
          "Day 4: Gokul and Govardhan",
          "Day 5: Departure",
        ],
        isPopular: false,
      },
    ];

    packages.forEach((pkg, index) => {
      const tourPackage: TourPackage = {
        ...pkg,
        id: this.currentPackageId++,
        createdAt: new Date(),
      };
      this.tourPackages.set(tourPackage.id, tourPackage);
    });

    // Initialize cab services
    const cabs: Omit<CabService, "id">[] = [
      {
        name: "Sedan",
        type: "sedan",
        dailyRate: 3500,
        passengers: 4,
        luggage: "2 Large Bags",
        features: [
          "AC",
          "Music System",
          "Professional Driver",
          "Fuel Included",
        ],
        imageUrl:
          "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        description:
          "Comfortable sedan for small groups with air conditioning and entertainment system.",
      },
      {
        name: "Ertiga",
        type: "ertiga",
        dailyRate: 4500,
        passengers: 6,
        luggage: "4 Large Bags",
        features: [
          "AC",
          "Entertainment System",
          "Spacious Seating",
          "GPS Navigation",
        ],
        imageUrl:
          "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        description:
          "Perfect family vehicle with ample space for passengers and luggage.",
      },
      {
        name: "Innova Crysta",
        type: "crysta",
        dailyRate: 5500,
        passengers: 7,
        luggage: "5 Large Bags",
        features: [
          "Premium Comfort",
          "Advanced AC",
          "Captain Seats",
          "Premium Audio",
        ],
        imageUrl:
          "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        description:
          "Premium MPV offering superior comfort for longer mountain journeys.",
      },
      {
        name: "Highcross",
        type: "highcross",
        dailyRate: 6000,
        passengers: 7,
        luggage: "6 Large Bags",
        features: [
          "Luxury Features",
          "Premium Interior",
          "Advanced Safety",
          "Superior Comfort",
        ],
        imageUrl:
          "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        description:
          "Luxury SUV with premium features for the most comfortable mountain travel experience.",
      },
    ];

    cabs.forEach((cab) => {
      const cabService: CabService = {
        ...cab,
        id: this.currentCabId++,
      };
      this.cabServices.set(cabService.id, cabService);
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getTourPackages(): Promise<TourPackage[]> {
    return Array.from(this.tourPackages.values());
  }

  async getTourPackagesByCategory(category: string): Promise<TourPackage[]> {
    return Array.from(this.tourPackages.values()).filter(
      (pkg) => pkg.category === category,
    );
  }

  async getTourPackage(id: number): Promise<TourPackage | undefined> {
    return this.tourPackages.get(id);
  }

  async createTourPackage(
    tourPackage: InsertTourPackage,
  ): Promise<TourPackage> {
    const id = this.currentPackageId++;
    const newPackage: TourPackage = {
      ...tourPackage,
      id,
      createdAt: new Date(),
    };
    this.tourPackages.set(id, newPackage);
    return newPackage;
  }

  async getCabServices(): Promise<CabService[]> {
    return Array.from(this.cabServices.values());
  }

  async getCabService(id: number): Promise<CabService | undefined> {
    return this.cabServices.get(id);
  }

  async createCabService(cabService: InsertCabService): Promise<CabService> {
    const id = this.currentCabId++;
    const newCabService: CabService = { ...cabService, id };
    this.cabServices.set(id, newCabService);
    return newCabService;
  }

  async createInquiry(inquiry: InsertInquiry): Promise<Inquiry> {
    const id = this.currentInquiryId++;
    const newInquiry: Inquiry = {
      ...inquiry,
      id,
      createdAt: new Date(),
    };
    this.inquiries.set(id, newInquiry);
    return newInquiry;
  }

  async getInquiries(): Promise<Inquiry[]> {
    return Array.from(this.inquiries.values());
  }
}

export const storage = new MemStorage();
