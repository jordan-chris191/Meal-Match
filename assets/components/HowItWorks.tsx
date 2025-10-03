import { Card } from "./ui/card";
import { ChefHat, Heart, Utensils } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <ChefHat className="w-12 h-12 text-green-500" />,
      title: "Choose Preferences",
      description: "Tell us about your dietary needs, favorite cuisines, and ingredients you love or want to avoid."
    },
    {
      icon: <Heart className="w-12 h-12 text-orange-500" />,
      title: "Get Matched Meals",
      description: "Our smart algorithm finds the perfect meals tailored to your unique taste profile and requirements."
    },
    {
      icon: <Utensils className="w-12 h-12 text-green-500" />,
      title: "Enjoy",
      description: "Discover new favorites and never run out of meal ideas. Save time and eat better every day."
    }
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-800">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Three simple steps to transform your meal planning experience
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow duration-300 border-0 bg-gray-50 rounded-2xl">
              <div className="flex justify-center mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl mb-4 text-gray-800">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}