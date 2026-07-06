import type { Metadata } from "next";
import { CheckoutClient } from "./checkout-client";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Secure checkout — instant access to your products.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
