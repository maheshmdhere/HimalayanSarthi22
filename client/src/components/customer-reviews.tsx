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
    name: "Debarpita Bhattacharya",
    avatar: "/media/deb.png",
    reviewCount: "11 reviews",
    rating: 5,
    timeAgo: "3 years ago",
    review: "Sharmaji has been very patient and considering with our requirements. Rishu, who took us on the trip, is excellent. Very soft spoken, humble, sweet and care-free. We faced no problem during the trip rather because of Himalayan Sarthi we had a very smooth and relaxing trip. I would definitely recommend Himalyan Sarthi to those who are willing to visit Himachal with absolutely no worries, tension or problems.Thank you Sharmaji and Rishu for such wonderful experience! Thanks a lot!!"
  },
  {
    id: 2,
    name: "Vishal Patel",
    avatar: "/media/vishal.png",
    reviewCount: "32 reviews",
    photoCount: "252 photos",
    rating: 5,
    timeAgo: "3 years ago",
    review: "We had planned our offbeat Himachal trip during the Dussehra week of 2022. We had shared our itinerary with Mr Aney Sharma (Himalayan Sarathi). He stuck to his word during our frequent interactions  before the journey and delivered the same. Rishu was the driver who was allocated to us for the trip. Rishu welcomed us at the Chandigarh station. He is driver cum guide, always smiling and tried as much as possible to accommodate our requests. He made sure that he didn't disappoint us. We hired an Innova, which was in very good condition. I would highly recommend Himalayan Sarathi for safe travel trips."
  },
  {
    id: 3,
    name: "Pankaj Poddar",
    avatar: "/media/pankaj.png",
    reviewCount: "15 reviews",
    photoCount: "43 photos",
    rating: 5,
    timeAgo: "a year ago",
    review: "Excellent service. Highly recommended for family vacation with Himalayan Sarthi. Trust worthy. Me and my family was very happy with their service. Again will plan trip with them. Enjoyed s lot. Aney Sharma Ji was very supportive and excellent human being."
  },
  {
    id: 4,
    name: "Ansar pathan",
    avatar: "/media/ansar.png",
    reviewCount: "209 reviews",
    photoCount: "51 photos",
    rating: 5,
    timeAgo: "a year ago",
    review: "It's a good tour to Shimla Manali with Mr Sharma he is very good nature person in 6 days trip he covered all places of Shimla Manali his driving skill are good and very happy with service offered by Himalayan Sarthi Tour & TravelsLooking for more trip in futureAll the best Mr Sharma"
  },
  {
    id: 5,
    name: "Alpana Chauhan",
    avatar: "/media/alpana.png",
    reviewCount: "5 reviews",
    photoCount: "5 photos",
    rating: 5,
    timeAgo: "a year ago",
    review: "I have travelled with a Himalayan tour. My short tour was very fantastic.. It had a very great experience over....safe too.."
  },
  {
    id: 6,
    name: "Udit Bhatt",
    avatar: "/media/udit.png",
    reviewCount: "6 reviews",
    photoCount: "2 photos",
    rating: 5,
    timeAgo: "a year ago",
    review: "Excellent experience with anay sir",
  },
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
                    <div className="h-32 overflow-y-auto">
                      <p className="text-gray-700 leading-relaxed">
                        {review.review}
                      </p>
                    </div>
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