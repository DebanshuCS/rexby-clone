export default function CardGrid() {
  const items = [
    {
      id: 1,
      title: "Iceland",
      img: "https://images.unsplash.com/photo-1441716844725-09cedc13a4e7?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Scotland",
      img: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "Lithuania",
      img: "/maksim-shutov-NMV4RIqrP-A-unsplash.jpg", // ✅ your downloaded local image
    },
    {
      id: 4,
      title: "Greenland",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section className="p-6">
      <h2 className="text-xl font-bold mb-4">You may also like</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow rounded-2xl overflow-hidden hover:shadow-lg transition"
          >
            {/* ✅ Here goes your img tag */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-3">
              <h3 className="font-semibold">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
