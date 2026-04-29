import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { VoucherProvider } from "./context/VoucherContext";

import Login from "./pages/Login";
import VoucherList from "./pages/VoucherList";
import CreateVoucher from "./pages/CreateVoucher";
import EditVoucher from "./pages/EditVoucher";

import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <AuthProvider>
      <VoucherProvider>
        <BrowserRouter>

          {/* Navbar will show only when user logged in */}
          <Navbar />

          <Routes>
            {/* 🔓 Public Route */}
            <Route path="/" element={<Login />} />

            {/* 🔒 Protected Routes */}
            <Route
              path="/vouchers"
              element={
                <ProtectedRoute>
                  <VoucherList />
                </ProtectedRoute>
              }
            />

            <Route
              path="/create"
              element={
                <ProtectedRoute>
                  <CreateVoucher />
                </ProtectedRoute>
              }
            />

            <Route
              path="/edit/:id"
              element={
                <ProtectedRoute>
                  <EditVoucher />
                </ProtectedRoute>
              }
            />
          </Routes>

        </BrowserRouter>
      </VoucherProvider>
    </AuthProvider>
  );
}