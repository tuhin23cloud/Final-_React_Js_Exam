"use client";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { applyDiscount } from "@/redux/cartSlice";
import { coupons } from "@/data/coupon";

export default function CouponInput({ total }: { total: number }) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();

  const applyCoupon = () => {
    const coupon = coupons.find(
      c => c.code === code.toUpperCase()
    );

    if (!coupon) {
      setMessage("❌ Invalid coupon code");
      return;
    }

    if (total < coupon.minAmount) {
      setMessage(
        `⚠️ Minimum cart value ₹${coupon.minAmount} required`
      );
      return;
    }

    dispatch(applyDiscount(coupon.discount));
    setMessage(`✅ ${coupon.discount}% discount applied`);
  };

  return (
    <div className="mt-4 bg-white p-4 rounded-2xl border shadow-sm">
      <h3 className="font-semibold text-gray-700 mb-2">
        Apply Coupon
      </h3>

      <div className="flex gap-2">
        <input
          value={code}
          onChange={e => setCode(e.target.value)}
          placeholder="Enter coupon code"
          className="flex-1 border rounded-xl px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
        />

        <button
          onClick={applyCoupon}
          className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition"
        >
          Apply
        </button>
      </div>

      {message && (
        <p className="mt-2 text-sm text-gray-600">{message}</p>
      )}
    </div>
  );
}