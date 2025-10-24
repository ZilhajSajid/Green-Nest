import React from "react";
import { Link } from "react-router";

const PlantCard = ({ plant }) => (
  <div className="border p-4 rounded">
    <img
      src={plant.image}
      alt={plant.plantName}
      className="h-[350px] w-full object-cover mb-2"
    />
    <h3 className="font-semibold">{plant.plantName}</h3>
    <p>${plant.price}</p>
    <p>⭐ {plant.rating}</p>
    <Link to={`/plants/${plant.plantId}`} className="btn">
      View Details
    </Link>
  </div>
);

export default PlantCard;
