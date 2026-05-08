import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppNavbar from "@/components/layout/AppNavbar";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AdminDashboardPage from "@/features/admin/AdminDashboardPage";
import LoginPage from "@/features/auth/LoginPage";
import SignupPage from "@/features/auth/SignupPage";
import { AuthProvider } from "@/features/auth/auth-context";
import UserDashboardPage from "@/features/dashboard/UserDashboardPage";
import DiseaseDetectionPage from "@/features/disease/DiseaseDetectionPage";
import FertilizerRecommendationPage from "@/features/fertilizer/FertilizerRecommendationPage";
import HomePage from "@/features/home/HomePage";
import NotFoundPage from "@/features/home/NotFoundPage";
import ProtectedRoute from "@/routes/ProtectedRoute";
import RoleRoute from "@/routes/RoleRoute";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppNavbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />

              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<UserDashboardPage />} />
                <Route path="/disease-detection" element={<DiseaseDetectionPage />} />
                <Route path="/fertilizer" element={<FertilizerRecommendationPage />} />

                <Route element={<RoleRoute allowedRole="admin" />}>
                  <Route path="/admin" element={<AdminDashboardPage />} />
                </Route>
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
