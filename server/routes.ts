import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInquirySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Tour Packages Routes
  app.get("/api/packages", async (req, res) => {
    try {
      const category = req.query.category as string;
      let packages;
      
      if (category && category !== 'all') {
        packages = await storage.getTourPackagesByCategory(category);
      } else {
        packages = await storage.getTourPackages();
      }
      
      res.json(packages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tour packages" });
    }
  });

  app.get("/api/packages/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const tourPackage = await storage.getTourPackage(id);
      
      if (!tourPackage) {
        return res.status(404).json({ message: "Tour package not found" });
      }
      
      res.json(tourPackage);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tour package" });
    }
  });

  // Cab Services Routes
  app.get("/api/cabs", async (req, res) => {
    try {
      const cabServices = await storage.getCabServices();
      res.json(cabServices);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cab services" });
    }
  });

  app.get("/api/cabs/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const cabService = await storage.getCabService(id);
      
      if (!cabService) {
        return res.status(404).json({ message: "Cab service not found" });
      }
      
      res.json(cabService);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cab service" });
    }
  });

  // Inquiry Routes
  app.post("/api/inquiries", async (req, res) => {
    try {
      const validatedData = insertInquirySchema.parse(req.body);
      const inquiry = await storage.createInquiry(validatedData);
      res.status(201).json(inquiry);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid inquiry data", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create inquiry" });
    }
  });

  app.get("/api/inquiries", async (req, res) => {
    try {
      const inquiries = await storage.getInquiries();
      res.json(inquiries);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch inquiries" });
    }
  });

  // Search endpoint
  app.get("/api/search", async (req, res) => {
    try {
      const { destination, duration, budget } = req.query;
      let packages = await storage.getTourPackages();
      
      // Filter by destination/category
      if (destination && destination !== 'all') {
        packages = packages.filter(pkg => 
          pkg.category === destination || 
          pkg.destinations.some(dest => 
            dest.toLowerCase().includes((destination as string).toLowerCase())
          )
        );
      }
      
      // Filter by budget
      if (budget) {
        const budgetFilter = budget as string;
        packages = packages.filter(pkg => {
          if (budgetFilter === 'under-10000') return pkg.price < 10000;
          if (budgetFilter === '10000-25000') return pkg.price >= 10000 && pkg.price <= 25000;
          if (budgetFilter === '25000-plus') return pkg.price > 25000;
          return true;
        });
      }
      
      // Filter by duration (rough implementation)
      if (duration) {
        const durationFilter = duration as string;
        packages = packages.filter(pkg => {
          const days = parseInt(pkg.duration.split(' ')[0]);
          if (durationFilter === '3-5') return days >= 3 && days <= 5;
          if (durationFilter === '6-8') return days >= 6 && days <= 8;
          if (durationFilter === '9-plus') return days >= 9;
          return true;
        });
      }
      
      res.json(packages);
    } catch (error) {
      res.status(500).json({ message: "Search failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
