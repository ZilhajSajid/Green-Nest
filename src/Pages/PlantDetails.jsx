import React from "react";
import toast from "react-hot-toast";

import { useLoaderData, useParams } from "react-router";

const PlantDetails = () => {
  const { id } = useParams();
  const plants = useLoaderData();
  const plant = plants.find((p) => p.plantId == id);

  const handleBook = (e) => {
    e.preventDefault();
    toast.success("Consultation booked successfully!");
    e.target.reset();
  };

  return (
    <div className="container mx-auto mt-10">
      <img src={plant.image} alt={plant.plantName} className="w-1/2 mx-auto" />
      <h2 className="text-3xl font-bold mt-4">{plant.plantName}</h2>
      <p className="mt-2">{plant.description}</p>
      <p className="mt-1 text-green-700 font-semibold">Price: ${plant.price}</p>

      <form onSubmit={handleBook} className="mt-6">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="border p-2 block"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className="border p-2 block mt-2"
        />
        <button className="btn bg-green-700 text-white mt-4">Book Now</button>
      </form>
    </div>
  );
};

export default PlantDetails;
