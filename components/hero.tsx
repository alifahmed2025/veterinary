"use client"

import { useState, useEffect } from "react"

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "Premium Veterinary & Animal Care Products",
      description:
        "Explore our complete range of high-quality products for fish, cattle, poultry, and all your livestock needs.",
      image: "/livestock-farm-animals.jpg",
    },
    {
      title: "Trusted by Farmers & Veterinarians",
      description:
        "Professional-grade animal care solutions with expert support and reliable delivery.",
      image: "/veterinary-care-products.jpg",
    },
    {
      title: "Quality Products at Competitive Prices",
      description:
        "Wide selection of animal feed, supplements, and veterinary supplies for healthier livestock.",
      image: "/animal-feed-supplies.jpg",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section className="relative w-full  bg-background py-8 md:py-1">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative min-h-[400px] md:min-h-[800px] flex items-center overflow-hidden ">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-[1000] 
                ${index === currentSlide ? 
                  "opacity-500" : "opacity-0"
                }`}
            >

              {/* Background Image */}
              <img
                src={slide.image || "/placeholder.svg"}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />

              {/* Content */}
              <div className="relative h-full flex items-center">
                <div className="max-w-2xl px-4 sm:px-6 md:px-8">
                  <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-3 md:mb-5">
                    {slide.title}
                  </h1>

                  <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-6 md:mb-8">
                    {slide.description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <button className="px-6 sm:px-7 py-2 sm:py-3 bg-primary text-primary-foreground font-medium rounded hover:opacity-90 transition text-sm sm:text-base">
                      Shop Now
                    </button>
                    <button className="px-6 sm:px-7 py-2 sm:py-3 border border-white text-white font-medium rounded hover:bg-white/10 transition text-sm sm:text-base">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Dots Indicator */}
          <div className="absolute bottom-3 md:bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${index === currentSlide ? "bg-white w-8" : "bg-white/50"
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
