
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function SignUp() {
  const router = useRouter();
  const { isLoggedIn } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      router.push("/");
    } else {
      setIsCheckingSession(false);
    }
  }, [isLoggedIn, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/user/session/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        credentials: "include",
      });

      if (res.ok) {
        router.push("/user/login");
      } else {
        const data = await res.json().catch(() => null);

        setErrorMessage(
          data?.message ||
            (res.status === 400
              ? "Username sudah digunakan."
              : "Terjadi kesalahan server.")
        );
      }
    } catch {
      setErrorMessage("Tidak dapat terhubung ke server. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isCheckingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFFFF]">
        <p className="text-[#777777] text-base">Loading...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFFFF] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-[420px]">

        {/* Header */}
        <div className="text-center mb-9">
          <h1 className="text-4xl font-bold text-[#D94F50] mb-3">
            Sign Up
          </h1>
          <p className="text-[#777777] text-sm">
            Buat akun Kamus Bahasa Rejang
          </p>
        </div>

        {/* Sign Up Card */}
        <div className="bg-white border border-[#E8E8E8] rounded-lg p-7 sm:p-9">

          {errorMessage && (
            <div className="mb-6 px-4 py-3 rounded-md bg-[#FCE8E6] border border-[#F8D7D5]">
              <p className="text-[#C74445] text-sm font-medium">
                {errorMessage}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-[#303030] mb-2">
                Username
              </label>

              <input
                type="text"
                placeholder="Buat username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 text-base rounded-md border border-[#E8E8E8] bg-white text-[#303030] placeholder:text-[#AAAAAA] outline-none transition-colors focus:border-[#D94F50]"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-[#303030] mb-2">
                Password
              </label>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Buat password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 text-base rounded-md border border-[#E8E8E8] bg-white text-[#303030] placeholder:text-[#AAAAAA] outline-none transition-colors focus:border-[#D94F50]"
                required
              />
            </div>

            {/* Show Password */}
            <label className="flex items-center gap-2 text-sm text-[#777777] cursor-pointer w-fit">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
                className="w-4 h-4 accent-[#D94F50] cursor-pointer"
              />
              Tampilkan password
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 mt-1 rounded-md bg-[#D94F50] hover:bg-[#C74445] text-white font-semibold text-base transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Memproses..." : "Sign Up"}
            </button>
          </form>

          {/* Login */}
          <div className="mt-7 pt-6 border-t border-[#E8E8E8] text-center">
            <p className="text-sm text-[#777777]">
              Sudah punya akun?{" "}
              <a
                href="/user/login"
                className="text-[#D94F50] font-semibold hover:underline"
              >
                Login
              </a>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-[#AAAAAA] mt-7">
          Kamus Bahasa Rejang
        </p>
      </div>
    </main>
  );
}
