"use client";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { removeItem, undo } from "@/redux/cartSlice";
import CouponInput from "@/components/CouponInput";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const dispatch = useDispatch();
  const router = useRouter(); // ✅ added
  const { items, discount } = useSelector((s: RootState) => s.cart);

  const total = items.reduce((a, b) => a + b.price * b.qty, 0);
  const final = total - (total * discount) / 100;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800">
        🛒 Your Cart
      </h1>

      {/* Cart Items */}
      <div className="bg-white rounded-2xl shadow-sm border divide-y">
        {items.length === 0 && (
          <p className="p-6 text-center text-gray-500">
            Your cart is empty
          </p>
        )}

        {items.map(item => (
          <div
            key={item.id}
            className="flex items-center justify-between p-4"
          >
            <div>
              <p className="font-semibold text-gray-800">
                {item.name}
              </p>
              <p className="text-sm text-gray-500">
                ₹{item.price} × {item.qty}
              </p>
            </div>

            <button
              onClick={() => dispatch(removeItem(item.id))}
              className="text-red-500 hover:text-red-600 text-sm font-medium"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Coupon Section */}
      {items.length > 0 && <CouponInput total={total} />}

      {/* Price Summary */}
      <div className="bg-white rounded-2xl shadow-sm border p-4 space-y-2">
        <div className="flex justify-between text-gray-700">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        <div className="flex justify-between text-gray-700">
          <span>Discount</span>
          <span>{discount}%</span>
        </div>

        <div className="flex justify-between font-bold text-lg text-gray-900">
          <span>Final Amount</span>
          <span>₹{final}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={() => dispatch(undo())}
          className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-xl transition"
        >
          Undo Last Action
        </button>

        <button
          onClick={() => router.push("/checkout")} // ✅ enabled
          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl transition"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}