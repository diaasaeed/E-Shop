import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthFlowProvider } from './context/AuthFlowContext';
import { ShopProvider } from './context/ShopContext';
import Toast from './components/Toast';
import SplashPage from './pages/SplashPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import OtpVerificationPage from './pages/OtpVerificationPage';
import CreateNewPasswordPage from './pages/CreateNewPasswordPage';
import PasswordResetSuccessPage from './pages/PasswordResetSuccessPage';
import HomePage from './pages/HomePage';
import CategoriesPage from './pages/CategoriesPage';
import CategoryProductsPage from './pages/CategoryProductsPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import ReviewsPage from './pages/ReviewsPage';
import OrdersPage from './pages/OrdersPage';
import OrderDetailsPage from './pages/OrderDetailsPage';
import ProfilePage from './pages/ProfilePage';
import SavedAddressesPage from './pages/SavedAddressesPage';
import AccountSecurityPage from './pages/AccountSecurityPage';
import SettingsSupportPage from './pages/SettingsSupportPage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import CheckoutAddressPage from './pages/CheckoutAddressPage';
import CheckoutPaymentPage from './pages/CheckoutPaymentPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminCreateOrderPage from './pages/admin/AdminCreateOrderPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminHomeSliderPage from './pages/admin/AdminHomeSliderPage';
import AdminHomeSectionsPage from './pages/admin/AdminHomeSectionsPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';

export default function App() {
  return (
    <AuthFlowProvider>
      <ShopProvider>
        <BrowserRouter>
          <Routes>
            {/* Auth Flow */}
            <Route path="/" element={<SplashPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/otp" element={<OtpVerificationPage />} />
            <Route path="/create-password" element={<CreateNewPasswordPage />} />
            <Route path="/reset-success" element={<PasswordResetSuccessPage />} />

            {/* Customer Storefront */}
            <Route path="/home" element={<HomePage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/categories/:slug" element={<CategoryProductsPage />} />
            <Route path="/product/:id" element={<ProductDetailsPage />} />
            <Route path="/product/:id/reviews" element={<ReviewsPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/orders/:id" element={<OrderDetailsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/profile/addresses" element={<SavedAddressesPage />} />
            <Route path="/profile/security" element={<AccountSecurityPage />} />
            <Route path="/profile/settings" element={<SettingsSupportPage />} />
            <Route path="/profile/wishlist" element={<WishlistPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout/address" element={<CheckoutAddressPage />} />
            <Route path="/checkout/payment" element={<CheckoutPaymentPage />} />

            {/* Admin Console */}
            <Route path="/admin" element={<AdminLoginPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/orders" element={<AdminOrdersPage />} />
            <Route path="/admin/create-order" element={<AdminCreateOrderPage />} />
            <Route path="/admin/categories" element={<AdminCategoriesPage />} />
            <Route path="/admin/products" element={<AdminProductsPage />} />
            <Route path="/admin/home-slider" element={<AdminHomeSliderPage />} />
            <Route path="/admin/home-sections" element={<AdminHomeSectionsPage />} />
            <Route path="/admin/users" element={<AdminUsersPage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toast />
        </BrowserRouter>
      </ShopProvider>
    </AuthFlowProvider>
  );
}
