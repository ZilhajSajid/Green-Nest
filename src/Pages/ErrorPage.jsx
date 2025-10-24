import React from "react";
import { FaHome } from "react-icons/fa";
import { Link, useRouteError } from "react-router";

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50 text-center px-6">
      {/* Cute Plant Illustration */}
      <img
        src="https://i.ibb.co.com/27pGbgZh/Monstera-Deliciosa.jpg"
        alt="Plant Error"
        className="w-60 mb-6 animate-bounce-slow"
      />

      <h1 className="text-6xl font-bold text-green-700 mb-2">
        {error?.status || 404}
      </h1>
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Oops! Page Not Found
      </h2>
      <p className="text-gray-600 max-w-md mb-8">
        Looks like this little plant got lost in the garden 🌱. The page you’re
        looking for doesn’t exist or has been moved.
      </p>

      <Link
        to="/"
        className="flex items-center gap-2 bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition"
      >
        <FaHome /> Go Back Home
      </Link>

      {error?.statusText && (
        <p className="text-sm text-gray-500 mt-4">{error.statusText}</p>
      )}
    </div>
  );
};

export default ErrorPage;
