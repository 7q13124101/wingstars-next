import { API_BASE_URL, ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { AuthData, LoginCredentials } from "@/types/auth";
import Cookies from "js-cookie";

export const authService = {
  login: async (credentials: LoginCredentials): Promise<ApiResponse<AuthData>> => {
    const response = await fetch(`${API_BASE_URL}${ENDPOINTS.AUTH.LOGIN}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    return await response.json();
  },

  refreshToken: async (refreshToken: string): Promise<ApiResponse<AuthData>> => {
    const response = await fetch(`${API_BASE_URL}${ENDPOINTS.AUTH.REFRESH_TOKEN}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    });

    return await response.json();
  },

  setTokens: (data: AuthData) => {
    if (typeof window !== "undefined") {
      Cookies.set("accessToken", data.accessToken, { expires: 7, path: "/" });
      Cookies.set("refreshToken", data.refreshToken, { expires: 7, path: "/" });
      Cookies.set("tokenType", data.tokenType, { expires: 7, path: "/" });
    }
  },

  getAccessToken: () => {
    if (typeof window !== "undefined") {
      return Cookies.get("accessToken") || null;
    }
    return null;
  },

  getRefreshToken: () => {
    if (typeof window !== "undefined") {
      return Cookies.get("refreshToken") || null;
    }
    return null;
  },

  logout: () => {
    if (typeof window !== "undefined") {
      Cookies.remove("accessToken", { path: "/" });
      Cookies.remove("refreshToken", { path: "/" });
      Cookies.remove("tokenType", { path: "/" });
    }
  }
};
