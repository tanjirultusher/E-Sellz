"use client";

import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { getUserEmail } from '@/utils/auth';
import Link from 'next/link';

export default function DashboardPage() {
  const userEmail = getUserEmail();

  return (
    <ProtectedRoute>
      <div className="py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* User Info Card */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title">Welcome Back!</h2>
                <p className="text-gray-600">Email: {userEmail}</p>
                <div className="divider"></div>
                <p className="text-sm text-gray-500">
                  This is a protected page. Only authenticated users can access this content.
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title">Quick Actions</h2>
                <div className="space-y-3">
                  <Link href="/items" className="btn btn-primary btn-block">
                    Browse Products
                  </Link>
                  <button className="btn btn-outline btn-block">
                    View Orders
                  </button>
                  <button className="btn btn-outline btn-block">
                    Account Settings
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="stats shadow w-full mt-8">
            <div className="stat">
              <div className="stat-title">Total Orders</div>
              <div className="stat-value">0</div>
              <div className="stat-desc">No orders yet</div>
            </div>
            
            <div className="stat">
              <div className="stat-title">Wishlist Items</div>
              <div className="stat-value">0</div>
              <div className="stat-desc">Add items to wishlist</div>
            </div>
            
            <div className="stat">
              <div className="stat-title">Account Status</div>
              <div className="stat-value text-success">Active</div>
              <div className="stat-desc">Member since 2025</div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
