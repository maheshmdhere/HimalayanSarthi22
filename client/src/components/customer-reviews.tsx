import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Review {
  id: number;
  name: string;
  avatar: string;
  reviewCount: string;
  photoCount?: string;
  rating: number;
  timeAgo: string;
  review: string;
  isNew?: boolean;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Pankaj Poddar",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face",
    reviewCount: "11 reviews",
    rating: 5,
    timeAgo: "a year ago",
    review: "Excellent service. Highly recommended for family vacation with Himalayan Sarthi. Trust worthy. Me and my family were very happy with their service and will plan trip with them. Enjoyed s lot. Aney Sharma Ji was very supportive and excellent human being."
  },
  {
    id: 2,
    name: "Debarpita Bhattacharya",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face",
    reviewCount: "32 reviews",
    photoCount: "252 photos",
    rating: 5,
    timeAgo: "2 years ago",
    review: "Sharmaji has been very patient and considering with our requirements. Rishu, who took us on the trip, is excellent. Very soft spoken, humble, sweet and care-free. We faced no problem during the trip rather because of Himalayan Sarthi we had a very smooth and relaxing trip."
  },
  {
    id: 3,
    name: "Vishal Patel",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face",
    reviewCount: "15 reviews",
    photoCount: "43 photos",
    rating: 5,
    timeAgo: "2 years ago",
    review: "We had planned our offbeat Himachal trip during the Dussehra week of 2022. We had shared our itinerary with Mr Aney Sharma (Himalayan Sarathi). He stuck to his word during our frequent interactions before the journey and delivered the same."
  },
  {
    id: 4,
    name: "Ansar pathan",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face",
    reviewCount: "209 reviews",
    photoCount: "51 photos",
    rating: 5,
    timeAgo: "a year ago",
    review: "It's a good tour to Shimla Manali with Mr Sharma he is very good nature person in 6 days trip he covered all places of Shimla Manali his driving skill are good and very happy with service offered by Himalayan Sarthi Tour & Travels"
  },
  {
    id: 5,
    name: "Dharmendra Joshi",
    avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=64&h=64&fit=crop&crop=face",
    reviewCount: "5 reviews",
    photoCount: "5 photos",
    rating: 5,
    timeAgo: "4 years ago",
    review: "We really enjoyed visiting Himachal pradesh with Himalayan sarthi tours & travels. It was very memorable experience because of them. Driving was very safe and also gave us enough time to explore."
  },
  {
    id: 6,
    name: "Satish Kumar Koundal",
    avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=64&h=64&fit=crop&crop=face",
    reviewCount: "6 reviews",
    photoCount: "2 photos",
    rating: 5,
    timeAgo: "3 days ago",
    review: "Mr.Aney ,the kind of person is rarely meet with so much of Gentleness and soft spoken.Our associations with Ajay ji was wonderful.",
    isNew: true
  },
  {
    id: 7,
    name: "Alpana Chauhan",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face",
    reviewCount: "4 reviews",
    photoCount: "1 photo",
    rating: 5,
    timeAgo: "a year ago",
    review: "I have travelled with a Himalayan tour. My short tour was very fantastic.. It had a very great experience over...safe too.."
  }
];

export default function CustomerReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 4000); // Change review every 4 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            What Our Customers Say
          </h2>
          
          {/* Google-style Rating Widget */}
          <div className="inline-block bg-white rounded-lg shadow-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Himalayan Sarthi Tours & Travels
            </h3>
            <div className="flex items-center justify-center mb-2">
              <span className="text-2xl font-bold text-gray-900 mr-2">4.8</span>
              <div className="flex items-center">
                {[...Array(4)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                  />
                ))}
                <Star className="w-5 h-5 text-yellow-400 fill-current opacity-50" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              powered by{" "}
              <span className="font-medium">
                <span style={{ color: "#6186ec" }}>G</span>
                <span style={{ color: "#cd523f" }}>o</span>
                <span style={{ color: "#eabe43" }}>o</span>
                <span style={{ color: "#6186ec" }}>g</span>
                <span style={{ color: "#63a45d" }}>l</span>
                <span style={{ color: "#cd523f" }}>e</span>
              </span>
            </p>
            <a 
              href="https://search.google.com/local/writereview?placeid=ChIJ4wIyREe_DzkRK-LLCjKVyVk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Review us on Google
            </a>
          </div>
        </div>

        {/* Auto-playing Review Cards */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {reviews.map((review) => (
              <div key={review.id} className="w-full flex-shrink-0 px-4">
                <Card className="max-w-2xl mx-auto shadow-lg">
                  <CardContent className="p-6">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="w-12 h-12 rounded-full object-cover mr-4"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {review.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {review.reviewCount}
                            {review.photoCount && ` • ${review.photoCount}`}
                          </p>
                        </div>
                      </div>
                      {review.isNew && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-medium">
                          NEW
                        </span>
                      )}
                    </div>

                    {/* Rating and Time */}
                    <div className="flex items-center mb-4">
                      <div className="flex items-center mr-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 text-yellow-400 fill-current"
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">{review.timeAgo}</span>
                    </div>

                    {/* Review Text */}
                    <p className="text-gray-700 leading-relaxed">
                      {review.review}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
          
          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}