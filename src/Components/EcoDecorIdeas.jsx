import React from "react";

const decorIdeas = [
  {
    id: 1,
    title: "Green Corner Haven",
    image:
      "https://i.ibb.co.com/rRMhtR5D/iam-working-on-a-website-project-where-i-need-eco.png",
    description:
      "Transform an empty corner into a lush oasis with tall indoor plants and hanging vines. Add a wicker chair for a cozy touch.",
  },
  {
    id: 2,
    title: "Minimalist Plant Shelf",
    image: "https://i.ibb.co.com/RksNXmCJ/shelf.png",
    description:
      "Display small succulents and potted herbs on floating wooden shelves — perfect for a clean, modern vibe.",
  },
  {
    id: 3,
    title: "Bedroom Bloom",
    image: "https://i.ibb.co.com/zWjMzQdx/bedroom.png",
    description:
      "Use macramé hangers and soft lighting to bring calm, natural beauty into your bedroom space.",
  },
];

const EcoDecorIdeas = () => {
  return (
    <section className="bg-green-50 py-16 mt-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-green-700 mb-10">
          🌸 Eco Decor Ideas
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-10">
          Discover creative ways to style your home with plants — combining
          natural beauty, balance, and sustainability 🌿
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {decorIdeas.map((idea) => (
            <div
              key={idea.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-2"
            >
              <img
                src={idea.image}
                alt={idea.title}
                className="w-full h-70 object-cover rounded-t-xl"
              />
              <div className="p-5 text-left">
                <h3 className="text-xl font-semibold text-green-700 mb-2">
                  {idea.title}
                </h3>
                <p className="text-gray-600">{idea.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EcoDecorIdeas;
