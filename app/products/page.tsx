import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsIndex } from "./products-index";

export const metadata: Metadata = {
  title: "All products",
  description:
    "Browse every course, template, ebook, membership, and coaching offer from the studio in one place.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsIndex />
    </Suspense>
  );
}
