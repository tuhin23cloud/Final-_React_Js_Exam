"use client";
import { useDispatch } from "react-redux";
import { addItem } from "@/redux/cartSlice";

export default function ProductCard({ product }: any) {
  const dispatch = useDispatch();

  return (
    <div className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
      
      {/* Image */}
      <div className="relative h-40 w-full overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Price Badge */}
        <span className="absolute top-3 right-3 bg-green-600 text-white text-sm font-semibold px-3 py-1 rounded-full shadow">
          ₹{product.price}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-gray-800">
          {product.name}
        </h2>

        <p className="text-sm text-gray-500 capitalize">
          Fresh & quality grocery item
        </p>

        {/* Button */}
        <button
          onClick={() => dispatch(addItem(product))}
          className="mt-3 w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white py-2.5 rounded-xl font-medium hover:opacity-90 active:scale-[0.98] transition-all"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}