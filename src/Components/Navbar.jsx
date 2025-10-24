import React, { use } from "react";

import { Link, NavLink } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const Navbar = () => {
  const { user, logout } = use(AuthContext);

  return (
    <nav className="flex items-center justify-between p-4 shadow">
      <Link to="/" className="text-2xl font-bold">
        🌿 GreenNest
      </Link>

      <div className="flex items-center gap-4">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/plants">Plants</NavLink>
        <NavLink to="/profile">My Profile</NavLink>

        {user ? (
          <div className="relative">
            <img
              src={user.photoURL || "/images/default-avatar.png"}
              alt="avatar"
              className="w-9 h-9 rounded-full cursor-pointer"
              title={user.displayName || user.email}
            />
            <div className="absolute right-0 mt-10 p-4 bg-white shadow rounded">
              <div>{user.displayName}</div>
              <button onClick={() => logout()}>Logout</button>
            </div>
          </div>
        ) : (
          <>
            <Link to="/login" className="btn">
              Login
            </Link>
            <Link to="/register" className="btn-outline">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
