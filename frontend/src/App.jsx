import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Predictor from "./pages/Predictor";
import Assistant from "./pages/Assistant";
import ImageDetection from "./pages/ImageDetection";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import HospitalLocator from "./pages/HospitalLocator";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {import.meta.env.VITE_DEMO_MODE === "true" && (
        <div className="bg-amber-50 text-amber-900 text-sm border-b border-amber-200 px-4 py-3 text-center" role="note">
          Educational demo only — use fictional symptoms, non-personal sample images and a fictional @example.com account. Do not submit real health information or reuse a real password. Not for diagnosis or emergencies.
        </div>
      )}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/predictor" element={<ProtectedRoute><Predictor /></ProtectedRoute>} />
          <Route path="/assistant" element={<ProtectedRoute><Assistant /></ProtectedRoute>} />
          <Route path="/image-detection" element={<ProtectedRoute><ImageDetection /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
          <Route path="/hospitals" element={<ProtectedRoute><HospitalLocator /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}
