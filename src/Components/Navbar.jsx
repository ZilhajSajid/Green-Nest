import React, { use, useState } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logged Out Successfully!");
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <nav className="flex items-center justify-between p-4 shadow bg-white sticky top-0 z-50">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-green-700">
        🌿 GreenNest
      </Link>

      {/* Links */}
      <div className="flex items-center gap-4">
        <NavLink to="/" className="hover:text-green-700 font-medium">
          Home
        </NavLink>
        <NavLink to="/plants" className="hover:text-green-700 font-medium">
          Plants
        </NavLink>
        <NavLink to="/profile" className="hover:text-green-700 font-medium">
          My Profile
        </NavLink>

        {/* Auth Section */}
        {user ? (
          <div className="relative">
            <img
              src={user.photoURL || "/images/default-avatar.png"}
              alt="avatar"
              className="w-9 h-9 rounded-full cursor-pointer border-2 border-green-600"
              title={user.displayName || user.email}
              onClick={() => setMenuOpen(!menuOpen)}
            />

            {/* Dropdown Menu */}
            {menuOpen && (
              <div className="absolute right-0 mt-3 w-44 bg-white shadow-lg rounded-lg z-[9999] border border-gray-200">
                <div className="px-4 py-2 border-b text-gray-700 text-sm">
                  {user.displayName || user.email}
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link
              to="/login"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
