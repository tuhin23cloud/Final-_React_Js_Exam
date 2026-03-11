"use client";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function Navbar() {
  const count = useSelector((s: RootState) =>
    s.cart.items.reduce((a, b) => a + b.qty, 0)
  );

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-green-600 via-green-500 to-emerald-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* App Name */}
        <h1 className="text-lg sm:text-xl font-bold tracking-wide">
          🥬 Grocery App
        </h1>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          
          {/* Cart Button */}
          <Link
            href="/cart"
            className="relative bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-full text-sm sm:text-base"
          >
            🛒 Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {count}
              </span>
            )}
          </Link>

          {/* Home Button (at very end) */}
          <Link
            href="/"
            className="bg-white text-green-700 hover:bg-gray-100 transition px-4 py-2 rounded-full font-semibold text-sm sm:text-base"
          >
            Home
          </Link>
        </div>
      </div>
    </nav>
  );
}