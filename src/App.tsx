import { BrowserRouter, Route, Routes } from "react-router";

import Dashboard from "@/pages/dashboard/Dashboard";
import AppLayout from "@/components/layout/AppLayout";
import Products from "@/pages/products/Products";
import Orders from "@/pages/orders/Orders";
import Customers from "@/pages/customers/Customers";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import Login from "@/pages/login/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="customers" element={<Customers />} />
        </Route>

        <Route path="login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
