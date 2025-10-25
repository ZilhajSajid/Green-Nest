import React from "react";

const experts = [
  {
    id: 1,
    name: "Sophia Greenleaf",
    role: "Indoor Plant Specialist",
    image: "https://i.ibb.co.com/S4TcJrh9/sufiya.jpg",
  },
  {
    id: 2,
    name: "Daniel Bloom",
    role: "Soil & Nutrition Expert",
    image: "https://i.ibb.co.com/5H0jZ0x/Daniel-Bloom.jpg",
  },
  {
    id: 3,
    name: "Lily Fern",
    role: "Succulent & Cactus Expert",
    image: "https://i.ibb.co.com/vxKvJWVS/images-2.jpg",
  },
  {
    id: 4,
    name: "Oliver Moss",
    role: "Tropical Plant Care Advisor",
    image: "https://i.ibb.co.com/W4zkTgZh/images-1.jpg",
  },
];

const GreenExperts = () => {
  return (
    <section className="bg-white py-16 mt-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-green-700 mb-10">
          🌿 Meet Our Green Experts
        </h2>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8 justify-center">
          {experts.map((expert) => (
            <div
              key={expert.id}
              className="bg-green-50 p-6 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-2"
            >
              <img
                src={expert.image}
                alt={expert.name}
                className="w-32 h-32 mx-auto object-cover rounded-full border-4 border-green-600 mb-4"
              />
              <h3 className="text-xl font-semibold text-green-800">
                {expert.name}
              </h3>
              <p className="text-gray-600 mt-1">{expert.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GreenExperts;
