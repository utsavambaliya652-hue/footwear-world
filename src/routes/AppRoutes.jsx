import { Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from './routePaths'
import { AdminProtectedRoute } from './ProtectedRoute'
import HomePage from '../pages/guest/HomePage'
import AboutPage from '../pages/guest/AboutPage'
import ProductsPage from '../pages/guest/ProductsPage'
import MensFootwearPage from '../pages/guest/MensFootwearPage'
import WomensFootwearPage from '../pages/guest/WomensFootwearPage'
import KidsFootwearPage from '../pages/guest/KidsFootwearPage'
import SportsFootwearPage from '../pages/guest/SportsFootwearPage'
import SandalsPage from '../pages/guest/SandalsPage'
import ProductDetailsPage from '../pages/guest/ProductDetailsPage'
import ContactPage from '../pages/guest/ContactPage'
import WishlistPage from '../pages/user/WishlistPage'
import CartPage from '../pages/user/CartPage'

/**
 * Placeholder route element until individual pages are built and approved.
 * No website page UI or content is created during Step One.
 */
function RoutePlaceholder({ label }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light-grey p-6">
      <div className="max-w-md w-full rounded-xl bg-white border border-gray-200 p-6 text-center shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-widest text-golden-dark">
          Footwear World
        </p>
        <p className="mt-2 text-base font-semibold text-royal-blue">{label}</p>
        <p className="mt-1 text-xs text-gray-500">
          Routing setup is ready. Waiting for approval to build Page 1 (Home Page).
        </p>
      </div>
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Guest Panel Routes */}
      <Route path={ROUTES.HOME} element={<HomePage />} />
      <Route path={ROUTES.ABOUT} element={<AboutPage />} />
      <Route path={ROUTES.PRODUCTS} element={<ProductsPage />} />
      <Route path={ROUTES.CATEGORY_MENS} element={<MensFootwearPage />} />
      <Route path={ROUTES.CATEGORY_WOMENS} element={<WomensFootwearPage />} />
      <Route path={ROUTES.CATEGORY_KIDS} element={<KidsFootwearPage />} />
      <Route path={ROUTES.CATEGORY_SPORTS} element={<SportsFootwearPage />} />
      <Route path={ROUTES.CATEGORY_SANDALS} element={<SandalsPage />} />
      <Route path={ROUTES.PRODUCT_DETAILS} element={<ProductDetailsPage />} />
      <Route path={ROUTES.CONTACT} element={<ContactPage />} />

      {/* Auth Routes */}
      <Route path={ROUTES.ADMIN_LOGIN} element={<RoutePlaceholder label="Admin Login (Pending)" />} />

      {/* User Panel Routes */}
      <Route path={ROUTES.CART} element={<CartPage />} />
      <Route path={ROUTES.WISHLIST} element={<WishlistPage />} />
      <Route path={ROUTES.CHECKOUT} element={<RoutePlaceholder label="Checkout & Payment (Pending)" />} />
      <Route path={ROUTES.MY_ORDERS} element={<RoutePlaceholder label="My Orders (Pending)" />} />

      {/* Admin Protected Routes */}
      <Route element={<AdminProtectedRoute />}>
        <Route path={ROUTES.ADMIN_DASHBOARD} element={<RoutePlaceholder label="Admin Dashboard (Pending)" />} />
        <Route path={ROUTES.ADMIN_CATEGORIES} element={<RoutePlaceholder label="Manage Categories (Pending)" />} />
        <Route path={ROUTES.ADMIN_PRODUCTS} element={<RoutePlaceholder label="Manage Products (Pending)" />} />
        <Route path={ROUTES.ADMIN_ORDERS} element={<RoutePlaceholder label="Manage Orders (Pending)" />} />
        <Route path={ROUTES.ADMIN_CUSTOMERS} element={<RoutePlaceholder label="Manage Customers (Pending)" />} />
        <Route path={ROUTES.ADMIN_PAYMENTS} element={<RoutePlaceholder label="Manage Payments (Pending)" />} />
        <Route path={ROUTES.ADMIN_PROFILE} element={<RoutePlaceholder label="Admin Profile (Pending)" />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  )
}
