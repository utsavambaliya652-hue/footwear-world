import { Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from './routePaths'
import { AdminProtectedRoute, UserProtectedRoute } from './ProtectedRoute'
import HomePage from '../pages/guest/HomePage'
import AboutPage from '../pages/guest/AboutPage'
import ProductsPage from '../pages/guest/ProductsPage'
import ContactPage from '../pages/guest/ContactPage'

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
      <Route path={ROUTES.PRODUCT_DETAILS} element={<RoutePlaceholder label="Product Details (Pending)" />} />
      <Route path={ROUTES.CONTACT} element={<ContactPage />} />

      {/* Auth Routes */}
      <Route path={ROUTES.LOGIN} element={<RoutePlaceholder label="User Login (Pending)" />} />
      <Route path={ROUTES.REGISTER} element={<RoutePlaceholder label="User Registration (Pending)" />} />
      <Route path={ROUTES.ADMIN_LOGIN} element={<RoutePlaceholder label="Admin Login (Pending)" />} />

      {/* User Protected Routes */}
      <Route element={<UserProtectedRoute />}>
        <Route path={ROUTES.USER_PROFILE} element={<RoutePlaceholder label="User Profile (Pending)" />} />
        <Route path={ROUTES.CART} element={<RoutePlaceholder label="Shopping Cart (Pending)" />} />
        <Route path={ROUTES.WISHLIST} element={<RoutePlaceholder label="Wishlist (Pending)" />} />
        <Route path={ROUTES.CHECKOUT} element={<RoutePlaceholder label="Checkout & Payment (Pending)" />} />
        <Route path={ROUTES.MY_ORDERS} element={<RoutePlaceholder label="My Orders (Pending)" />} />
      </Route>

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
