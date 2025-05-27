import { Link } from "wouter";
import logoPath from "../../../1000139216-removebg-preview.webp";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Tour Packages", href: "/#packages" },
    { name: "Cab Booking", href: "/#cab-booking" },
    { name: "About Us", href: "/#about" },
    { name: "Contact", href: "/#contact" },
    { name: "Terms & Conditions", href: "#" },
    { name: "Privacy Policy", href: "#" },
  ];

  const destinations = [
    { name: "Himachal Pradesh", href: "/#packages" },
    { name: "Kashmir", href: "/#packages" },
    { name: "Uttarakhand", href: "/#packages" },
    { name: "Religious Tours", href: "/#packages" },
    { name: "Shimla Manali", href: "/#packages" },
    { name: "Dharamshala", href: "/#packages" },
  ];

  const socialLinks = [
    { name: "Facebook", href: "#", icon: "📘" },
    { name: "Instagram", href: "#", icon: "📷" },
    { name: "YouTube", href: "#", icon: "📺" },
    { name: "WhatsApp", href: "https://wa.me/918872044136", icon: "📱" },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center mb-4">
              <img 
                src={logoPath} 
                alt="Himalayan Sarthi" 
                className="h-8 w-auto mr-3 filter brightness-0 invert"
              />
            </Link>
            <p className="text-gray-300 mb-4 max-w-md">
              Your trusted partner for authentic mountain tourism experiences across Northern India. 
              Creating unforgettable journeys since 2008.
            </p>
            <div className="flex space-x-4 mb-6">
              
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors text-xl"
                  target={social.name === "WhatsApp" ? "_blank" : "_self"}
                  rel={social.name === "WhatsApp" ? "noopener noreferrer" : ""}
                  aria-label={social.name}
                >
                  <span>{social.icon}</span>
                </a>
              ))}
              </div>

                {/* Payment QR Code */}
                <div className="max-w-xs">
                  <h4 className="text-white font-semibold mb-3">Quick Payment</h4>
                  <div className="bg-white p-3 rounded-lg inline-block">
                    <img 
                      src="/media/qrcode.webp" 
                      alt="Payment QR Code - UPI ID: sharmaaney7-2@oksbi" 
                      className="w-32 h-32 object-contain"
                    />
                  </div>
                  <p className="text-gray-400 text-sm mt-2">
                    Himalayan Sarthi<br />
                    UPI ID: sharmaaney7-2@oksbi
                  </p>
                  
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Destinations</h3>
            <ul className="space-y-2">
              {destinations.map((destination) => (
                <li key={destination.name}>
                  <a
                    href={destination.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {destination.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Himalayan Sarthi. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span className="text-gray-400 text-sm">Designed for mountain lovers</span>
            <div className="flex items-center text-yellow-400">
              <span className="text-sm mr-1">🏔️</span>
              <span className="text-sm">Premium Tours</span>
            </div>
          </div>
        </div>

        {/* SEO Footer Content */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm text-gray-400">
            <div>
              <h4 className="font-semibold text-white mb-2">About Himalayan Sarthi</h4>
              <p>
                Based in Chandigarh, we specialize in premium mountain tourism across Northern India. 
                Our expert team crafts personalized travel experiences for Himachal Pradesh, Kashmir, 
                Uttarakhand, and religious destinations.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Our Services</h4>
              <p>
                Complete tour packages, professional cab services, accommodation booking, 
                guided tours, adventure activities, and 24/7 customer support for all your 
                mountain travel needs.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Contact Info</h4>
              <p>
                📧 sharmaaney7@gmail.com<br />
                📱 <a 
                  href="https://wa.me/918872044136" 
                  className="text-green-600 hover:text-green-700 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +91 88720 44136
                </a><br />
                📍 Chandigarh, India<br />
                🕒 Mon-Sun: 9 AM - 8 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
