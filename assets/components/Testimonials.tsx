import { Card } from "./ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      initials: "SC",
      role: "Busy Mom",
      content: "Meal Match has completely transformed our family dinners! I used to spend hours wondering what to cook, but now I get personalized suggestions that my kids actually love.",
      rating: 5
    },
    {
      name: "Mike Rodriguez",
      initials: "MR", 
      role: "Fitness Enthusiast",
      content: "As someone who tracks macros, finding high-protein meals that taste great was always a challenge. Meal Match makes it effortless!",
      rating: 5
    },
    {
      name: "Emily Thompson",
      initials: "ET",
      role: "Food Blogger",
      content: "I love discovering new cuisines, and Meal Match introduces me to amazing recipes I never would have found otherwise. It's like having a personal chef's recommendations.",
      rating: 5
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-orange-50 to-green-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-800">
            What Our Users Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of happy users who've transformed their meal planning experience
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow duration-300 border-0 bg-white rounded-2xl">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-orange-400 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center">
                <Avatar className="w-12 h-12 mr-4">
                  <AvatarFallback className="bg-green-100 text-green-700">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-gray-800">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}