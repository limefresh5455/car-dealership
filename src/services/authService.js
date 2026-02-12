import { apiService } from "./apiService";

class AuthService {
  TOKEN_KEY = "dealer_admin_token";
  REFRESH_TOKEN_KEY = "dealer_admin_refresh_token";

  async login({ username, password, rememberMe }) {
    const response = await apiService.post("/admin/login", {
      username,
      password,
    });

    const token = response.access_token;
    const refreshToken = response.refresh_token;

    if (!token) {
      throw new Error("Invalid login response");
    }

    // Store both tokens (refresh_token stored for future use)
    if (rememberMe) {
      localStorage.setItem(this.TOKEN_KEY, token);
      if (refreshToken) {
        localStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
      }
    } else {
      sessionStorage.setItem(this.TOKEN_KEY, token);
      if (refreshToken) {
        sessionStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
      }
    }

    return {
      username,
      token,
      refreshToken,
    };
  }

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    sessionStorage.removeItem(this.TOKEN_KEY);
    sessionStorage.removeItem(this.REFRESH_TOKEN_KEY);
  }

  getToken() {
    return (
      localStorage.getItem(this.TOKEN_KEY) ||
      sessionStorage.getItem(this.TOKEN_KEY)
    );
  }

  getRefreshToken() {
    return (
      localStorage.getItem(this.REFRESH_TOKEN_KEY) ||
      sessionStorage.getItem(this.REFRESH_TOKEN_KEY)
    );
  }

  isAuthenticated() {
    return !!this.getToken();
  }

  getCurrentUser() {
    const token = this.getToken();
    return token ? { token } : null;
  }
}

export const authService = new AuthService();
