import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Heart, X, Star } from "lucide-react";

export function Personalization() {
  const likedIngredients = ["Avocado", "Quinoa", "Salmon", "Spinach", "Sweet Potato"];
  const dislikedIngredients = ["Mushrooms", "Olives", "Cilantro"];
  const preferences = ["Mediterranean", "Asian Fusion", "30-min meals"];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl mb-6 text-gray-800">
              Personalized Just for You
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Tell us what you love and what you'd rather avoid. Our smart recommendations 
              get better with every preference you share, ensuring every meal suggestion 
              feels like it was made just for you.
            </p>
            
            <div className="space-y-6">
              <div>
                <h4 className="flex items-center gap-2 mb-3 text-gray-700">
                  <Heart className="w-5 h-5 text-green-500" />
                  Ingredients You Love
                </h4>
                <div className="flex flex-wrap gap-2">
                  {likedIngredients.map((ingredient, index) => (
                    <Badge key={index} className="bg-green-100 text-green-700 hover:bg-green-200 px-3 py-1 rounded-full">
                      {ingredient}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="flex items-center gap-2 mb-3 text-gray-700">
                  <X className="w-5 h-5 text-red-500" />
                  Ingredients to Avoid
                </h4>
                <div className="flex flex-wrap gap-2">
                  {dislikedIngredients.map((ingredient, index) => (
                    <Badge key={index} className="bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1 rounded-full">
                      {ingredient}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="flex items-center gap-2 mb-3 text-gray-700">
                  <Star className="w-5 h-5 text-orange-500" />
                  Your Preferences
                </h4>
                <div className="flex flex-wrap gap-2">
                  {preferences.map((preference, index) => (
                    <Badge key={index} className="bg-orange-100 text-orange-700 hover:bg-orange-200 px-3 py-1 rounded-full">
                      {preference}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <Card className="p-8 bg-gradient-to-br from-green-50 to-orange-50 border-0 rounded-2xl shadow-lg">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl mb-4 text-gray-800">Smart Matching</h3>
                <p className="text-gray-600 mb-6">
                  Our algorithm learns from your preferences to suggest meals you'll love while 
                  avoiding ingredients you dislike.
                </p>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-sm text-gray-500 mb-2">Today's Match Score</p>
                  <div className="flex items-center justify-center">
                    <span className="text-2xl text-green-600">94%</span>
                    <Star className="w-5 h-5 text-orange-400 ml-2" />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}