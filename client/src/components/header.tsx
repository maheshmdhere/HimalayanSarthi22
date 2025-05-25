import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Phone, Menu } from "lucide-react";
import logoPath from "../../../1000139216-removebg-preview.webp";

export default function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Tour Packages", href: "/#packages" },
    { name: "Cab Booking", href: "/#cab-booking" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/#contact" },
  ];



  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center">
            <img 
              src={logoPath} 
              alt="Himalayan Sarthi Logo" 
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Contact Number - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="tel:+918872044136"
              className="flex items-center text-primary hover:text-primary/80 font-medium transition-colors"
            >
              <Phone className="mr-2 h-4 w-4" />
              +91 88720 44136
            </a>
          </div>

          {/* Mobile menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="text-gray-700 hover:text-primary block px-3 py-2 rounded-md text-base font-medium"
                    >
                      {item.name}
                    </a>
                  ))}
                  <a 
                    href="tel:+918872044136"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center text-primary hover:text-primary/80 font-medium mx-3 mt-4 p-3 border border-primary rounded-md transition-colors"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    +91 88720 44136
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
