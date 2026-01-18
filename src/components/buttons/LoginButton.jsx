"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated, logout, getUserEmail } from "@/utils/auth";

const LoginButton = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Check authentication status on mount and when cookies change
  const checkAuthStatus = () => {
    const authStatus = isAuthenticated();
    const email = getUserEmail() || "";
    setIsAuth(authStatus);
    setUserEmail(email);
    setIsLoading(false);
  };

  useEffect(() => {
    checkAuthStatus();
    
    // Listen for storage events (when cookies change in other tabs)
    const handleStorageChange = () => {
      checkAuthStatus();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Also check periodically in case cookies were set programmatically
    const interval = setInterval(checkAuthStatus, 1000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setIsAuth(false);
    setUserEmail("");
    router.push("/");
  };

  if (isLoading) {
    return (
      <div className="btn btn-primary btn-outline loading">
        Loading
      </div>
    );
  }

  if (isAuth) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm hidden md:inline">{userEmail}</span>
        <button onClick={handleLogout} className="btn btn-primary btn-outline">
          Logout
        </button>
      </div>
    );
  }

  return (
    <Link href={"/login"} className="btn btn-primary p-4 rounded-sm btn-outline">
      Login
    </Link>
  );
};

export default LoginButton;