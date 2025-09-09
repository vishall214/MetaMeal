import React, { useEffect, Suspense } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider } from "styled-components";
import theme from "./theme";
import GlobalStyles from "./styles/GlobalStyles";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import ToastProvider from "./components/Toast";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Services
import BackendKeepAlive from "./services/keepAlive";

// Layout and Loading components (loaded immediately)
import Layout from "./components/Layout";
import Loading from "./components/Loading";

// Lazy load heavy pages with GSAP, Leaflet, Chart.js dependencies
const Landing = React.lazy(() => import("./pages/Landing"));
const FoodExplorer = React.lazy(() => import("./pages/FoodExplorer"));
const Analytics = React.lazy(() => import("./pages/Analytics"));

// Lazy load other pages to reduce initial bundle size
const Login = React.lazy(() => import("./pages/Login"));
const Register = React.lazy(() => import("./pages/Register"));
const Home = React.lazy(() => import("./pages/Home"));
const MealPlan = React.lazy(() => import("./pages/MealPlan"));
const Quiz = React.lazy(() => import("./pages/Quiz"));
const About = React.lazy(() => import("./pages/About"));
const Consultation = React.lazy(() => import("./pages/Consultation"));
const NutritionInfo = React.lazy(() => import("./pages/NutritionInfo"));
const Profile = React.lazy(() => import("./pages/Profile"));
const Recommendations = React.lazy(() => import("./pages/Recommendations"));
const NotFound = React.lazy(() => import("./pages/NotFound"));
const Library = React.lazy(() => import("./pages/Library"));

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Layout>{children}</Layout>;
};

// Public Route Component (always shows children, even if logged in)
const PublicRoute = ({ children }) => {
  const { loading } = useAuth();

  // Wait for auth state to be determined
  if (loading) {
    return <div>Loading...</div>;
  }

  // For Library page, we want to show the sidebar
  if (window.location.pathname === "/library") {
    return <Layout isPublic={false}>{children}</Layout>;
  }

  return <Layout isPublic>{children}</Layout>;
};

function App() {
  // Initialize keep-alive service for production
  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      const keepAlive = new BackendKeepAlive();
      keepAlive.start();

      // Cleanup on unmount
      return () => {
        keepAlive.stop();
      };
    }
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AuthProvider>
        <ToastProvider>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
          />
          <Router>
            <Suspense fallback={<Loading />}>
              <Routes>
                {/* Public Routes */}
                <Route
                  path="/"
                  element={
                    <PublicRoute>
                      <Landing />
                    </PublicRoute>
                  }
                />
                <Route
                  path="/login"
                  element={
                    <PublicRoute>
                      <Login />
                    </PublicRoute>
                  }
                />
                <Route
                  path="/register"
                  element={
                    <PublicRoute>
                      <Register />
                    </PublicRoute>
                  }
                />
                <Route path="/about" element={<About />} />

                {/* Protected Routes */}
                <Route
                  path="/home"
                  element={
                    <ProtectedRoute>
                      <Home />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/quiz"
                  element={
                    <ProtectedRoute>
                      <Quiz />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/meal-plan"
                  element={
                    <ProtectedRoute>
                      <MealPlan />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/consultation"
                  element={
                    <ProtectedRoute>
                      <Consultation />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/analytics"
                  element={
                    <ProtectedRoute>
                      <Analytics />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/nutrition-info"
                  element={
                    <ProtectedRoute>
                      <NutritionInfo />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/recommendations"
                  element={
                    <ProtectedRoute>
                      <Recommendations />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/food-explorer"
                  element={
                    <ProtectedRoute>
                      <FoodExplorer />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/library"
                  element={
                    <PublicRoute>
                      <Library />
                    </PublicRoute>
                  }
                />

                {/* 404 Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </Router>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
