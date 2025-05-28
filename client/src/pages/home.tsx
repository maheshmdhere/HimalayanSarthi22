import { useState, useEffect } from "react";
import { MessageCircle, ArrowUp, Users, Shield, Headphones, Tag } from "lucide-react";
import Header from "@/components/header";
import Hero from "@/components/hero";
import TourPackages from "@/components/tour-packages";
import CustomerReviews from "@/components/customer-reviews";
import CabBooking from "@/components/cab-booking";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollPercentage = (scrolled / (documentHeight - windowHeight)) * 100;

      setShowBackToTop(scrollPercentage > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero />
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Destinations</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Explore the most beautiful regions of Northern India with our carefully curated travel experiences</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  name: "Himachal Pradesh",
                  packages: "8 Tour Packages",
                  image: "/media/manali.jpg",
                  category: "himachal"
                },
                {
                  name: "Kashmir",
                  packages: "7 Tour Packages",
                  image: "media/kashmir.jpeg",
                  category: "kashmir"
                },
                {
                  name: "Uttarakhand",
                  packages: "8 Tour Packages",
                  image: "media/uttarakhand.jpg",
                  category: "uttarakhand"
                },
                {
                  name: "Religious Tours",
                  packages: "7 Tour Packages",
                  image: "media/shimla amritsar.jpg",
                  category: "religious"
                }
              ].map((destination, index) => (
                <div 
                  key={destination.category} 
                  className="group cursor-pointer animate-slide-up" 
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => {
                    const packagesSection = document.getElementById("packages");
                    if (packagesSection) {
                      packagesSection.scrollIntoView({ behavior: "smooth" });
                      // Trigger category filter
                      setTimeout(() => {
                        window.dispatchEvent(new CustomEvent("filter-packages", {
                          detail: { category: destination.category }
                        }));
                      }, 500);
                    }
                  }}
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-lg image-hover-zoom">
                    <img 
                      src={destination.image} 
                      alt={`${destination.name} mountains`} 
                      className="w-full h-60 object-cover transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                      <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="text-xl font-bold mb-1">{destination.name}</h3>
                        <p className="text-sm opacity-90">{destination.packages}</p>
                      </div>
                      <div className="absolute top-4 right-4 bg-white/20 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-sm">→</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <TourPackages />
        <CabBooking />

        {/* Why Choose Us Section */}
        <section className="py-16 bg-hero-gradient text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Himalayan Sarthi?</h2>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">Your trusted partner for authentic mountain experiences across Northern India</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Shield,
                  title: "Local Expertise",
                  description: "15+ years of mountain tourism experience with deep local knowledge"
                },
                {
                  icon: Users,
                  title: "Happy Travelers",
                  description: "10,000+ satisfied customers with 4.8+ star average rating"
                },
                {
                  icon: Headphones,
                  title: "24/7 Support",
                  description: "Round-the-clock customer support during your entire journey"
                },
                {
                  icon: Tag,
                  title: "Best Prices",
                  description: "Competitive pricing with no hidden charges or booking fees"
                }
              ].map((feature, index) => (
                <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="bg-white/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-blue-100">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Travelers Say</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Real experiences from our valued customers across the beautiful mountains of Northern India</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Rajesh Sharma",
                  tour: "Kashmir Valley Tour",
                  rating: 5,
                  review: "Absolutely wonderful experience! The Kashmir package was perfectly organized. Our driver was professional and the itinerary was well-planned. Highly recommend!"
                },
                {
                  name: "Priya Gupta",
                  tour: "Shimla Manali Package",
                  rating: 5,
                  review: "Family trip to Himachal was amazing! Kids loved Manali and Solang Valley. The cab service was excellent and very comfortable for long journeys."
                },
                {
                  name: "Anil Kumar",
                  tour: "Religious Tour Package",
                  rating: 5,
                  review: "The Char Dham yatra was spiritually fulfilling. Himalayan Sarthi took care of every detail. Professional service and fair pricing. Will book again!"
                }
              ].map((testimonial, index) => (
                <div key={index} className="bg-gray-50 rounded-2xl p-6 card-hover animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-lg">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">"{testimonial.review}"</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                      <span className="text-primary font-semibold">{testimonial.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.tour}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CustomerReviews />

        <ContactSection />
      </main>
      <Footer />

      {/* Floating WhatsApp Button - Left Side */}
      <div className="fixed bottom-6 left-6 z-50">
        <a 
          href="https://wa.me/918872044136" 
          className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group whatsapp-float"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="ml-3 font-medium hidden group-hover:inline-block">Chat with us</span>
        </a>
      </div>

      {/* Floating Back to Top Button - Right Side */}
      <div className={`fixed bottom-6 right-6 z-50 ${showBackToTop ? 'opacity-100' : 'opacity-0 pointer-events-none'} transition-opacity duration-300`}>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-primary hover:bg-primary/90 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
        >
          <ArrowUp className="h-6 w-6" />
          <span className="ml-3 font-medium hidden group-hover:inline-block">Back to top</span>
        </button>
      </div>
    </div>
  );
}