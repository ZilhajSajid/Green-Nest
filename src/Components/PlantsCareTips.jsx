import React from "react";
import { FaTint, FaSun, FaLeaf } from "react-icons/fa";

const tips = [
  {
    id: 1,
    icon: <FaTint className="text-blue-500 text-4xl mb-3" />,
    title: "Watering",
    description:
      "Most indoor plants prefer slightly moist soil. Water when the top inch feels dry — avoid overwatering!",
  },
  {
    id: 2,
    icon: <FaSun className="text-yellow-500 text-4xl mb-3" />,
    title: "Sunlight",
    description:
      "Place your plants where they can get bright, indirect sunlight for 4 to 6 hours daily. Rotate weekly for even growth.",
  },
  {
    id: 3,
    icon: <FaLeaf className="text-green-600 text-4xl mb-3" />,
    title: "Fertilizing",
    description:
      "Feed your plants once every 4 to 6 weeks during the growing season using a balanced liquid fertilizer.",
  },
];

const PlantCareTips = () => {
  return (
    <section className="bg-green-50 py-12 mt-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-green-700 mb-8">
          🌿 Plant Care Tips
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {tips.map((tip) => (
            <div
              key={tip.id}
              className="p-6 bg-white shadow rounded-lg hover:shadow-lg transition"
            >
              {tip.icon}
              <h3 className="text-xl font-semibold mb-2">{tip.title}</h3>
              <p className="text-gray-600">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlantCareTips;
