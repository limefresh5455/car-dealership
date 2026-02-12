import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService";
import { useToast } from "../hooks/useToast.jsx";

export function useAuth() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [state, setState] = useState({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    const user = authService.getCurrentUser();
    setState({
      user,
      isAuthenticated: !!user,
      isLoading: false,
    });
  }, []);

  const login = useCallback(
    async (credentials) => {
      try {
        const user = await authService.login(credentials);

        toast({
          variant: "success",
          title: "Login successful",
          description: "Welcome back!",
        });

        setState({
          user,
          isAuthenticated: true,
          isLoading: false,
        });

        navigate("/dashboard");

        return user;
      } catch (error) {
        toast({
          title: "Login failed",
          description: error.message || "Invalid credentials",
          variant: "destructive",
        });

        throw error;
      }
    },
    [navigate, toast]
  );

  const logout = useCallback(() => {
    authService.logout();

    toast({
      variant: "success",
      title: "Logged out",
      description: "You have been logged out successfully",
    });

    setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });

    navigate("/login");
  }, [navigate, toast]);

  return {
    ...state,
    login,
    logout,
  };
}