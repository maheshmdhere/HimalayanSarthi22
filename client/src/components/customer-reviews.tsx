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
    review: "Sharmaji has been very patient and considering with our requirements. Rishu, who took us on the trip, is excellent. Very soft spoken, humble, sweet and care-free. We faced no problem during the trip rather because of Himalayan Sarthi we had a very smooth and relaxing trip. I would definitely recommend Himalyan Sarthi to those who are willing to visit Himachal with absolutely no worries, no tension and no problems.\n\nThank you Sharmaji and Rishu for such wonderful experience! Thanks a lot!!"
  },
  {
    id: 3,
    name: "Vishal Patel",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face",
    reviewCount: "15 reviews",
    photoCount: "43 photos",
    rating: 5,
    timeAgo: "2 years ago",
    review: "We had planned our offbeat Himachal trip during the Dussehra week of 2022. We had shared our itinerary with Mr Aney Sharma (Himalayan Sarathi). He stuck to his word during our frequent interactions before the journey and delivered the same. Rishu was the driver who was allocated to us for the trip. Rishu welcomed us at the Chandigarh station. He is driver cum guide, always smiling and tried his best as possible to accommodate our requests. He made sure that he didn't disappoint us. We hired an Innova, which was in very good condition. I would highly recommend Himalayan Sarathi for such trips."
  },
  {
    id: 4,
    name: "Ansar pathan",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face",
    reviewCount: "209 reviews",
    photoCount: "51 photos",
    rating: 5,
    timeAgo: "a year ago",
    review: "It's a good tour to Shimla Manali with Mr Sharma he is very good nature person in 6 days trip he covered all places of Shimla Manali his driving skill are good and very happy with service offered by Himalayan Sarthi Tour & Travels\n\nLooking for more trip in future\nAll the best Mr Sharma"
  },
  {
    id: 5,
    name: "Dharmendra Joshi",
    avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=64&h=64&fit=crop&crop=face",
    reviewCount: "5 reviews",
    photoCount: "5 photos",
    rating: 5,
    timeAgo: "4 years ago",
    review: "We really enjoyed visiting Himachal pradesh with Himalayan sarthi tours & travels. It was very memorable experience because of them. Driving was very safe and also gave us enough time to explore. I also provided information regarding places. Tour prices were also affordable and service was beyond expectations. Sharmaji's nature is very kind and Highly recommended tours and travels."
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
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover why thousands of travelers trust Himalayan Sarthi for their mountain adventures
          </p>
        </div>

        <div className="overflow-x-auto">
          <div className="flex space-x-6 pb-4" style={{ width: 'max-content' }}>
            {reviews.map((review) => (
              <Card key={review.id} className="w-80 flex-shrink-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-10 h-10 rounded-full object-cover mr-3"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">
                          {review.name}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {review.reviewCount}
                          {review.photoCount && ` • ${review.photoCount}`}
                        </p>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                      </svg>
                    </button>
                  </div>

                  {/* Rating and Time */}
                  <div className="flex items-center mb-3">
                    <div className="flex items-center mr-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-yellow-400 fill-current"
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500 mr-2">{review.timeAgo}</span>
                    {review.isNew && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-medium">
                        NEW
                      </span>
                    )}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {review.review}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Overall Rating */}
        <div className="text-center mt-8">
          <div className="inline-flex items-center bg-white rounded-lg px-6 py-3 shadow-md">
            <div className="flex items-center mr-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-yellow-400 fill-current"
                />
              ))}
            </div>
            <div className="text-left">
              <div className="font-bold text-lg text-gray-900">5.0</div>
              <div className="text-sm text-gray-600">Based on Google reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}