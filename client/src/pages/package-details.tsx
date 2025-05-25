import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { TourPackage } from "@shared/schema";

export default function PackageDetails() {
  const [, params] = useRoute("/package/:id");
  const packageId = params?.id;

  const { data: tourPackage, isLoading, error } = useQuery<TourPackage>({
    queryKey: [`/api/packages/${packageId}`],
    enabled: !!packageId,
  });

  const handleWhatsAppBooking = () => {
    if (tourPackage) {
      const message = `Hi! I'm interested in booking the "${tourPackage.title}" package for ${tourPackage.duration}. Please share more details about availability and pricing.`;
      const whatsappUrl = `https://wa.me/918872044136?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-64 bg-gray-300 rounded-lg mb-8"></div>
            <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              </div>
              <div className="h-64 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !tourPackage) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card>
            <CardContent className="pt-6 text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Package Not Found</h1>
              <p className="text-gray-600 mb-6">The requested tour package could not be found.</p>
              <Button onClick={() => window.history.back()}>Go Back</Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Image */}
        <div className="relative rounded-2xl overflow-hidden mb-8 animate-fade-in">
          <img 
            src={tourPackage.imageUrl} 
            alt={tourPackage.title}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
            <div className="absolute bottom-6 left-6 text-white">
              <Badge className="mb-2 bg-white/20 text-white border-white/30">
                {tourPackage.category.charAt(0).toUpperCase() + tourPackage.category.slice(1)}
              </Badge>
              <h1 className="text-3xl md:text-5xl font-bold mb-2">{tourPackage.title}</h1>
              <p className="text-lg opacity-90">{tourPackage.duration}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <Card className="animate-slide-up">
              <CardHeader>
                <CardTitle>Package Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{tourPackage.description}</p>
                
                <div className="mt-6 flex items-center space-x-4">
                  <div className="flex items-center text-yellow-500">
                    <span className="text-lg">⭐</span>
                    <span className="ml-1 font-semibold">{tourPackage.rating}</span>
                  </div>
                  <span className="text-gray-500">({tourPackage.reviewCount} reviews)</span>
                  {tourPackage.isPopular && (
                    <Badge variant="secondary">Popular Choice</Badge>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Destinations */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <CardHeader>
                <CardTitle>Destinations Covered</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {tourPackage.destinations.map((destination, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-3 text-center">
                      <span className="font-medium text-gray-900">{destination}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Itinerary */}
            <Card className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <CardHeader>
                <CardTitle>Day-wise Itinerary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tourPackage.itinerary.map((day, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700">{day}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <CardHeader>
                  <CardTitle className="text-green-600">What's Included</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tourPackage.inclusions.map((inclusion, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-gray-700">{inclusion}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <CardHeader>
                  <CardTitle className="text-red-600">What's Not Included</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tourPackage.exclusions.map((exclusion, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="text-red-500">✗</span>
                        <span className="text-gray-700">{exclusion}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <Card className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
                <CardHeader>
                  <CardTitle>Book This Package</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="flex items-baseline justify-center space-x-2">
                      <span className="text-3xl font-bold text-primary">₹{tourPackage.price.toLocaleString()}</span>
                      <span className="text-gray-500">per person</span>
                    </div>
                    {tourPackage.originalPrice && (
                      <p className="text-sm text-gray-500 mt-1">
                        <span className="line-through">₹{tourPackage.originalPrice.toLocaleString()}</span>
                        <span className="ml-2 text-green-600 font-semibold">
                          Save ₹{(tourPackage.originalPrice - tourPackage.price).toLocaleString()}
                        </span>
                      </p>
                    )}
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-semibold">{tourPackage.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-semibold capitalize">{tourPackage.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rating:</span>
                      <span className="font-semibold">{tourPackage.rating} ⭐</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <Button 
                      onClick={handleWhatsAppBooking}
                      className="w-full bg-green-500 hover:bg-green-600 text-white"
                    >
                      📱 Book via WhatsApp
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => {
                        const phone = "tel:+918872044136";
                        window.open(phone);
                      }}
                    >
                      📞 Call Now
                    </Button>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 mb-2">Quick Support</h4>
                    <p className="text-sm text-blue-700 mb-2">
                      Get instant responses to your queries from our travel experts.
                    </p>
                    <p className="text-sm text-blue-600">
                      📧 support@himalayansarthi.in<br />
                      📍 Based in Chandigarh
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
