import React from "react";

import PlantCard from "../components/PlantCard";
import { useLoaderData } from "react-router";

const Plants = () => {
  const plants = useLoaderData();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {plants.map((p) => (
        <PlantCard key={p.plantId} plant={p} />
      ))}
    </div>
  );
};

export default Plants;
