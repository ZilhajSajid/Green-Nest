import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const PlantOfTheWeek = () => {
  const [plantOfWeek, setPlantOfWeek] = useState(null);

  useEffect(() => {
    fetch("/plants.json")
      .then((res) => res.json())
      .then((data) => {
        const randomPlant = data[Math.floor(Math.random() * data.length)];
        setPlantOfWeek(randomPlant);
      })
      .catch((err) => console.error("Error loading plants:", err));
  }, []);

  if (!plantOfWeek) {
    return (
      <p className="text-center mt-10 text-gray-500 text-lg animate-pulse">
        🌱 Loading Plant of the Week...
      </p>
    );
  }

  return (
    <section className="mt-16 px-4 sm:px-6 lg:px-10">
      <div className="bg-green-50 rounded-2xl shadow-lg py-10 px-6 sm:px-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-green-700 text-center mb-10">
          🌿 Plant of the Week
        </h2>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center">
            <img
              src={plantOfWeek.image}
              alt={plantOfWeek.plantName}
              className="w-full max-w-md h-72 sm:h-80 md:h-[400px] object-cover rounded-xl shadow-md"
            />
          </div>

          <div className="text-center md:text-left space-y-4">
            <h3 className="text-2xl sm:text-3xl font-semibold text-green-800">
              {plantOfWeek.plantName}
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              {plantOfWeek.description}
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 sm:gap-8 text-gray-700 font-medium mt-4">
              <p>💰 Price: ${plantOfWeek.price}</p>
              <p>⭐ Rating: {plantOfWeek.rating}</p>
              <p>🌤 Care: {plantOfWeek.careLevel}</p>
            </div>

            <Link
              to={`/plants/${plantOfWeek.plantId}`}
              className="inline-block mt-6 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition duration-200"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlantOfTheWeek;
