"use client";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_10%_20%,#fdfbfb,#ebedee,#e3f2fd,#fce4ec,#ede7f6)]">
      <div className="w-[380px] p-6">
        {/* Language */}
        <p className="text-sm text-center mb-5 text-gray-500">English (UK)</p>

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="/instagram-logo.png"
            alt="Instagram"
            className="h-12"
          />
        </div>

        {/* Form */}
        <form className="flex flex-col space-y-3">
          <input
            type="text"
            placeholder="Username, email address or mobile number"
            className="w-full bg-[#fafafa] border border-gray-300 text-sm rounded-sm px-3 py-2 focus:outline-none focus:border-gray-400"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full bg-[#fafafa] border border-gray-300 text-sm rounded-sm px-3 py-2 focus:outline-none focus:border-gray-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2 text-xs text-gray-600 font-medium"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button
            type="submit"
            className="bg-[#0095f6] text-white rounded-md py-2 font-medium hover:bg-[#1877f2]"
          >
            Log in
          </button>
        </form>

        {/* Forgot password */}
        <div className="text-center mt-4">
          <a href="#" className="text-sm text-blue-600">
            Forgotten password?
          </a>
        </div>

        {/* Create Account */}
        <div className="text-center mt-6">
          <button className="border border-gray-300 rounded-md px-4 py-2 text-sm font-medium">
            Create new account
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-xs text-gray-500">
          <p>© Meta</p>
        </div>
      </div>
    </div>
  );
}
