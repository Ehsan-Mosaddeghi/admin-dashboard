import { BrowserRouter, Route, Routes } from "react-router";

import Dashboard from "@/pages/dashboard/Dashboard";
import AppLayout from "@/components/layout/AppLayout";
import Products from "@/pages/products/Products";
import Orders from "@/pages/orders/Orders";
import Users from "@/pages/users/Users";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="users" element={<Users />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
