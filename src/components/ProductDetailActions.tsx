"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductDetailActions({ productId }: { productId: number }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <div className="product-detail-actions">
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => {
          add(productId);
          setAdded(true);
        }}
      >
        {added ? "Adăugat în coș ✓" : "Adaugă în coș"}
      </button>
      {added && <Link className="btn btn-secondary" href="/cos">Vezi coșul</Link>}
    </div>
  );
}
