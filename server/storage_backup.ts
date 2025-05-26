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
        dailyRate: 3500,
        passengers: 4,
        luggage: 2,
        features: ["AC", "GPS", "Music System"],
        description: "Comfortable sedan for city tours and short trips",
        imageUrl: "https://images.unsplash.com/photo-1549924231-f129b911e442?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
      },
      {
        name: "SUV",
        type: "suv",
        dailyRate: 5500,
        passengers: 7,
        luggage: 4,
        features: ["AC", "GPS", "Music System", "4WD"],
        description: "Spacious SUV perfect for family trips and hill stations",
        imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
      },
      {
        name: "Tempo Traveller",
        type: "van",
        dailyRate: 8500,
        passengers: 12,
        luggage: 8,
        features: ["AC", "GPS", "Music System", "Push Back Seats"],
        description: "Large vehicle for group travel and tour packages",
        imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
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