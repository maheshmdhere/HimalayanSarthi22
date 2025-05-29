import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { MapPin, Mail, MessageCircle, Clock } from "lucide-react";
import { generateWhatsAppUrl, COMPANY_INFO } from "@/lib/data";
import type { InsertInquiry } from "@shared/schema";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    destination: "",
    message: "",
  });
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const inquiryMutation = useMutation({
    mutationFn: async (data: InsertInquiry) => {
      return await apiRequest("POST", "/api/inquiries", data);
    },
    onSuccess: () => {
      // Create WhatsApp message with inquiry details
      const whatsappMessage = `🔔 NEW INQUIRY - Himalayan Sarthi

👤 Customer Details:
Name: ${formData.firstName} ${formData.lastName}
📧 Email: ${formData.email}
📱 Phone: ${formData.phone}
🏔️ Interested Destination: ${formData.destination || "Not specified"}

💬 Message:
${formData.message || "No additional message"}

📅 Inquiry Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

Please follow up with this customer soon!`;

      // Open WhatsApp with the inquiry details
      const whatsappUrl = generateWhatsAppUrl(whatsappMessage, COMPANY_INFO.whatsapp);
      window.open(whatsappUrl, '_blank');

      toast({
        title: "Inquiry Sent Successfully!",
        description: "WhatsApp opened with customer details. We'll also get back to you within 24 hours.",
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        destination: "",
        message: "",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/inquiries"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Send Inquiry",
        description: error.message || "Please try again later or contact us via WhatsApp.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      toast({
        title: "Missing Required Fields",
        description: "Please fill in all required fields marked with *",
        variant: "destructive",
      });
      return;
    }

    inquiryMutation.mutate(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleWhatsAppQuickChat = () => {
    const message = "Hi Himalayan Sarthi, I'm interested in your tour packages. Please share more details.";
    const whatsappUrl = `https://wa.me/918872044136?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to start your mountain adventure? Contact us for personalized tour packages and instant quotes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8 animate-slide-in-left">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="bg-primary/10 rounded-full p-3 mr-4">
                    <MapPin className="text-primary h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Location</p>
                    <p className="text-gray-600">Chandigarh, India</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-green-100 rounded-full p-3 mr-4">
                    <Mail className="text-green-600 h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a 
                      href="mailto:sharmaaney7@gmail.com" 
                      className="text-green-600 hover:text-green-700 transition-colors"
                    >
                      sharmaaney7@gmail.com
                    </a>
                    <a 
                      href="mailto:himalayansaarthi@gmail.com" 
                      className="text-green-600 hover:text-green-700 transition-colors block"
                    >
                      himalayansaarthi@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-green-100 rounded-full p-3 mr-4">
                    <MessageCircle className="text-green-600 h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Call & WhatsApp</p>
                    <a 
                      href="https://wa.me/918872044136" 
                      className="text-green-600 hover:text-green-700 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      +91 88720 44136
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-blue-100 rounded-full p-3 mr-4">
                    <Clock className="text-blue-600 h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Business Hours</p>
                    <p className="text-gray-600">Mon - Sun: 9:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Contact */}
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Quick Inquiry via WhatsApp</h4>
                <p className="text-gray-600 mb-4">
                  Get instant responses to your queries. Our travel experts are available to help you plan your perfect mountain getaway.
                </p>
                <Button 
                  onClick={handleWhatsAppQuickChat}
                  className="bg-green-500 hover:bg-green-600 text-white w-full sm:w-auto"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Start WhatsApp Chat
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Inquiry Form */}
          <Card className="shadow-lg animate-slide-up">
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      placeholder="Enter your first name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      placeholder="Enter your last name"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="Enter your phone number"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="destination">Interested Destination</Label>
                  <Select onValueChange={(value) => handleInputChange("destination", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Destination" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="himachal">Himachal Pradesh</SelectItem>
                      <SelectItem value="kashmir">Kashmir</SelectItem>
                      <SelectItem value="uttarakhand">Uttarakhand</SelectItem>
                      <SelectItem value="religious">Religious Tours</SelectItem>
                      <SelectItem value="cab-only">Cab Booking Only</SelectItem>
                      <SelectItem value="custom">Custom Package</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Tell us about your travel plans, group size, budget, etc."
                    rows={4}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={inquiryMutation.isPending}
                >
                  {inquiryMutation.isPending ? "Sending..." : "Send Inquiry"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
