import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Luggage, Star, Calendar, UserCheck, Shield } from "lucide-react";
import type { CabService } from "@shared/schema";

export default function CabBooking() {
  const { data: cabServices = [], isLoading } = useQuery<CabService[]>({
    queryKey: ["/api/cabs"],
  });

  const handleBookCab = (cab: CabService) => {
    const message = `Hi! I'm interested in booking a ${cab.name} for my trip. Please share more details about availability and pricing for minimum 6 days/5 nights.`;
    const whatsappUrl = `https://wa.me/918872044136?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const getCardColor = (type: string) => {
    switch (type) {
      case 'sedan': return 'from-blue-50 to-blue-100 border-blue-200';
      case 'ertiga': return 'from-green-50 to-green-100 border-green-200';
      case 'crysta': return 'from-purple-50 to-purple-100 border-purple-200';
      case 'highcross': return 'from-amber-50 to-amber-100 border-amber-200';
      default: return 'from-gray-50 to-gray-100 border-gray-200';
    }
  };

  const getButtonColor = (type: string) => {
    switch (type) {
      case 'sedan': return 'bg-blue-600 hover:bg-blue-700';
      case 'ertiga': return 'bg-green-600 hover:bg-green-700';
      case 'crysta': return 'bg-purple-600 hover:bg-purple-700';
      case 'highcross': return 'bg-amber-600 hover:bg-amber-700';
      default: return 'bg-gray-600 hover:bg-gray-700';
    }
  };

  if (isLoading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cab Booking Services</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="rounded-2xl p-6 border">
                <div className="skeleton h-32 w-full rounded-lg mb-4"></div>
                <div className="skeleton h-4 w-3/4 mb-2"></div>
                <div className="skeleton h-4 w-1/2 mb-4"></div>
                <div className="skeleton h-8 w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="cab-booking" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cab Booking Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional transportation for your mountain adventures. Minimum 6 days / 5 nights booking required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cabServices.map((cab, index) => (
            <Card 
              key={cab.id} 
              className={`bg-gradient-to-br ${getCardColor(cab.type)} card-hover animate-slide-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="image-hover-zoom mb-4">
                  <img 
                    src={cab.imageUrl} 
                    alt={`${cab.name} cab service`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{cab.name}</h3>
                
                <div className="space-y-2 mb-4">
                  <p className="text-sm text-gray-600 flex items-center">
                    <Users className="mr-2 h-4 w-4" />{cab.passengers} Passengers
                  </p>
                  <p className="text-sm text-gray-600 flex items-center">
                    <Luggage className="mr-2 h-4 w-4" />{cab.luggage} Bags
                  </p>
                  <div className="text-sm text-gray-600">
                    <div className="flex items-center mb-1">
                      <Star className="mr-2 h-4 w-4" />Features:
                    </div>
                    <div className="ml-6 space-y-1">
                      {cab.features.map((feature, index) => (
                        <div key={index} className="text-xs text-gray-500">• {feature}</div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold mb-2" style={{ 
                    color: cab.type === 'sedan' ? '#2563eb' : 
                           cab.type === 'ertiga' ? '#16a34a' :
                           cab.type === 'crysta' ? '#9333ea' : '#d97706'
                  }}>
                    ₹{cab.dailyRate.toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-500 mb-4">per day</p>
                  
                  <Button 
                    onClick={() => handleBookCab(cab)}
                    className={`w-full text-white transition-colors ${getButtonColor(cab.type)}`}
                  >
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Booking Information */}
        <div className="mt-12 bg-gray-50 rounded-2xl p-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="mb-4">
                <Calendar className="h-12 w-12 text-primary mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Minimum Booking</h3>
              <p className="text-gray-600">6 Days / 5 Nights minimum booking required for all vehicles</p>
            </div>
            <div>
              <div className="mb-4">
                <UserCheck className="h-12 w-12 text-primary mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Professional Drivers</h3>
              <p className="text-gray-600">Experienced local drivers with mountain route expertise</p>
            </div>
            <div>
              <div className="mb-4">
                <Shield className="h-12 w-12 text-primary mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Fully Insured</h3>
              <p className="text-gray-600">Comprehensive insurance coverage for passenger safety</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
