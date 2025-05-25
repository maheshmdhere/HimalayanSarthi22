import { Button } from "@/components/ui/button";
import { Mountain, MessageCircle, Car, Mail, Info } from "lucide-react";

export default function Hero() {
  const handleViewPackages = () => {
    const packagesSection = document.getElementById("packages");
    if (packagesSection) {
      packagesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleWhatsAppContact = () => {
    const message = "Hi! I'm interested in your mountain tour packages. Please share more details.";
    const whatsappUrl = `https://wa.me/918872044136?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCabBooking = () => {
    const cabSection = document.getElementById("cab-booking");
    if (cabSection) {
      cabSection.scrollIntoView({ behavior: "smooth" });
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
          
          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-lg mx-auto">
            <Button 
              onClick={handleViewPackages}
              className="w-full sm:w-auto bg-white text-primary hover:bg-gray-100 text-lg px-8 py-4 font-semibold"
            >
              <Mountain className="mr-2 h-5 w-5" />
              Explore Tour Packages
            </Button>
            
            <Button 
              onClick={handleWhatsAppContact}
              className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-4 font-semibold"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Plan Your Trip
            </Button>
          </div>
          
          {/* Quick Action Links */}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
            <button 
              onClick={handleCabBooking}
              className="text-white/80 hover:text-white transition-colors flex items-center"
            >
              <Car className="mr-1 h-4 w-4" />
              Cab Booking
            </button>
            <a 
              href="/#contact"
              className="text-white/80 hover:text-white transition-colors flex items-center"
            >
              <Mail className="mr-1 h-4 w-4" />
              Contact Us
            </a>
            <a 
              href="/about"
              className="text-white/80 hover:text-white transition-colors flex items-center"
            >
              <Info className="mr-1 h-4 w-4" />
              About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
