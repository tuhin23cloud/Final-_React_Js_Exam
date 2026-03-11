"use client";
import { useState } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import FilterSort from "@/components/FilterSort";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (category) filtered = filtered.filter(p => p.category === category);
  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);

  return (
    <main className="p-6 space-y-4">
      <SearchBar value={search} onChange={setSearch} />
      <FilterSort setCategory={setCategory} setSort={setSort} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}