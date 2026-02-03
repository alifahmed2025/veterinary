'use client'

import { useState, useMemo } from 'react'
import { X, Search as SearchIcon } from 'lucide-react'
import Link from 'next/link'

interface Product {
  id: number
  name: string
  price: string
  image: string
  category: string
}

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  products: Product[]
}

export default function SearchModal({ isOpen, onClose, products }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return []
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery, products])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50" onClick={onClose}>
      <div
        className="fixed inset-0 z-50 overflow-hidden flex items-start justify-center pt-12 md:pt-20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full max-w-2xl bg-background rounded-lg shadow-2xl mx-4">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-2xl font-bold text-foreground">Search Products</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Close search"
            >
              <X size={24} className="text-foreground" />
            </button>
          </div>

          {/* Search Input */}
          <div className="p-6 border-b border-border">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-3 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search by product name or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                autoFocus
              />
            </div>
          </div>

          {/* Results */}
          <div className="p-6 max-h-96 overflow-y-auto">
            {searchQuery.trim() === '' ? (
              <div className="text-center py-12">
                <SearchIcon className="mx-auto mb-4 text-muted-foreground" size={48} />
                <p className="text-muted-foreground text-lg">Enter a search term to find products</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No products found matching "{searchQuery}"</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    onClick={onClose}
                    className="group block bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg hover:border-primary transition-all"
                  >
                    <div className="relative h-32 overflow-hidden bg-muted">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="font-semibold text-foreground text-sm line-clamp-2 group-hover:text-primary">
                        {product.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-2">{product.category}</p>
                      <p className="text-primary font-bold">{product.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              {searchQuery.trim() === '' ? 'Start typing to search' : `Found ${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''}`}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
