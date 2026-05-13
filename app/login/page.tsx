"use client";

import { useState } from "react";
import { Lock, User, Loader2, ChevronRight } from "lucide-react";
import { authService } from "@/services/authService";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [credentials, setCredentials] = useState({
    username: "superadmin",
    password: "123456",
  });
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" | null }>({
    text: "",
    type: null,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: null });

    try {
      const data = await authService.login(credentials);

      if (data.status === 200 && data.data) {
        // Lưu token vào localStorage
        authService.setTokens(data.data);
        
        setMessage({ text: "Đăng nhập thành công! Đang chuyển hướng...", type: "success" });
        console.log("Login Success:", data);
        
        // Chuyển hướng sau 1 giây
        setTimeout(() => {
          window.location.href = "/admin";
        }, 1000);
      } else {
        setMessage({ 
          text: `Đăng nhập thất bại: ${data.message || "Thông tin không chính xác"}`, 
          type: "error" 
        });
      }
    } catch (error) {
      console.error("Login Error:", error);
      setMessage({ text: "Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại CORS hoặc kết nối mạng.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-zinc-50/50 p-4 dark:bg-zinc-950/50">
      <div className="w-full max-w-100 space-y-6">
        <div className="flex flex-col items-center space-y-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white dark:bg-white dark:text-black shadow-lg">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Chào mừng trở lại</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Nhập thông tin để truy cập hệ thống quản trị
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 backdrop-blur-sm">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">
                Tài khoản
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
                <input
                  name="username"
                  type="text"
                  required
                  value={credentials.username}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-zinc-200 bg-zinc-50/50 px-9 py-2 text-sm placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:border-zinc-800 dark:bg-zinc-900 dark:placeholder:text-zinc-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium leading-none">
                  Mật khẩu
                </label>
                <a href="#" className="text-xs text-zinc-500 hover:text-black dark:hover:text-white underline-offset-4 hover:underline">
                  Quên mật khẩu?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
                <input
                  name="password"
                  type="password"
                  required
                  value={credentials.password}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-zinc-200 bg-zinc-50/50 px-9 py-2 text-sm placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 dark:border-zinc-800 dark:bg-zinc-900 dark:placeholder:text-zinc-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-10 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90"
            >
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <span className="flex items-center">
                  Đăng nhập <ChevronRight className="ml-1 h-4 w-4" />
                </span>
              )}
            </button>
          </form>

          {message.type && (
            <div 
              className={`mt-4 rounded-lg p-3 text-sm font-medium ${
                message.type === "success" 
                ? "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400" 
                : "bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400"
              }`}
            >
              {message.text}
            </div>
          )}
        </div>

        <p className="px-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Chưa có tài khoản?{" "}
          <a href="#" className="underline underline-offset-4 hover:text-black dark:hover:text-white">
            Liên hệ quản trị viên
          </a>
        </p>
      </div>
    </div>
  );
}
