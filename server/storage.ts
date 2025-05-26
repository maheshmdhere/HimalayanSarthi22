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
      {
        title: "Ayodhya Dham",
        category: "religious",
        description: "Experience the spiritual journey to Ayodhya Dham with visits to Mathura and Vrindavan. A perfect pilgrimage tour covering the most sacred places.",
        duration: "5 Nights 6 Days",
        price: 0,
        originalPrice: null,
        rating: "4.5",
        reviewCount: 0,
        imageUrl: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Mathura", "Vrindavan", "Ayodhya"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing"],
        exclusions: ["Meals", "Personal Expenses"],
        itinerary: [
          "Day 1: Pickup from Chandigarh and proceed to Mathura",
          "Day 2: After breakfast proceed to Vrindavan and Mathura local",
          "Day 3: After breakfast proceed to Ayodhya",
          "Day 4: After breakfast proceed to Ayodhya Dham and ghat",
          "Day 5: After breakfast proceed to Mathura",
          "Day 6: After breakfast proceed to Chandigarh with lots of memories"
        ],
        isPopular: false,
      },
      {
        title: "Kinner Kailash Tour",
        category: "himachal",
        description: "Explore the mystical Kinner Kailash with visits to Shimla, Sarahan Bhimakali temple, and Recong Peo. A spiritual journey in the Himalayas.",
        duration: "6 Nights 7 Days",
        price: 0,
        originalPrice: null,
        rating: "4.7",
        reviewCount: 0,
        imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Shimla", "Sarahan Bhimakali temple", "Recong Peo", "Kinner Kailash"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing"],
        exclusions: ["Meals", "Personal Expenses"],
        itinerary: [
          "Day 1: Pickup from Chandigarh and proceed to Narkanda",
          "Day 2: After breakfast proceed to Recong Peo",
          "Day 3: After breakfast proceed to Kinner Kailash but first day halt in village near Kailash",
          "Day 4: Early morning proceed to Kailash and back to same village",
          "Day 5: Morning proceed to Recongpeo",
          "Day 6: After breakfast proceed to Narkanda. On the way visit Haa tu Peak",
          "Day 7: After breakfast proceed to Chandigarh with lots of memories"
        ],
        isPopular: true,
      },
      {
        title: "Manimahesh Tour",
        category: "himachal",
        description: "Sacred pilgrimage to Manimahesh Lake covering Chamba and Bharmor with temple visits and spiritual experiences.",
        duration: "5 Nights 6 Days",
        price: 0,
        originalPrice: null,
        rating: "4.6",
        reviewCount: 0,
        imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Chamba", "Bharmor", "Manimahesh Lake"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing"],
        exclusions: ["Meals", "Personal Expenses"],
        itinerary: [
          "Day 1: Pickup from Chandigarh and proceed to Chamba",
          "Day 2: After breakfast proceed to Bharmor. On the way visit Chamera Dam",
          "Day 3: Early morning visit Bharmor local Temple's and proceed to Parvati Kund",
          "Day 4: Early morning proceed to Manimahesh Lake. After Darshan back to Bharmor",
          "Day 5: After breakfast proceed to Chamba",
          "Day 6: After breakfast proceed to Chandigarh with lots of memories"
        ],
        isPopular: false,
      },
      {
        title: "9 Devi Darshan Tour",
        category: "religious",
        description: "Complete spiritual journey covering 9 sacred Devi temples including Mansa Devi, Naina Devi, Chintpurni, Jwalamukhi, and Vaishnodevi.",
        duration: "6 Nights 7 Days",
        price: 0,
        originalPrice: null,
        rating: "4.8",
        reviewCount: 0,
        imageUrl: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Mansa Devi", "Naina Devi", "Chintpurni", "Jwalamukhi", "Baglamukhi", "Kangra Devi", "Chamunda Devi", "Shivkhorhi", "Vaishnodevi"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing"],
        exclusions: ["Meals", "Personal Expenses"],
        itinerary: [
          "Day 1: Pickup from Chandigarh Airport/Railway station and proceed to Mansa Devi Temple in Panchkula. After that move to Sidh peeth Naina Devi. Stay at Chintpurni",
          "Day 2: Early morning take Darshan of Maa Chinnmastika at Chintpurni and move to Jwalaji for Maa Jwalamukhi Temple. After that Move to Bankhandi for Maa Baglamukhi Darshan. After that move to Kangra. Stay at kangra",
          "Day 3: Early morning take Maa Brijeshwari Devi Darshan and move to Chamunda Devi Darshan. After that proceed to Bhagsunag temple. Stay at Bhagsunag",
          "Day 4: After breakfast proceed to Jammu. On the way visit Tibetan Monetary Mcleodganj. Night stay at Jammu",
          "Day 5: Early morning proceed to Shiv Kori Ardhnareshwar Temple. After that move to Katra. Over night stay at katra",
          "Day 6: Early morning proceed to Vaishnodevi Temple. Night stay at Katra",
          "Day 7: Early morning proceed to Jammu Airport for next destination with lots of memories"
        ],
        isPopular: true,
      },
      {
        title: "Srinagar Tour",
        category: "kashmir",
        description: "Complete Kashmir experience covering Srinagar, Sonmarg, Gulmarg, Dudhpatri, and Pehalgam with beautiful valley views.",
        duration: "8 Nights 9 Days",
        price: 0,
        originalPrice: null,
        rating: "4.9",
        reviewCount: 0,
        imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Jammu", "Srinagar", "Sonmarg", "Gulmarg", "Dudhpatri", "Pehalgam"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing"],
        exclusions: ["Meals", "Personal Expenses"],
        itinerary: [
          "Day 1: Chandigarh to Jammu",
          "Day 2: Jammu to Srinagar",
          "Day 3: Srinagar local",
          "Day 4: Srinagar -Gulmarg- Srinagar",
          "Day 5: Srinagar- Dudhpatri- Srinagar",
          "Day 6: Srinagar- Sonmarg- Srinagar",
          "Day 7: Srinagar to Pehalgam",
          "Day 8: Pehalgam to Jammu",
          "Day 9: Jammu to Chandigarh"
        ],
        isPopular: true,
      },
      {
        title: "Kinnour Spiti Tour (10 Days)",
        category: "himachal",
        description: "Extended adventure through Kinnaur and Spiti valleys covering Sangla, Chitkul, Tabo, Kaza, and Chandertal Lake. Experience the high altitude desert landscapes.",
        duration: "9 Nights 10 Days",
        price: 0,
        originalPrice: null,
        rating: "4.8",
        reviewCount: 0,
        imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Narkanda", "Sangla", "Chitkul", "Tabo", "Kaza", "Langza", "Komic", "Hikkim", "Chandertal", "Manali"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing"],
        exclusions: ["Meals", "Personal Expenses", "AC not allowed in Himachal only in plane area"],
        itinerary: [
          "Day 1: Pickup from Chandigarh Railway station/Airport and proceed to Narkanda on the way visit Timber trail, Sankatmochan temple and Shimla after 188 km journey check in hotel",
          "Day 2: After breakfast proceed to Sangla. On the way visit Sarahan for Darshan Bhimakali Temple and after 190 km check in hotel",
          "Day 3: After breakfast proceed to Chitkul India's last village. Full day explore Chitkul and back to hotel Sangla",
          "Day 4: After breakfast proceed to Tabo. On the way visit Gyu Monestory where is 500 year's old Mummy. Check in homestay in Tabo",
          "Day 5: After breakfast proceed to Kaza. On the way visit Dankar Monestory. After 80 km journey check in homestay. Explore local points",
          "Day 6: After breakfast proceed to Langza the 35 feet Buddha statue on14300 feet from see level, Komic, Hikkim the highest post office and back to homestay",
          "Day 7: After breakfast proceed to Chandertal. On the way visit Kibber Village, Chicham Bridge, Kunjam pass",
          "Day 8: After breakfast proceed to Manali. On the way visit Koksar, Sissu, Atal tunnel, Solang Valley and check in hotel",
          "Day 9: After breakfast proceed to local sight seeing Manali. Visit Vashistha temple, Hidimba temple, Ghatotkach temple, Monestory. And back to hotel",
          "Day 10: After breakfast proceed to Chandigarh Airport/Railway station. On the way visit Paragliding point, Vaishnodevi Temple, White water rafting, Pandoh Dam, Sunder Nagar lake. After 280 km reach Chandigarh for next destination with lots of memories"
        ],
        isPopular: true,
      },
      {
        title: "Kinnour Spiti Tour (9 Days)",
        category: "himachal",
        description: "Classic Kinnaur and Spiti valley tour covering the essential destinations with monasteries and high altitude villages.",
        duration: "8 Nights 9 Days",
        price: 0,
        originalPrice: null,
        rating: "4.7",
        reviewCount: 0,
        imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Narkanda", "Sangla", "Chitkul", "Tabo", "Kaza", "Recongpeo"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing"],
        exclusions: ["Meals", "Personal Expenses", "AC not allowed in Himachal only in plane area"],
        itinerary: [
          "Day 1: Pickup from Chandigarh and proceed to Narkanda. On the way visit Shimla, Kufri. After 170 km journey check in hotel",
          "Day 2: After breakfast proceed to Sangla. On the way visit Bhimakali Temple Sarahan",
          "Day 3: After breakfast proceed to Chitkul and back to Sangla",
          "Day 4: After breakfast proceed to Tabo. On the way visit Nako lake and Gyu Monestory",
          "Day 5: After breakfast proceed to Kaza. On the way visit Tabo Monestory, Dhankaar Monestory",
          "Day 6: After breakfast proceed to local sight seeing Kaza Monestory, Key Monestory, ChichamBridge, Hikkim, Komik, Langja, and back stay in Kaza",
          "Day 7: After breakfast proceed to Recongpeo",
          "Day 8: After breakfast proceed to Narkanda. On the way visit Hatu peak",
          "Day 9: After breakfast proceed to Chandigarh Airport/Railway station for next destination with lot's of memories"
        ],
        isPopular: false,
      },
      {
        title: "Shimla Dalhousie Amritsar Package",
        category: "himachal",
        description: "Comprehensive tour covering hill stations of Shimla, Manali, Dharamshala, Dalhousie and ending with Golden Temple visit in Amritsar.",
        duration: "9 Nights 10 Days",
        price: 0,
        originalPrice: null,
        rating: "4.6",
        reviewCount: 0,
        imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Shimla", "Kufri", "Manali", "Solang Valley", "Dharamshala", "Dalhousie", "Khajjiar", "Amritsar"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing"],
        exclusions: ["Meals", "Personal Expenses"],
        itinerary: [
          "Day 1: Pickup early morning from Chandigarh Airport/Railway station and proceed to Shimla. On the way visit Timber Trail. After 120 km journey check in hotel",
          "Day 2: After breakfast proceed to Sight seeing Kufri, Adventure Resorts, Green Valley View, Jaakhoo Temple, Mall Road",
          "Day 3: After breakfast proceed to Manali. On the way visit Sunder nagar lake, Pandoh Dam, White water rafting point, Kullu Town. After 275 km journey check in hotel",
          "Day 4: After breakfast proceed to Solang Valley, Vashishtha Temple",
          "Day 5: After breakfast proceed to Local sight seeing Hidimba Temple, Ghatotkach Temple, Club House, Tibetan Monestory, Vanvihar, Manali market",
          "Day 6: After breakfast proceed to Dharamshala. On the way visit Tea Garden Palampur, Chamunda Temple, Cricket stadium. After 250 km journey check in hotel",
          "Day 7: After breakfast proceed to Dalhousie. On the way visit Bhagsunag Temple, Naddi Lake, Tibetan Monestory Mcleodganj, Panchpula. After 130 km journey check in hotel",
          "Day 8: After breakfast proceed to Khajjiar ( Mini Switzerland)",
          "Day 9: After breakfast proceed to wagah border and after flag retreat ceremony check in hotel in Amritsar",
          "Day 10: Early morning proceed to Golden temple, jaliyanvaala baagh. After that move to Airport/Railway station for next destination with lot's of memories"
        ],
        isPopular: true,
      },
      {
        title: "Shimla Dalhousie Tour",
        category: "himachal",
        description: "Classic hill station tour covering Shimla, Manali, Dharamshala and Dalhousie with Khajjiar (Mini Switzerland).",
        duration: "8 Nights 9 Days",
        price: 0,
        originalPrice: null,
        rating: "4.5",
        reviewCount: 0,
        imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Shimla", "Kufri", "Kullu", "Manali", "Solang Valley", "Dharamshala", "Dalhousie", "Khajjiar"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing"],
        exclusions: ["Meals", "Personal Expenses", "Rohtang, Sissu, Khoksar, Atal Tunnel, Hamta Pass, Manikaran not included"],
        itinerary: [
          "Day 1: Pick up from Chandigarh Airport/Railway station and proceed to Shimla. On the way visit Timber trail. After 110 km journey check in hotel",
          "Day 2: After breakfast proceed to sight seeing Kufri, Adventure Resort,Green Valley View, Jaakhoo Temple, Mall road, Lakkar bazaar, Kalibari temple",
          "Day 3: After breakfast proceed to Manali and on the way visit Sunder nagar lake, White water rafting point, Kullu Town. After 275 km journey check in hotel",
          "Day 4: After breakfast proceed to Solang Valley, Vashishtha Temple Hot spring and back to hotel",
          "Day 5: After breakfast proceed to local sight seeing Hadimba Temple, Ghatotkach Temple, Club House, Tibetan Monestory, Vanvihar, Manali Market and back to hotel",
          "Day 6: After breakfast proceed to Dharamsala.On the way visit paragliding point, Vaishnodevi temple, Shiv Temple Baijnath, Chamunda Devi Temple, Cricket Stadium",
          "Day 7: After breakfast proceed to Dalhousie. On the way visit Naddi Lake, Bhagsunag Temple, Tibetan Monestory Mcleodganj and Panchpulla",
          "Day 8: After breakfast proceed to Khajjiar (The Mini Switzerland). Full day explore Khajjiar and back to hotel",
          "Day 9: After breakfast proceed to Pathankot Or Chandigarh for next destination with lots of memories"
        ],
        isPopular: false,
      },
      {
        title: "Shimla Manali Package",
        category: "himachal",
        description: "Popular hill station combination covering Shimla, Manali, Kufri, Kullu and Solang Valley.",
        duration: "5 Nights 6 Days",
        price: 0,
        originalPrice: null,
        rating: "4.4",
        reviewCount: 0,
        imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Shimla", "Kufri", "Kullu", "Manali", "Solang Valley"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing"],
        exclusions: ["Meals", "Personal Expenses", "Rohtang, Atal tunnel, Koksar, Sissu, Hamta Pass, Manikaran not included"],
        itinerary: [
          "Day 1: Pickup from Chandigarh railway station and proceed to Manali and after 320 km journey check in hotel",
          "Day 2: After breakfast proceed to Snow point, Solang Valley, Vashishtha Temple and back to hotel",
          "Day 3: After breakfast proceed to local sight seeing Hadimba Temple, Ghatotkach Temple, Club House, Manurishi Temple, Vanvihar, Manali Market and back to hotel",
          "Day 4: After breakfast proceed to Shimla. On the way visit Paragliding poit, White water rafting point, Vaishnodevi temple, Pandoh Dam, Sunder Nagar artificial lake. After 275 km check in hotel",
          "Day 5: After breakfast proceed to Local sight seeing Kufri, Adventure Resorts, Green Valley View, Jaakhoo Temple, Mall Road, Lakkar bazaar, Kalibari temple",
          "Day 6: After breakfast proceed to Chandigarh/Delhi for next destination With lots of memories"
        ],
        isPopular: true,
      },
      {
        title: "Manali Package",
        category: "himachal",
        description: "Focused Manali experience covering Great Himalayan century, waterfalls, Kullu, Solang Valley and local attractions.",
        duration: "5 Nights 6 Days",
        price: 0,
        originalPrice: null,
        rating: "4.3",
        reviewCount: 0,
        imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        destinations: ["Great Himalayan Century", "Waterfall", "Kullu", "Manali", "Solang Valley"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing"],
        exclusions: ["Meals", "Personal Expenses", "Rohtang, Sissu, Khoksar, Atal Tunnel, Hamta Pass, Manikaran not included"],
        itinerary: [
          "Day 1: Pickup from Chandigarh and proceed to Manali on the way visit Sundernagar Lake Kullu Town, Shawl Factory outlets and after 275 km journey check in hotel",
          "Day 2: After breakfast proceed to Snow point, Solang Valley, Vashishtha Temple and back to hotel",
          "Day 3: After breakfast proceed to local sight seeing Hadimba Temple, Ghatotkach Temple, Club House, Manurishi Temple, Vanvihar, Manali Market and back to hotel",
          "Day 4: After breakfast proceed to Larji. On the way visit Paragliding point, Vaishnodevi Temple in Kullu, White water rafting point",
          "Day 5: After breakfast proceed to Great Himalayan century. On the way visit Water fall at Ropa",
          "Day 6: After breakfast proceed to Chandigarh/Delhi for next destination With lots of memories"
        ],
        isPopular: false,
      }
    ];

    packages.forEach((pkg) => {
      const tourPackage: TourPackage = {
        ...pkg,
        id: this.currentPackageId++,
        createdAt: new Date(),
      };
      this.tourPackages.set(tourPackage.id, tourPackage);
    });

    // Initialize cab services
    const cabServices: Omit<CabService, "id" | "createdAt">[] = [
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
