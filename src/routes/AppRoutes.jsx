import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'

import Home from '../pages/Home.jsx'
import Shop from '../pages/Shop.jsx'
import Fashion from '../pages/Fashion.jsx'
import Beauty from '../pages/Beauty.jsx'
import Electronics from '../pages/Electronics.jsx'
import Chocolate from '../pages/Chocolate.jsx'
import ProductDetails from '../pages/ProductDetails.jsx'
import Cart from '../pages/Cart.jsx'
import Checkout from '../pages/Checkout.jsx'
import Login from '../pages/Login.jsx'
import Register from '../pages/Register.jsx'
import Account from '../pages/Account.jsx'
import Wholesale from '../pages/Wholesale.jsx'
import Admin from '../pages/Admin.jsx'
import NotFound from '../pages/NotFound.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/fashion" element={<Fashion />} />
        <Route path="/beauty" element={<Beauty />} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/chocolate" element={<Chocolate />} />
        <Route path="/product/:slug" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/account" element={<Account />} />
        <Route path="/wholesale" element={<Wholesale />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
