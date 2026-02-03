"use client"

import { ReactNode } from "react"
import { CartProvider } from "@/context/cart-context"

export function CartProviderWrapper({ children }: { children: ReactNode }) {
  return <CartProvider>{children}</CartProvider>
}
