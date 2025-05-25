import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function About() {
  const handleWhatsAppContact = () => {
    const message = "Hi! I'd like to know more about Himalayan Sarthi's services and experience.";
    const whatsappUrl = `https://wa.me/918872044136?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-12">
        {/* Hero Section */}
        <section className="bg-hero-gradient text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              About Himalayan Sarthi
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Your trusted partner for authentic mountain tourism experiences across Northern India since 2008
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-in-left">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
                <div className="space-y-4 text-gray-700">
                  <p className="text-lg">
                    Founded in 2008 in the beautiful city of Chandigarh, Himalayan Sarthi began with a simple vision: 
                    to share the breathtaking beauty and rich culture of Northern India's mountain regions with travelers 
                    from around the world.
                  </p>
                  <p>
                    Over the years, we have evolved from a small local tour operator to a trusted name in mountain tourism, 
                    serving thousands of happy travelers who have experienced the magic of the Himalayas through our 
                    carefully crafted journeys.
                  </p>
                  <p>
                    Our deep-rooted connections with local communities, extensive knowledge of mountain routes, and 
                    commitment to sustainable tourism practices have made us the preferred choice for discerning travelers 
                    seeking authentic mountain experiences.
                  </p>
                </div>
              </div>
              <div className="animate-slide-up">
                <img 
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Mountain landscape representing our journey"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Mission & Vision</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="card-hover animate-slide-up">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Our Mission</h3>
                  <p className="text-gray-700">
                    To provide exceptional mountain tourism experiences that connect travelers with the natural beauty, 
                    cultural heritage, and spiritual essence of Northern India while promoting responsible and sustainable travel practices.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-hover animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <CardContent className="p-8 text-center">
                  <div className="text-4xl mb-4">👁️</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Our Vision</h3>
                  <p className="text-gray-700">
                    To be the leading mountain tourism company in Northern India, recognized for our commitment to quality, 
                    authenticity, and customer satisfaction while contributing to the economic development of mountain communities.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Himalayan Sarthi?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our commitment to excellence and deep mountain expertise sets us apart
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: "🏔️",
                  title: "15+ Years Experience",
                  description: "Deep expertise in mountain tourism with extensive knowledge of local routes, weather patterns, and cultural nuances."
                },
                {
                  icon: "👥",
                  title: "10,000+ Happy Travelers",
                  description: "Successfully organized memorable journeys for thousands of travelers with a 4.8+ star average rating."
                },
                {
                  icon: "🤝",
                  title: "Local Partnerships",
                  description: "Strong relationships with local communities, ensuring authentic experiences and supporting local economies."
                },
                {
                  icon: "🛡️",
                  title: "Safety First",
                  description: "Comprehensive safety protocols, experienced guides, and 24/7 support for worry-free mountain adventures."
                },
                {
                  icon: "🌱",
                  title: "Sustainable Tourism",
                  description: "Committed to responsible travel practices that preserve the natural beauty and cultural heritage of mountain regions."
                },
                {
                  icon: "🎧",
                  title: "24/7 Customer Support",
                  description: "Round-the-clock assistance before, during, and after your journey to ensure a seamless travel experience."
                }
              ].map((feature, index) => (
                <Card key={index} className="card-hover animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl mb-4">{feature.icon}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Commitment</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Based in Chandigarh, we serve travelers across Northern India with dedication and expertise
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="card-hover animate-slide-up">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-4">📍</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Based in Chandigarh</h3>
                  <p className="text-gray-600 text-sm">
                    Strategically located to serve all major mountain destinations in Himachal Pradesh, Kashmir, and Uttarakhand.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-hover animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-4">🏅</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Quality Assurance</h3>
                  <p className="text-gray-600 text-sm">
                    Every aspect of your journey is carefully planned and executed to ensure the highest standards of quality and satisfaction.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-hover animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-4">💝</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Personalized Service</h3>
                  <p className="text-gray-600 text-sm">
                    We understand that every traveler is unique, and we tailor our services to match your specific interests and preferences.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 bg-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Mountain Adventure?</h2>
            <p className="text-xl mb-8 opacity-90">
              Let us help you create unforgettable memories in the beautiful mountains of Northern India
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleWhatsAppContact}
                className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 py-3"
              >
                📱 Contact us on WhatsApp
              </Button>
              <Button 
                variant="outline" 
                className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-3"
                onClick={() => window.location.href = "/#packages"}
              >
                View Tour Packages
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}