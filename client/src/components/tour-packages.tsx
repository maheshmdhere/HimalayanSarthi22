import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Star } from "lucide-react";
import type { TourPackage } from "@shared/schema";

export default function TourPackages() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchFilters, setSearchFilters] = useState<any>(null);

  const { data: packages = [], isLoading } = useQuery<TourPackage[]>({
    queryKey: ["/api/packages", activeFilter],
    queryFn: async () => {
      const url = activeFilter === "all" ? "/api/packages" : `/api/packages?category=${activeFilter}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch packages");
      return response.json();
    },
  });

  const { data: searchResults } = useQuery<TourPackage[]>({
    queryKey: ["/api/search", searchFilters],
    queryFn: async () => {
      if (!searchFilters) return [];
      const params = new URLSearchParams(searchFilters);
      const response = await fetch(`/api/search?${params}`);
      if (!response.ok) throw new Error("Search failed");
      return response.json();
    },
    enabled: !!searchFilters,
  });

  // Listen for search events from Hero component and filter events from destination cards
  useEffect(() => {
    const handleSearch = (event: CustomEvent) => {
      setSearchFilters(event.detail);
      setActiveFilter("all");
    };

    const handleFilter = (event: CustomEvent) => {
      setActiveFilter(event.detail.category);
      setSearchFilters(null);
    };

    window.addEventListener("search-packages", handleSearch as EventListener);
    window.addEventListener("filter-packages", handleFilter as EventListener);
    return () => {
      window.removeEventListener("search-packages", handleSearch as EventListener);
      window.removeEventListener("filter-packages", handleFilter as EventListener);
    };
  }, []);

  const displayPackages = searchFilters ? searchResults || [] : packages;

  const filterButtons = [
    { key: "all", label: "All Packages" },
    { key: "himachal", label: "Himachal Pradesh" },
    { key: "kashmir", label: "Kashmir" },
    { key: "uttarakhand", label: "Uttarakhand" },
    { key: "religious", label: "Religious Tours" },
  ];

  const handleWhatsAppInquiry = (packageData: TourPackage) => {
    const message = `Hi! I'm interested in the "${packageData.title}" package for ${packageData.duration}. Please share more details about availability and pricing.`;
    const whatsappUrl = `https://wa.me/918872044136?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (isLoading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tour Packages</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="skeleton h-48 w-full"></div>
                <div className="p-6 space-y-4">
                  <div className="skeleton h-4 w-3/4"></div>
                  <div className="skeleton h-4 w-1/2"></div>
                  <div className="skeleton h-8 w-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="packages" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tour Packages</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {searchFilters ? "Search Results" : "Carefully crafted itineraries for unforgettable mountain adventures"}
          </p>
        </div>

        {/* Filter Tabs */}
        {!searchFilters && (
          <div className="flex flex-wrap justify-center mb-12 space-x-2">
            {filterButtons.map((filter) => (
              <Button
                key={filter.key}
                variant={activeFilter === filter.key ? "default" : "outline"}
                onClick={() => setActiveFilter(filter.key)}
                className="mb-2"
              >
                {filter.label}
              </Button>
            ))}
          </div>
        )}

        {/* Clear Search Results */}
        {searchFilters && (
          <div className="text-center mb-8">
            <Button
              variant="outline"
              onClick={() => {
                setSearchFilters(null);
                setActiveFilter("all");
              }}
            >
              Clear Search Results
            </Button>
          </div>
        )}

        {/* Tour Package Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayPackages.map((pkg, index) => (
            <Card 
              key={pkg.id} 
              className="card-hover animate-slide-up overflow-hidden" 
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="image-hover-zoom">
                <img 
                  src={pkg.imageUrl} 
                  alt={pkg.title}
                  className="w-full h-48 object-cover"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Badge 
                    variant="secondary" 
                    className={`
                      ${pkg.category === 'himachal' ? 'bg-blue-100 text-blue-800' : ''}
                      ${pkg.category === 'kashmir' ? 'bg-green-100 text-green-800' : ''}
                      ${pkg.category === 'uttarakhand' ? 'bg-orange-100 text-orange-800' : ''}
                      ${pkg.category === 'religious' ? 'bg-yellow-100 text-yellow-800' : ''}
                    `}
                  >
                    {pkg.category.charAt(0).toUpperCase() + pkg.category.slice(1)}
                  </Badge>
                  <div className="flex items-center text-yellow-400">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-gray-600 text-sm ml-1">{pkg.rating} ({pkg.reviewCount} reviews)</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{pkg.duration} | {pkg.destinations.slice(0, 3).join(" - ")}</p>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">₹{pkg.price.toLocaleString()}</span>
                    <span className="text-gray-500 text-sm ml-1">per person</span>
                    {pkg.originalPrice && (
                      <div className="text-sm text-gray-500">
                        <span className="line-through">₹{pkg.originalPrice.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <Link href={`/package/${pkg.id}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>
                    <Button 
                      size="sm"
                      onClick={() => handleWhatsAppInquiry(pkg)}
                      className="bg-green-500 hover:bg-green-600 text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {pkg.isPopular && (
                  <Badge className="mt-2 bg-red-100 text-red-800">
                    🔥 Popular Choice
                  </Badge>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {displayPackages.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No packages found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or browse all packages.</p>
          </div>
        )}
      </div>
    </section>
  );
}
