// Utility functions and constants for the Himalayan Sarthi application

export const COMPANY_INFO = {
  name: "Himalayan Sarthi",
  tagline: "Premium Mountain Tourism",
  location: "Chandigarh, Punjab, India",
  email: "support@himalayansarthi.in",
  phone: "+91 88720 44136",
  whatsapp: "918872044136",
  establishedYear: 2008,
  businessHours: "Mon - Sat: 9:00 AM - 8:00 PM",
} as const;

export const DESTINATIONS = {
  himachal: {
    name: "Himachal Pradesh",
    description: "Snow-covered mountains and valleys with traditional architecture",
    popularPlaces: ["Shimla", "Manali", "Dharamshala", "Kasol", "Spiti"],
    bestTime: "March to June, October to February",
  },
  kashmir: {
    name: "Kashmir",
    description: "Beautiful valleys with houseboats on Dal Lake and surrounding mountains",
    popularPlaces: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg"],
    bestTime: "March to October",
  },
  uttarakhand: {
    name: "Uttarakhand",
    description: "Spiritual landscape with holy Ganges river and pilgrimage sites",
    popularPlaces: ["Rishikesh", "Haridwar", "Nainital", "Mussoorie"],
    bestTime: "March to June, September to November",
  },
  religious: {
    name: "Religious Tours",
    description: "Ancient temple complexes with pilgrims and spiritual atmosphere",
    popularPlaces: ["Char Dham", "Golden Temple", "Vaishno Devi", "Amarnath"],
    bestTime: "Year-round (varies by destination)",
  },
} as const;

export const CAB_SERVICES = {
  minimumBooking: {
    days: 6,
    nights: 5,
  },
  features: {
    common: ["Professional Driver", "Fuel Included", "Insurance Coverage", "24/7 Support"],
    premium: ["GPS Navigation", "First Aid Kit", "Mineral Water", "Mobile Charger"],
  },
} as const;

export const PRICE_RANGES = {
  budget: { min: 0, max: 10000, label: "Under ₹10,000" },
  mid: { min: 10000, max: 25000, label: "₹10,000 - ₹25,000" },
  premium: { min: 25000, max: Infinity, label: "₹25,000+" },
} as const;

export const DURATION_RANGES = {
  short: { min: 3, max: 5, label: "3-5 Days" },
  medium: { min: 6, max: 8, label: "6-8 Days" },
  long: { min: 9, max: Infinity, label: "9+ Days" },
} as const;

// Utility functions
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatPhoneNumber(phone: string): string {
  // Format +91 88720 44136 to a readable format
  return phone.replace(/(\+91)(\d{5})(\d{5})/, '$1 $2 $3');
}

export function generateWhatsAppUrl(message: string, phone: string = COMPANY_INFO.whatsapp): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function scrollToSection(sectionId: string): void {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
}

export function getDurationInDays(duration: string): number {
  const match = duration.match(/(\d+)\s*days?/i);
  return match ? parseInt(match[1], 10) : 0;
}

export function getCategoryColor(category: string): string {
  const colors = {
    himachal: 'bg-blue-100 text-blue-800',
    kashmir: 'bg-green-100 text-green-800',
    uttarakhand: 'bg-orange-100 text-orange-800',
    religious: 'bg-yellow-100 text-yellow-800',
  };
  return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
}

export function getImagePlaceholder(category: string): string {
  const placeholders = {
    himachal: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
    kashmir: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
    uttarakhand: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
    religious: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
  };
  return placeholders[category as keyof typeof placeholders] || placeholders.himachal;
}

export const SEO_DATA = {
  title: "Himalayan Sarthi - Premium Mountain Tours | Himachal Pradesh, Kashmir, Uttarakhand",
  description: "Discover Northern India with Himalayan Sarthi. Premium tour packages for Himachal Pradesh, Kashmir, Uttarakhand & Religious Tours. Cab booking available. Contact: +918872044136",
  keywords: [
    "Himalayan tours",
    "Himachal Pradesh packages",
    "Kashmir tour packages",
    "Uttarakhand tourism",
    "Religious tours India",
    "Mountain tourism",
    "Cab booking Chandigarh",
    "North India travel",
    "Shimla Manali tours",
    "Char Dham yatra",
  ],
} as const;

// Animation delays for staggered animations
export function getAnimationDelay(index: number, baseDelay: number = 0.1): string {
  return `${index * baseDelay}s`;
}

// Validation utilities
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Local storage utilities
export function saveToLocalStorage(key: string, value: any): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn('Failed to save to localStorage:', error);
  }
}

export function getFromLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.warn('Failed to read from localStorage:', error);
    return defaultValue;
  }
}

// Date utilities
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function isBusinessHours(): boolean {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();
  
  // Business hours: Mon-Sat 9 AM - 8 PM
  return day >= 1 && day <= 6 && hour >= 9 && hour < 20;
}
