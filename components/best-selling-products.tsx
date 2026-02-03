"use client"

import { useState } from "react"
import { useCart } from "@/context/cart-context"
import { ShoppingCart, Check } from "lucide-react"
import Link from "next/link"

export default function BestSellingProducts() {
  const { addToCart } = useCart()
  const [addingId, setAddingId] = useState<number | null>(null)

  const handleAddToCart = (product: any) => {
    setAddingId(product.id)
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    setTimeout(() => setAddingId(null), 1500)
  }

  // ৮টি প্রোডাক্টের লিস্ট
  const products = [
    { id: 1, name: "Premium Fish Feed Pro", price: "$24.99", originalPrice: "$39.99", image: "/fish-feed-premium.jpg", rating: 4.8 },
    { id: 2, name: "Cattle Nutrition Plus", price: "$49.99", originalPrice: "$79.99", image: "/cattle-nutrition.jpg", rating: 4.9 },
    { id: 3, name: "Poultry Health Supplement", price: "$34.99", originalPrice: "$54.99", image: "/poultry-health.jpg", rating: 4.7 },
    { id: 4, name: "Veterinary Antibiotics Kit", price: "$89.99", originalPrice: "$129.99", image: "/vet-antibiotics.jpg", rating: 4.9 },
    { id: 5, name: "Animal Vitamin Complex", price: "$29.99", originalPrice: "$49.99", image: "/animal-vitamins.jpg", rating: 4.8 },
    { id: 6, name: "Farm Disinfectant Pro", price: "$19.99", originalPrice: "$34.99", image: "/farm-disinfectant.jpg", rating: 4.6 },
    { id: 7, name: "Dairy Cattle Feed Mix", price: "$44.99", originalPrice: "$69.99", image: "/dairy-feed-mix.jpg", rating: 4.8 },
    { id: 8, name: "Aqua Farm System Kit", price: "$79.99", originalPrice: "$119.99", image: "/aqua-farm-kit.jpg", rating: 4.9 },
  ]

  return (
    <section id="best-selling" className="py-16 md:py-24 bg-background">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header (আগের মতই) */}
        <div className="mb-12">
          <h2 className="text-center text-2xl md:text-4xl text-blue-800 font-bold uppercase tracking-tight">Best-Selling Products</h2>
          <div className="mt-6 flex items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <p className="text-sm md:text-xl font-bold text-gray-800">New Arrivals</p>
            <button className="px-6 py-2 border border-black rounded-lg text-sm hover:bg-gray-900 hover:text-white transition-all font-bold">
              View All
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow group"
            >
              {/* Product Image - No extra icons or bg on hover */}
              <Link href={`/products/${product.id}`} className="relative block overflow-hidden bg-muted aspect-square">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-primary text-white px-2 py-1 rounded text-[10px] font-bold">
                  SAVE
                </div>
              </Link>

              {/* Product Info */}
              <div className="p-3 md:p-4">
                <h3 className="text-xs md:text-sm font-bold text-gray-800 mb-2 line-clamp-2 h-8 md:h-10">
                  {product.name}
                </h3>

                <div className="flex items-center gap-1 mb-2">
                  <div className="flex text-yellow-400 text-[10px]">
                    {"★".repeat(5)}
                  </div>
                  <span className="text-[10px] text-gray-400 font-medium">({product.rating})</span>
                </div>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-base md:text-lg font-black text-gray-900">{product.price}</span>
                  <span className="text-xs text-gray-400 line-through">{product.originalPrice}</span>
                </div>

                {/* Professional Animated Button */}
                <button
                  disabled={addingId === product.id}
                  onClick={() => handleAddToCart(product)}
                  className={`relative w-full h-10 md:h-11 rounded-lg font-bold text-xs uppercase tracking-wider transition-all duration-300 overflow-hidden active:scale-95 ${
                    addingId === product.id 
                    ? "bg-green-600 text-white" 
                    : "bg-primary text-primary-foreground hover:opacity-90"
                  }`}
                >
                  {/* Default Text (Slides Up) */}
                  <div className={`flex items-center justify-center gap-2 h-full w-full transition-all duration-500 ${addingId === product.id ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
                    <ShoppingCart size={14} strokeWidth={2.5} />
                    <span>Add to Cart</span>
                  </div>
                  
                  {/* Success Text (Slides from Bottom) */}
                  <div className={`absolute inset-0 flex items-center justify-center gap-2 h-full w-full transition-all duration-500 ${addingId === product.id ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
                    <Check size={18} strokeWidth={3} />
                    <span>Added!</span>
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}