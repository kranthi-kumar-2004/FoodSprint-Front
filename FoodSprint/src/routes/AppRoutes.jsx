import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import RestaurantItems from "../pages/RestaurantItems";

import LandingPage from "../pages/LandingPage";
import Login from "../pages/Login";
import Register from "../pages/Register";

function AppRoutes() {
  return (
    <Routes>

      {/* Customer Website */}

      <Route element={<MainLayout />}>

        <Route path="/" element={<Home />} />

        <Route
          path="/restaurant"
          element={<RestaurantItems />}
        />

      </Route>

      {/* Authentication Pages */}

      <Route path="/landing" element={<LandingPage />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

    </Routes>
  );
}

export default AppRoutes;