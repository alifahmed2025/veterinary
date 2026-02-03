'use client'

import Header from '@/components/header'
import Hero from '@/components/hero'
import BestSellingProducts from '@/components/best-selling-products'
import ProductClassification from '@/components/product-classification'


import Footer from '@/components/footer'
import WhyChooseUs from '@/components/why-choose-us'

export default function Home() {
  return (
    <main className="bg-background">
      <div className="w-full border-b border-blue-800">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="py-3 text-center text-3xl md:text-4xl font-bold text-foreground">Welcome to our store</h1>
      </div>
    </div>
      <Header />
      <Hero />
      <BestSellingProducts />
      <ProductClassification />
      <WhyChooseUs />
      <Footer />
    </main>
  )
}
