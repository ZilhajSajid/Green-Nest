import React from "react";
import ReactDOM from "react-dom/client";

import Home from "./pages/Home";
import Login from "./pages/Login";

import PlantDetails from "./pages/PlantDetails";
import Profile from "./pages/Profile";
import AuthProvider from "./Provider/AuthProvider";

import "./index.css";
import MainLayout from "./Layout/MainLayout";
import PrivateRoute from "./Routes/Router";
import { createBrowserRouter, RouterProvider } from "react-router";
import Plants from "./Pages/Plants";
import Register from "./Pages/Register";
import { Toaster } from "react-hot-toast";
import ErrorPage from "./Pages/ErrorPage";
import About from "./Components/About";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: (
      <MainLayout>
        <ErrorPage></ErrorPage>
      </MainLayout>
    ),
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => fetch("/plants.json"),
      },
      {
        path: "/plants",
        element: <Plants></Plants>,
        loader: () => fetch("/plants.json"),
      },
      {
        path: "plants/:id",
        element: (
          <PrivateRoute>
            <PlantDetails />
          </PrivateRoute>
        ),
        loader: () => fetch("/plants.json"),
      },
      {
        path: '/about',
        element: <About></About>
      },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        path: "profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster />
    </AuthProvider>
  </React.StrictMode>
);
