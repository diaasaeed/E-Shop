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

export default function App() {
  return (
    <AuthFlowProvider>
      <ShopProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<SplashPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/otp" element={<OtpVerificationPage />} />
            <Route path="/create-password" element={<CreateNewPasswordPage />} />
            <Route path="/reset-success" element={<PasswordResetSuccessPage />} />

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

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toast />
        </BrowserRouter>
      </ShopProvider>
    </AuthFlowProvider>
  );
}
