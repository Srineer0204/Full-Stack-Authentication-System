import Login from "@/pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { Routes, Route,Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ui/ProtectedRoute";
import PublicRoute from "./components/ui/PublicRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={
        <Navigate to="/login" replace/>
      }
      />
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path="/login" element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      } />
      <Route path="/register" element={
        <PublicRoute>
          <Register />
        </PublicRoute>
      } />
    </Routes>
  );
}