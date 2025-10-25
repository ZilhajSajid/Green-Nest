import React from "react";
import { Link, useLoaderData } from "react-router";
import Slider from "../Components/Slider";
import PlantCareTips from "../Components/PlantsCareTips";
import GreenExperts from "../Components/GreenExperts";
import EcoDecorIdeas from "../Components/EcoDecorIdeas";
import PlantOfTheWeek from "../Components/PlantOfTheWeek";

const Home = () => {
  const plants = useLoaderData();

  return (
    <div className="container mx-auto">
      <Slider></Slider>
      <h1 className="text-3xl font-bold text-green-700 text-center mt-6">
        Top Rated Indoor Plants
      </h1>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {plants.map((plant) => (
          <div key={plant.plantId} className="p-4 border rounded-lg shadow">
            <img
              src={plant.image}
              alt={plant.plantName}
              className="h-[350px] w-full object-cover mb-2 rounded"
            />
            <h3 className="text-xl font-semibold mt-2">{plant.plantName}</h3>
            <p>💰 ${plant.price}</p>
            <p>⭐ {plant.rating}</p>
            <Link
              to={`/plants/${plant.plantId}`}
              className="btn bg-green-600 text-white mt-3"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
      <PlantCareTips></PlantCareTips>
      <GreenExperts></GreenExperts>
      <EcoDecorIdeas></EcoDecorIdeas>
      <PlantOfTheWeek></PlantOfTheWeek>
    </div>
  );
};

export default Home;
