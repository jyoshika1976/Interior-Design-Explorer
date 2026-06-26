import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Designs from "../pages/Designs";
import DesignDetails from "../pages/DesignDetails";
import Favorites from "../pages/Favorites";
import AddDesign from "../pages/AddDesign";
import EditDesign from "../pages/EditDesign";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Logout from "../pages/Logout";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {

  return (

    <Routes>

      {/* Public Routes */}

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/logout"
        element={<Logout />}
      />

      {/* Protected Routes */}

      <Route
        path="/designs"
        element={
          <ProtectedRoute>
            <Designs />
          </ProtectedRoute>
        }
      />

      <Route
        path="/designs/:id"
        element={
          <ProtectedRoute>
            <DesignDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/favorites"
        element={
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-design"
        element={
          <ProtectedRoute>
            <AddDesign />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit/:id"
        element={
          <ProtectedRoute>
            <EditDesign />
          </ProtectedRoute>
        }
      />

    </Routes>

  );

}

export default AppRoutes;