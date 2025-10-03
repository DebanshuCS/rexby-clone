import { Card, CardContent } from "./ui/card";

const recommendations = [
  {
    id: 1,
    title: "Norway Adventure Guide",
    description: "Discover fjords, mountains and scenic drives.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  {
    id: 2,
    title: "Iceland Explorer",
    description: "Glaciers, volcanoes & northern lights.",
    image: "adam-jang-MLKrf51NV8w-unsplash.jpg",
  },
  {
    id: 3,
    title: "Scotland Highlands",
    description: "Lochs, castles, and rugged landscapes.",
    image: "filiz-elaerts-5gNsYqEMpDs-unsplash.jpg",
  },
];

export default function TopRecommendation() {
  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold mb-4">Top Recommendations</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((rec) => (
          <Card
            key={rec.id}
            className="overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={rec.image}
              alt={rec.title}
              className="w-full h-56 object-cover hover:scale-105 transition-transform"
            />
            <CardContent>
              <h3 className="text-lg font-semibold">{rec.title}</h3>
              <p className="text-gray-500 text-sm">{rec.description}</p>
              <button className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700">
                Explore
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
