// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { AuthProvider } from "./task-1/context/AuthContext";
// import ProtectedRoute from "./task-1/components/ProtectedRoute";
// import Login from "./task-1/pages/Login";
// import Register from "./task-1/pages/Register";
// import Dashboard from "./task-1/pages/Dashboard";

// import MainLayout from "./task-4/components/MainLayout";

//--------------Task-3 MainLayout-----------------------------
// import MainLayout from "./task-3/components/MainLayout";

//------------------------Animated card-------------------------------
import CardGrid from "./task-2/components/CardGrid";

export default function App() {
  return (
    <>
      {/* <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter> */}
      <CardGrid />
      {/* <MainLayout /> */}
      {/* <MainLayout /> */}
    </>
  );
}
