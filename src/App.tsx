import { Routes, Route } from "react-router-dom"
import { usePreloader } from "./hooks/usePreloader"
import Home from "./pages/unprotected/home/Home"
import Contact from "./pages/unprotected/contact/Contact"
import Programs from "./pages/unprotected/programs/Programs"
import Placements from "./pages/unprotected/placements/Placements"
import CourseDetail from "./pages/unprotected/programs/CourseDetail"
import ScrollToTop from "./components/ScrollToTop"
import Login from "./pages/unprotected/auth/Login"
import Register from "./pages/unprotected/auth/Register"
import Cart from "./pages/protected/cart/Cart"
import Wishlist from "./pages/protected/wishlist/Wishlist"
import Checkout from "./pages/protected/checkout/Checkout"
import OrderSuccess from "./pages/protected/orders/OrderSuccess"
import Orders from "./pages/protected/orders/Orders"
import Profile from "./pages/protected/profile/Profile"

function App() {
  usePreloader();
  return (
    <main>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/programs/:courseId" element={<CourseDetail />} />
        <Route path="/placements" element={<Placements />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/success" element={<OrderSuccess />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/course" element={<div>Course Page Content</div>} />
        <Route path="/about" element={<div>About Page Content</div>} />
        <Route path="/blog" element={<div>Blog Page Content</div>} />
      </Routes>
    </main>
  )
}

export default App