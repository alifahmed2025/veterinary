"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { ShoppingCart } from "lucide-react"
import Image from "next/image"
//import Hero from "@/components/hero"

export default function ProductsPage() {


  const products = [
  { id: 1, title: "Veterinary Pharmaceuticals", img: "/alif1.webp" },
  { id: 2, title: "Pet Health  Products", img: "/alif2.webp" },
  { id: 3, title: "Premix", img: "/alif3.webp" },
  { id: 4, title: "Feed Additives Raw Material", img: "/alif4.webp" },
  { id: 5, title: "Aquatic Feed Additives", img: "/alif5.png" },
  { id: 6, title: "Poultry Feed Additives", img: "/alif6.webp" },
  { id: 7, title: "Livestock Feed Additives", img: "/alif7.webp" },
];


  const allProducts = [
    {
      id: 1,
      name: "Premium Digital Package",
      price: "$49.99",
      originalPrice: "$79.99",
      image: "/digital-product-package.jpg",
      rating: 4.8,
      reviews: 128,
      category: "Digital",
    },
    {
      id: 2,
      name: "Business Software Suite",
      price: "$99.99",
      originalPrice: "$149.99",
      image: "/business-software.jpg",
      rating: 4.9,
      reviews: 256,
      category: "Software",
    },
    {
      id: 3,
      name: "Creative Tools Bundle",
      price: "$129.99",
      originalPrice: "$199.99",
      image: "/creative-tools.jpg",
      rating: 4.7,
      reviews: 189,
      category: "Tools",
    },
    {
      id: 4,
      name: "Enterprise Solution",
      price: "$299.99",
      originalPrice: "$399.99",
      image: "/enterprise-solution.jpg",
      rating: 4.9,
      reviews: 342,
      category: "Enterprise",
    },
    {
      id: 5,
      name: "Analytics Dashboard",
      price: "$79.99",
      originalPrice: "$129.99",
      image: "/analytics-dashboard.png",
      rating: 4.8,
      reviews: 203,
      category: "Analytics",
    },
    {
      id: 6,
      name: "Cloud Storage Pro",
      price: "$39.99",
      originalPrice: "$69.99",
      image: "/cloud-storage.jpg",
      rating: 4.6,
      reviews: 174,
      category: "Storage",
    },
    {
      id: 7,
      name: "Team Collaboration",
      price: "$59.99",
      originalPrice: "$99.99",
      image: "/team-collaboration.jpg",
      rating: 4.8,
      reviews: 216,
      category: "Collaboration",
    },
    {
      id: 8,
      name: "Automation Suite",
      price: "$89.99",
      originalPrice: "$149.99",
      image: "/automation-software.jpg",
      rating: 4.9,
      reviews: 298,
      category: "Automation",
    },
    {
      id: 9,
      name: "Advanced CRM System",
      price: "$149.99",
      originalPrice: "$249.99",
      image: "/crm-system.jpg",
      rating: 4.7,
      reviews: 245,
      category: "CRM",
    },
    {
      id: 10,
      name: "Email Marketing Pro",
      price: "$69.99",
      originalPrice: "$119.99",
      image: "/email-marketing.jpg",
      rating: 4.8,
      reviews: 187,
      category: "Marketing",
    },
    {
      id: 11,
      name: "SEO Optimization Tool",
      price: "$59.99",
      originalPrice: "$99.99",
      image: "/seo-tool.jpg",
      rating: 4.6,
      reviews: 156,
      category: "SEO",
    },
    {
      id: 12,
      name: "Social Media Manager",
      price: "$44.99",
      originalPrice: "$79.99",
      image: "/social-media.jpg",
      rating: 4.7,
      reviews: 213,
      category: "Social",
    },
    {
      id: 13,
      name: "Project Management Hub",
      price: "$89.99",
      originalPrice: "$149.99",
      image: "/project-management.jpg",
      rating: 4.9,
      reviews: 324,
      category: "Management",
    },
    {
      id: 14,
      name: "Financial Dashboard",
      price: "$119.99",
      originalPrice: "$199.99",
      image: "/financial-dashboard.jpg",
      rating: 4.8,
      reviews: 178,
      category: "Finance",
    },
    {
      id: 15,
      name: "Data Analytics Suite",
      price: "$179.99",
      originalPrice: "$279.99",
      image: "/data-analytics.jpg",
      rating: 4.9,
      reviews: 267,
      category: "Analytics",
    },
    {
      id: 16,
      name: "Video Editing Pro",
      price: "$99.99",
      originalPrice: "$179.99",
      image: "/video-editing.jpg",
      rating: 4.7,
      reviews: 234,
      category: "Media",
    },
    {
      id: 17,
      name: "Graphic Design Suite",
      price: "$89.99",
      originalPrice: "$149.99",
      image: "/graphic-design.jpg",
      rating: 4.6,
      reviews: 198,
      category: "Design",
    },
    {
      id: 18,
      name: "Web Development Kit",
      price: "$129.99",
      originalPrice: "$219.99",
      image: "/web-dev-kit.jpg",
      rating: 4.8,
      reviews: 289,
      category: "Development",
    },
    {
      id: 19,
      name: "Mobile App Framework",
      price: "$139.99",
      originalPrice: "$229.99",
      image: "/mobile-framework.jpg",
      rating: 4.7,
      reviews: 267,
      category: "Development",
    },
    {
      id: 20,
      name: "API Integration Hub",
      price: "$79.99",
      originalPrice: "$129.99",
      image: "/api-hub.jpg",
      rating: 4.8,
      reviews: 145,
      category: "Integration",
    },
    {
      id: 21,
      name: "Security Suite Pro",
      price: "$159.99",
      originalPrice: "$249.99",
      image: "/security-suite.jpg",
      rating: 4.9,
      reviews: 312,
      category: "Security",
    },
    {
      id: 22,
      name: "Backup Solutions",
      price: "$49.99",
      originalPrice: "$89.99",
      image: "/backup-solutions.jpg",
      rating: 4.7,
      reviews: 156,
      category: "Backup",
    },
    {
      id: 23,
      name: "Database Manager",
      price: "$109.99",
      originalPrice: "$179.99",
      image: "/database-manager.jpg",
      rating: 4.8,
      reviews: 223,
      category: "Database",
    },
    {
      id: 24,
      name: "Network Monitoring",
      price: "$89.99",
      originalPrice: "$149.99",
      image: "/network-monitor.jpg",
      rating: 4.6,
      reviews: 134,
      category: "Network",
    },
    {
      id: 25,
      name: "IT Service Management",
      price: "$199.99",
      originalPrice: "$299.99",
      image: "/it-service.jpg",
      rating: 4.9,
      reviews: 298,
      category: "IT",
    },
    {
      id: 26,
      name: "HR Management System",
      price: "$169.99",
      originalPrice: "$269.99",
      image: "/hr-system.jpg",
      rating: 4.8,
      reviews: 267,
      category: "HR",
    },
    {
      id: 27,
      name: "Payroll Software",
      price: "$99.99",
      originalPrice: "$169.99",
      image: "/payroll-software.jpg",
      rating: 4.7,
      reviews: 189,
      category: "HR",
    },
    {
      id: 28,
      name: "Inventory Tracker",
      price: "$79.99",
      originalPrice: "$139.99",
      image: "/inventory-tracker.jpg",
      rating: 4.6,
      reviews: 167,
      category: "Inventory",
    },
    {
      id: 29,
      name: "E-Commerce Platform",
      price: "$249.99",
      originalPrice: "$399.99",
      image: "/ecommerce-platform.jpg",
      rating: 4.9,
      reviews: 345,
      category: "E-Commerce",
    },
    {
      id: 30,
      name: "Customer Portal",
      price: "$119.99",
      originalPrice: "$199.99",
      image: "/customer-portal.jpg",
      rating: 4.8,
      reviews: 212,
      category: "Customer",
    },
    {
      id: 31,
      name: "Support Ticketing System",
      price: "$69.99",
      originalPrice: "$119.99",
      image: "/support-ticket.jpg",
      rating: 4.7,
      reviews: 176,
      category: "Support",
    },
    {
      id: 32,
      name: "Knowledge Base Builder",
      price: "$59.99",
      originalPrice: "$99.99",
      image: "/knowledge-base.jpg",
      rating: 4.6,
      reviews: 143,
      category: "Knowledge",
    },
    {
      id: 33,
      name: "Training Platform",
      price: "$129.99",
      originalPrice: "$219.99",
      image: "/training-platform.jpg",
      rating: 4.8,
      reviews: 234,
      category: "Training",
    },
    {
      id: 34,
      name: "Compliance Manager",
      price: "$189.99",
      originalPrice: "$299.99",
      image: "/compliance-manager.jpg",
      rating: 4.9,
      reviews: 267,
      category: "Compliance",
    },
    {
      id: 35,
      name: "Performance Optimizer",
      price: "$74.99",
      originalPrice: "$129.99",
      image: "/performance-optimizer.jpg",
      rating: 4.7,
      reviews: 198,
      category: "Optimization",
    },
  ]

  return (
    <main className="bg-background">

      {/* header up section */}
      <div className="w-full border-b border-blue-800">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="py-3 text-center text-3xl md:text-4xl font-bold text-foreground">Welcome to our store</h1>
        </div>
      </div>

      <Header />

      {/* product hero banner */}
      {/* <Hero /> */}

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative min-h-[400px] md:min-h-[770px] overflow-hidden ">

          {/* Banner Image */}
          <img
            src="/41686.webp"
            alt="Hero Banner"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay (same as before) */}
          <div className="" />

        </div>
      </div>
      {/* banner */}

      {/* banner are nica product button item  */}

    <div className="px-10 py-16 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-6">
      {products.map((product) => (
        <div key={product.id} className="flex flex-col items-center space-y-2">
          <Image
            src={product.img}
            alt={product.title}
            width={70}
            height={70}
            className="rounded-md shadow"
          />
          <h1 className="text-2xl py-5 font-bold text-indigo-600 text-center">{product.title}</h1>
        </div>
      ))}
    </div>




      {/* all product are kag  */}
      <section className="py-16 md:py-13">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">All Products</h1>
            {/* <p className="text-lg text-muted-foreground">
              Explore our complete collection of {allProducts.length} digital solutions
            </p> */}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-6">
            {allProducts.map((product) => (
              <div
                key={product.id}
                className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow group"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden bg-muted aspect-square">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-primary/90 text-primary-foreground px-3 py-1 rounded text-xs font-semibold">
                    Save
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-foreground mb-2 line-clamp-2 h-10">{product.name}</h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-xs">
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-lg font-bold text-foreground">{product.price}</span>
                    <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                  </div>

                  {/* Add to Cart Button */}
                  <button className="w-full flex items-center justify-center gap-2 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity text-sm">
                    <ShoppingCart size={16} />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
