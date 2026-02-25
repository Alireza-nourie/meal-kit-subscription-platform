
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Browsekits from "./pages/Browsekits";
import Kitdetail from "./pages/Kitdetail";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Orderdetail from "./pages/Orderdetail";
import Subscriptions from "./pages/Subscriptions";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Chefdashboard from "./pages/Chefdashboard";
import Chefkits from "./pages/Chefkits";
import Chefkitnew from "./pages/Chefkitnew";
import Chefkitedit from "./pages/Chefkitedit";
import Cheforders from "./pages/Cheforders";
import Inventory from "./pages/Inventory";
import Admindashboard from "./pages/Admindashboard";
import Adminusers from "./pages/Adminusers";
import Adminpayments from "./pages/Adminpayments";
import Notifications from "./pages/Notifications";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/browse" element={<Browsekits />} />
      <Route path="/kits/:id" element={<Kitdetail />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/orders/:id" element={<Orderdetail />} />
      <Route path="/subscriptions" element={<Subscriptions />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/chef" element={<Chefdashboard />} />
      <Route path="/chef/kits" element={<Chefkits />} />
      <Route path="/chef/kits/new" element={<Chefkitnew />} />
      <Route path="/chef/kits/:id/edit" element={<Chefkitedit />} />
      <Route path="/chef/orders" element={<Cheforders />} />
      <Route path="/chef/inventory" element={<Inventory />} />
      <Route path="/admin" element={<Admindashboard />} />
      <Route path="/admin/users" element={<Adminusers />} />
      <Route path="/admin/payments" element={<Adminpayments />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
