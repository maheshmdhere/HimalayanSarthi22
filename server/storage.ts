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
    // Initialize tour packages - only your new packages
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
        imageUrl: "../../media/ayodhya.jpg",
        destinations: ["Mathura", "Vrindavan", "Ayodhya"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
        exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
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
        category: "religious",
        description: "Explore the mystical Kinner Kailash with visits to Shimla, Sarahan Bhimakali temple, and Recong Peo. A spiritual journey in the Himalayas.",
        duration: "6 Nights 7 Days",
        price: 0,
        originalPrice: null,
        rating: "4.7",
        reviewCount: 0,
        imageUrl: "../../media/kinner kailash.jpg",
        destinations: ["Shimla", "Sarahan Bhimakali temple", "Recong Peo", "Kinner Kailash"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
          exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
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
        category: "religious",
        description: "Sacred pilgrimage to Manimahesh Lake covering Chamba and Bharmor with temple visits and spiritual experiences.",
        duration: "5 Nights 6 Days",
        price: 0,
        originalPrice: null,
        rating: "4.6",
        reviewCount: 0,
        imageUrl: "../../media/manimahesh.jpg",
        destinations: ["Chamba", "Bharmor", "Manimahesh Lake"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
          exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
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
        imageUrl: "../../media/vaishnodevi.jpg",
        destinations: ["Mansa Devi", "Naina Devi", "Chintpurni", "Jwalamukhi", "Baglamukhi", "Kangra Devi", "Chamunda Devi", "Shivkhorhi", "Vaishnodevi"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
          exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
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
        imageUrl: "../../media/gulmarg.jpg",
        destinations: ["Jammu", "Srinagar", "Sonmarg", "Gulmarg", "Dudhpatri", "Pehalgam"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
          exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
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
        title: "Kinnour Spiti Tour",
        category: "himachal",
        description: "Extended adventure through Kinnaur and Spiti valleys covering Sangla, Chitkul, Tabo, Kaza, and Chandertal Lake. Experience the high altitude desert landscapes.",
        duration: "9 Nights 10 Days",
        price: 0,
        originalPrice: null,
        rating: "4.8",
        reviewCount: 0,
        imageUrl: "../../media/kinnour spiti.jpg",
        destinations: ["Narkanda", "Sangla", "Chitkul", "Tabo", "Kaza", "Langza", "Komic", "Hikkim", "Chandertal", "Manali"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
          exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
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
        title: "Kinnour Spiti Tour",
        category: "himachal",
        description: "Classic Kinnaur and Spiti valley tour covering the essential destinations with monasteries and high altitude villages.",
        duration: "8 Nights 9 Days",
        price: 0,
        originalPrice: null,
        rating: "4.7",
        reviewCount: 0,
        imageUrl: "../../media/spiti.webp",
        destinations: ["Narkanda", "Sangla", "Chitkul", "Tabo", "Kaza", "Recongpeo"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
          exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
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
        imageUrl: "../../media/amritsr.jpg",
        destinations: ["Shimla", "Kufri", "Manali", "Solang Valley", "Dharamshala", "Dalhousie", "Khajjiar", "Amritsar"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
          exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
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
        imageUrl: "../../media/dalhs.jpg",
        destinations: ["Shimla", "Kufri", "Kullu", "Manali", "Solang Valley", "Dharamshala", "Dalhousie", "Khajjiar"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
          exclusions: ["Rohtang, Sissu, Khoksar, Atal Tunnel, Hamta Pass, Manikaran not included", "AC will be turned off in hill areas", "Personal Expenses"],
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
        imageUrl: "../../media/shimla manali.jpg",
        destinations: ["Shimla", "Kufri", "Kullu", "Manali", "Solang Valley"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
          exclusions: ["Rohtang, Sissu, Khoksar, Atal Tunnel, Hamta Pass, Manikaran not included", "AC will be turned off in hill areas", "Personal Expenses"],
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
        imageUrl: "../../media/manali.jpg",
        destinations: ["Great Himalayan Century", "Waterfall", "Kullu", "Manali", "Solang Valley"],
        inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
          exclusions: ["Rohtang, Sissu, Khoksar, Atal Tunnel, Hamta Pass, Manikaran not included", "AC will be turned off in hill areas", "Personal Expenses"],
        itinerary: [
          "Day 1: Pickup from Chandigarh and proceed to Manali on the way visit Sundernagar Lake Kullu Town, Shawl Factory outlets and after 275 km journey check in hotel",
          "Day 2: After breakfast proceed to Snow point, Solang Valley, Vashishtha Temple and back to hotel",
          "Day 3: After breakfast proceed to local sight seeing Hadimba Temple, Ghatotkach Temple, Club House, Manurishi Temple, Vanvihar, Manali Market and back to hotel",
          "Day 4: After breakfast proceed to Larji. On the way visit Paragliding point, Vaishnodevi Temple in Kullu, White water rafting point",
          "Day 5: After breakfast proceed to Great Himalayan century. On the way visit Water fall at Ropa",
          "Day 6: After breakfast proceed to Chandigarh/Delhi for next destination With lots of memories"
        ],
        isPopular: false,
        },
        {
          title: "Kashmir Tour Package",
          category: "kashmir",
          description: "Complete Kashmir experience covering Srinagar, Gulmarg, Sonmarg, Dudhpatri, and Pehalgam with beautiful valley views and Gondola ride.",
          duration: "5 Nights 6 Days",
          price: 0,
          originalPrice: null,
          rating: "4.8",
          reviewCount: 0,
          imageUrl: "../../media/sonmarg.jpg",
          destinations: ["Srinagar", "Gulmarg", "Sonmarg", "Dudhpatri", "Pehalgam"],
          inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
            exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
          itinerary: [
            "Day 1: Pickup from Srinagar Airport and proceed to Hotel. After a while proceed to local sight seeings",
            "Day 2: After breakfast proceed to Gulmarg for Gondala Rope way",
            "Day 3: After breakfast proceed to Sonmarg",
            "Day 4: After breakfast proceed to Dudhpatri",
            "Day 5: After breakfast proceed to Pehalgam",
            "Day 6: After breakfast proceed to Srinagar Airport for next destination with lot's of memories"
          ],
          isPopular: true,
        },
        {
          title: "Mussoorie Tour Package",
          category: "uttarakhand",
          description: "Scenic hill station tour covering Dehradun, Mussoorie, Company Garden, and Kempty Fall with beautiful mountain views.",
          duration: "3 Nights 4 Days",
          price: 0,
          originalPrice: null,
          rating: "4.5",
          reviewCount: 0,
          imageUrl: "../../media/ut1.jpg",
          destinations: ["Dehradun", "Mussoorie", "Company Garden", "Kempty Fall"],
          inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
            exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
          itinerary: [
            "Day 1: Chandigarh to Mussoorie. Arrival and Sightseeing",
            "Day 2: Mussoorie local sightseeing and Company Garden visit",
            "Day 3: Mussoorie – Dehradun sightseeing tours",
            "Day 4: Chandigarh departure"
          ],
          isPopular: false,
        },
        {
          title: "Auli Tour Package (6 Days)",
          category: "uttarakhand",
          description: "Extended Auli experience covering Mussoorie, Auli, and Rishikesh with trekking, skiing, and scenic mountain views.",
          duration: "5 Nights 6 Days",
          price: 0,
          originalPrice: null,
          rating: "4.7",
          reviewCount: 0,
          imageUrl: "../../media/ut2.jpg",
          destinations: ["Mussoorie", "Auli", "Rishikesh"],
          inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
            exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
          itinerary: [
            "Day 1: Chandigarh to Mussoorie. Check in",
            "Day 2: Mussoorie local sightseeing",
            "Day 3: Mussoorie - Auli transfers",
            "Day 4: Auli local sightseeing",
            "Day 5: Auli - Rishikesh transfers and scenic view",
            "Day 6: Rishikesh - Chandigarh. Trip ends"
          ],
          isPopular: true,
        },
        {
          title: "Auli Tour Package (5 Days)",
          category: "uttarakhand",
          description: "Classic Auli and Mussoorie tour with trekking, skiing, cable car ride, and sightseeing experiences.",
          duration: "4 Nights 5 Days",
          price: 0,
          originalPrice: null,
          rating: "4.6",
          reviewCount: 0,
          imageUrl: "../../media/ut3.jpg",
          destinations: ["Auli", "Mussoorie"],
          inclusions: ["Transportation", "Accommodation", "Sightseeing", "Breakfast and Dinner"],
            exclusions: ["AC will be turned off in hill areas", "Personal Expenses"],
          itinerary: [
            "Day 1: Auli arrival and sightseeing enroute. Arrival and relaxing",
            "Day 2: Full day tour to the Auli Skiing Rope-way. Ropeway Ride",
            "Day 3: Mussoorie arrival and leisure day. Mussoorie Lake visit",
            "Day 4: Mussoorie local sightseeing",
            "Day 5: Departure to Chandigarh"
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
      {
        name: "Sedan",
        type: "sedan",
        dailyRateMin: 3500,
        dailyRateMax: 5000,
        passengers: 4,
        luggage: "2",
        features: ["AC", "GPS", "Music System", "Included fuel, all taxes, toll, parking charges, driver allowance", "AC will be turned off in hill areas"],
        description: "Comfortable sedan for city tours and short trips",
        imageUrl: "../../media/sedan.webp"
      },
      {
        name: "SUV",
        type: "suv",
        dailyRateMin: 4500,
        dailyRateMax: 6000,
        passengers: 7,
        luggage: "4",
        features: ["AC", "GPS", "Music System", "Included fuel, all taxes, toll, parking charges, driver allowance", "AC will be turned off in hill areas"],
        description: "Spacious SUV perfect for family trips and hill stations",
        imageUrl: "../../media/innova.webp"
      },
      {
        name: "Tempo Traveller",
        type: "van",
        dailyRateMin: 6500,
        dailyRateMax: 8500,
        passengers: 12,
        luggage: "8",
        features: ["AC", "GPS", "Music System", "Included fuel, all taxes, toll, parking charges, driver allowance", "AC will be turned off in hill areas"],
        description: "Large vehicle for group travel and tour packages",
        imageUrl: "../../media/tempo.webp"
      }
    ];

    cabServices.forEach((cab) => {
      const cabService: CabService = {
        ...cab,
        id: this.currentCabId++,
        createdAt: new Date(),
      };
      this.cabServices.set(cabService.id, cabService);
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    for (const user of this.users.values()) {
      if (user.username === username) {
        return user;
      }
    }
    return undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  async getTourPackages(): Promise<TourPackage[]> {
    return Array.from(this.tourPackages.values());
  }

  async getTourPackagesByCategory(category: string): Promise<TourPackage[]> {
    return Array.from(this.tourPackages.values()).filter(pkg => pkg.category === category);
  }

  async getTourPackage(id: number): Promise<TourPackage | undefined> {
    return this.tourPackages.get(id);
  }

  async createTourPackage(tourPackage: InsertTourPackage): Promise<TourPackage> {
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
    const newCabService: CabService = { ...cabService, id, createdAt: new Date() };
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