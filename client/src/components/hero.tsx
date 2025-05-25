import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import type { TourPackage } from "@shared/schema";

export default function Hero() {
  const [destination, setDestination] = useState("");
  const [duration, setDuration] = useState("");
  const [budget, setBudget] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (destination && destination !== "all") params.append("destination", destination);
    if (duration && duration !== "all") params.append("duration", duration);
    if (budget && budget !== "all") params.append("budget", budget);
    
    // Scroll to packages section with search results
    const packagesSection = document.getElementById("packages");
    if (packagesSection) {
      packagesSection.scrollIntoView({ behavior: "smooth" });
      // Trigger search in TourPackages component
      window.dispatchEvent(new CustomEvent("search-packages", {
        detail: { destination, duration, budget }
      }));
    }
  };

  return (
    <section className="relative bg-hero-gradient text-white overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')"
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Discover the Majestic 
            <span className="text-yellow-400"> Himalayas</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
            Premium mountain tourism experiences across Northern India. From Kashmir's valleys to Himachal's peaks, we craft unforgettable journeys.
          </p>
          
          {/* Quick Search Bar */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl p-4 md:p-6 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 block">Destination</label>
                <Select onValueChange={setDestination}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Destination" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Destinations</SelectItem>
                    <SelectItem value="himachal">Himachal Pradesh</SelectItem>
                    <SelectItem value="kashmir">Kashmir</SelectItem>
                    <SelectItem value="uttarakhand">Uttarakhand</SelectItem>
                    <SelectItem value="religious">Religious Tours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 block">Duration</label>
                <Select onValueChange={setDuration}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any Duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Duration</SelectItem>
                    <SelectItem value="3-5">3-5 Days</SelectItem>
                    <SelectItem value="6-8">6-8 Days</SelectItem>
                    <SelectItem value="9-plus">9+ Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 block">Budget</label>
                <Select onValueChange={setBudget}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Budget</SelectItem>
                    <SelectItem value="under-10000">Under ₹10,000</SelectItem>
                    <SelectItem value="10000-25000">₹10,000 - ₹25,000</SelectItem>
                    <SelectItem value="25000-plus">₹25,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 block">&nbsp;</label>
                <Button 
                  onClick={handleSearch}
                  className="w-full bg-primary hover:bg-primary/90 text-white"
                >
                  <span className="mr-2">🔍</span>Search Tours
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
