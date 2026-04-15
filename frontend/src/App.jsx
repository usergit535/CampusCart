import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Standardized Page Imports (Matches your actual folder structure)
import Home from './pages/Home/Home.jsx'
import Wishlist from './pages/Wishlist/Wishlist.jsx'
import Cart from './pages/Cart/Cart.jsx'
import Orders from './pages/Orders/Orders.jsx'
import Profile from './pages/Profile/Profile.jsx'
import Sell from './pages/Sell/Sell.jsx'
import Login from './pages/Login/Login.jsx'
import Chat from './pages/chat/chat.jsx' 
import NotFound from './pages/NotFound/NotFound.jsx'
import Checkout from './pages/Checkout/Checkout.jsx'
import SellerDashboard from './pages/seller/Dashboard/SellerDashboard.jsx' 
import ProductDetail from './pages/ProductDetail/ProductDetail.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/login" element={<Login />} />
        <Route path="/chat/:sellerId" element={<Chat />} />
        <Route path="/seller/dashboard" element={<SellerDashboard />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}