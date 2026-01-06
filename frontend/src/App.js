import React, { lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import {
  PageLoader,
  NavbarSkeleton,
} from "./components/common/LoadingFallback";

// Eager load critical components (navbar, chatbot)
import Navbar from "./components/common/navbar";
import SellerNavbar from "./components/seller/sellerNavbar";
import CustomerSupportChatbot from "./components/common/customerSupportChatbot";
import Header from "./components/common/header";
import ScrollToTop from "./components/common/ScrollToTop";

// Lazy load pages - User Routes
const HomePage = lazy(() => import("./pages/index"));
const ProductsPage = lazy(() => import("./pages/products"));
const AboutPage = lazy(() => import("./pages/about"));
const ContactPage = lazy(() => import("./pages/contact"));
const CartPage = lazy(() => import("./pages/cart"));
const LoginPage = lazy(() => import("./pages/login"));
const SignupPage = lazy(() => import("./pages/signup"));
const DemoPage = lazy(() => import("./pages/demo"));
const WishList = lazy(() => import("./pages/wishList"));

// Lazy load pages - Seller Routes
const Seller = lazy(() => import("./pages/seller"));
const SellerListings = lazy(() => import("./pages/seller/sellerListings"));
const SellerLogin = lazy(() => import("./pages/seller/auth/sellerLogin"));
const SellerSignup = lazy(() => import("./pages/seller/auth/sellerSignup"));
const SellerSettings = lazy(() => import("./pages/seller/sellerSettings"));
const SellerNotifications = lazy(() =>
  import("./pages/seller/sellerNotifications")
);

const SellerSupport = lazy(() => import("./pages/seller/sellerSupport"));

const SellerForgotPassword = lazy(() =>
  import("./pages/seller/auth/sellerForgotPassword")
);

// Lazy load components
const AddProduct = lazy(() => import("./components/seller/addProduct"));
const SellerPhoneNumber = lazy(() =>
  import("./components/seller/sellerPhoneNumber")
);

// Component to conditionally render navbar based on route
const ConditionalNavbar = ({ toggleDarkMode, darkMode }) => {
  const location = useLocation();
  const isSellerRoute = location.pathname.startsWith("/seller");

  return isSellerRoute ? (
    <SellerNavbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
  ) : (
    <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
  );
};

const ConditionalHeader = () => {
  const location = useLocation();
  const isSellerRoute = location.pathname.startsWith("/seller");
  const headerHiddenRoutes = ["/login", "/signup", "/seller/forgot-password"];
  const isHeaderHidden = headerHiddenRoutes.includes(location.pathname);

  return !isSellerRoute && !isHeaderHidden ? <Header /> : null;
};

// Component to conditionally render chatbot only on user pages
const ConditionalChatbot = () => {
  const location = useLocation();
  const isSellerRoute = location.pathname.startsWith("/seller");

  // Only show chatbot on user-facing pages, not seller pages
  return !isSellerRoute ? <CustomerSupportChatbot /> : null;
};

const App = () => {
  const [darkMode, setDarkMode] = React.useState(false);

  // Toggle function

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-100 ">
        <ConditionalNavbar />
        <ConditionalHeader />

        {/* Wrap routes with Suspense for lazy loading */}
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Demo Route - To test lazy loading and fallbacks */}
            <Route path="/demo" element={<DemoPage />} />

            {/* user routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/wishlist" element={<WishList />} />

            {/* Seller Routes */}
            <Route path="/seller" element={<Seller />} />
            <Route path="/seller/login" element={<SellerLogin />} />
            <Route path="/seller/signup" element={<SellerSignup />} />
            <Route path="/seller/add-phone" element={<SellerPhoneNumber />} />
            <Route path="/seller/listings" element={<SellerListings />} />
            <Route path="/seller/listings/add" element={<AddProduct />} />
            <Route path="/seller/settings" element={<SellerSettings />} />
            <Route path="/support" element={<SellerSupport />} />
            <Route
              path="/seller/notifications"
              element={<SellerNotifications />}
            />
            <Route
              path="/seller/forgot-password"
              element={<SellerForgotPassword />}
            />
          </Routes>
        </Suspense>

        {/* Customer Support Chatbot - only on user pages */}
        <ConditionalChatbot />
      </div>
    </Router>
  );
};

export default App;
