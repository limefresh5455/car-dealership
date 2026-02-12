import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { TooltipProvider } from "../src/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Login } from "../src/pages/Login";
import { Dashboard } from "../src/pages/Dashboard";
import { AddDealer } from "../src/pages/AddDealer";
import { DealerDashboard } from "../src/pages/DealerDashboard";
import { AdminLayout } from "../src/components/layout/AdminLayout";
import NotFound from "../src/pages/NotFound";
import { useAuth } from "../src/hooks/useAuth";
import { ErrorLogs } from "./pages/ErrorLogs";

const queryClient = new QueryClient();

function ProtectedRoute({ isAuthenticated, onLogout }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <AdminLayout onLogout={onLogout} />;
}

function AppRoutes() {
  const { isAuthenticated, isLoading, login, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login onLogin={login} isLoading={isLoading} />
          )
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute
            isAuthenticated={isAuthenticated}
            onLogout={logout}
          />
        }
      >
        <Route index element={<Dashboard />} />
        <Route
          path="dealer-dashboard/:dealerId"
          element={<DealerDashboard />}
        />
        <Route path="add-dealer" element={<AddDealer />} />
        <Route path="error-logs" element={<ErrorLogs />} />
      </Route>

      <Route
        path="/"
        element={
          <Navigate
            to={isAuthenticated ? "/dashboard" : "/login"}
            replace
          />
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
