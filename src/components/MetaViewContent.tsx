"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

type Props = {
  productId: number;
  name: string;
  category: string;
  price: number;
};

export default function MetaViewContent({ productId, name, category, price }: Props) {
  useEffect(() => {
    // Trimite evenimentul doar dacă Meta Pixel este deja instalat pe site.
    if (typeof window.fbq !== "function") return;
    window.fbq("track", "ViewContent", {
      content_ids: [String(productId)],
      content_type: "product",
      content_name: name,
      content_category: category,
      value: price,
      currency: "RON",
    });
  }, [productId, name, category, price]);

  return null;
}
