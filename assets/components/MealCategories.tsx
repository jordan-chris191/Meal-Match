import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function MealCategories() {
  const categories = [
    {
      title: "Vegan",
      description: "Plant-based meals full of flavor and nutrition",
      image: "https://images.unsplash.com/photo-1622484212477-39491bcc7131?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdhbiUyMHBsYW50JTIwYmFzZWQlMjBtZWFsfGVufDF8fHx8MTc1OTA0ODUxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-green-400 to-green-600"
    },
    {
      title: "Low-Carb",
      description: "Satisfying meals that keep carbs in check",
      image: "https://images.unsplash.com/photo-1744116432674-e6ff2b6d9544?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3clMjBjYXJiJTIwcHJvdGVpbiUyMG1lYWx8ZW58MXx8fHwxNzU5MTE2NTA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-orange-400 to-orange-600"
    },
    {
      title: "High-Protein",
      description: "Power-packed meals for active lifestyles",
      image: "https://images.unsplash.com/photo-1744116432674-e6ff2b6d9544?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoJTIwcHJvdGVpbiUyMGZpdG5lc3MlMjBtZWFsfGVufDF8fHx8MTc1OTExNjUwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-blue-400 to-blue-600"
    },
    {
      title: "Gluten-Free",
      description: "Delicious options without the gluten",
      image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbHV0ZW4lMjBmcmVlJTIwaGVhbHRoeSUyMGZvb2R8ZW58MXx8fHwxNzU5MTE2NTA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-purple-400 to-purple-600"
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-800">
            Meal Categories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find the perfect meals that match your dietary preferences and lifestyle
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 rounded-2xl">
              <div className="relative h-48">
                <ImageWithFallback 
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80`}></div>
                <div className="absolute inset-0 flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-xl mb-2">{category.title}</h3>
                    <p className="text-sm opacity-90">{category.description}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}