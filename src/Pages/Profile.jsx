import React, { useContext, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import toast from "react-hot-toast";

const Profile = () => {
  const { user, updateUserProfile } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");

  const handleUpdate = () => {
    updateUserProfile(name, photo)
      .then(() => toast.success("Profile updated!"))
      .catch(() => toast.error("Failed to update."));
  };

  return (
    <div className="container mx-auto text-center mt-10">
      <img
        src={user?.photoURL}
        alt=""
        className="w-24 h-24 rounded-full mx-auto"
      />
      <h2 className="text-2xl font-semibold mt-4">{user?.displayName}</h2>
      <p>{user?.email}</p>

      <div className="mt-6">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 mr-2"
        />
        <input
          value={photo}
          onChange={(e) => setPhoto(e.target.value)}
          className="border p-2 mr-2"
        />
        <button onClick={handleUpdate} className="btn bg-green-700 text-white">
          Update Profile
        </button>
      </div>
    </div>
  );
};

export default Profile;
