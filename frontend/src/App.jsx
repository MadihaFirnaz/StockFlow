import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Dashboard from './pages/admin/Dashboard';
import Categories from "./pages/admin/Categories";
import Inventory from './pages/admin/Inventory';
import Products from './pages/admin/Products';
import Profile from './pages/admin/Profile'
import Purchases from './pages/admin/Purchases';
import Sales from './pages/admin/Sales';
import AdminLayout from './pages/admin/AdminLayout'

import { useAuth } from "./context/AuthContext";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";


const AppRoutes = () => {
  const { admin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking authentication...
      </div>
    );
  }
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to={admin ? "/admin/dashboard" : "/login"}
            replace
          />
        }
      />

      <Route path="/login" element={<Login />} />

      {/*Protected Admin Routes*/}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="categories" element={<Categories />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="products" element={<Products />} />
          <Route path="profile" element={<Profile />} />
          <Route path="purchases" element={<Purchases />} />
          <Route path="sales" element={<Sales />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}


function App() {

  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </>
  )
}

export default App
