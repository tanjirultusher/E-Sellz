"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { isAuthenticated } from "@/utils/auth";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check authentication status
    const checkAuth = async () => {
      if (isAuthenticated()) {
        router.push("/dashboard");
        return;
      }
      setIsLoading(false);
    };
    
    checkAuth();
  }, [router]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    
    if (email === "admin@example.com" && password === "123456") {
      // Store auth credentials in cookies
      document.cookie = `auth=true; path=/; max-age=${60 * 60 * 24 * 7}`; // 7 days
      document.cookie = `userEmail=${email}; path=/; max-age=${60 * 60 * 24 * 7}`;
      
      // Trigger a storage event to notify other components
      window.dispatchEvent(new Event('storage'));
      
      // Small delay to ensure cookies are set before redirect
      setTimeout(() => {
        router.push("/items");
      }, 100);
    } else {
      setError("Invalid email or password. Use admin@example.com / 123456");
    }
  };

  if (isLoading) {
    return (
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content text-center">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      </div>
    );
  }

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Please Login!</h1>
          
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 w-full text-black rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1 w-full text-black rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button
                type="submit"
                className="w-full bg-primary text-white py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition"
              >
                Sign In
              </button>
            </form>
            
            <div className="divider"></div>
            <p className="text-center text-sm text-gray-600">
              Use <strong>admin@example.com</strong> and <strong>123456</strong> to log in.
            </p>
            
            
          </div>
        </div>
      </div>
    </div>
  );
}
