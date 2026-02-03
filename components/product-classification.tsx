export default function ProductClassification() {
  const categories = [
    {
      id: 1,
      name: "Fish & Aquatic",
      image: "/fish-aquatic-products.jpg",
      productCount: 156,
    },
    {
      id: 2,
      name: "Cattle & Dairy",
      image: "/cattle-dairy-products.jpg",
      productCount: 203,
    },
    {
      id: 3,
      name: "Poultry & Birds",
      image: "/poultry-birds-products.jpg",
      productCount: 187,
    },
    {
      id: 4,
      name: "Animal Feed",
      image: "/animal-feed-nutrition.jpg",
      productCount: 245,
    },
    {
      id: 5,
      name: "Veterinary Medicine",
      image: "/veterinary-medicine.jpg",
      productCount: 198,
    },
    {
      id: 6,
      name: "Farm Equipment",
      image: "/farm-equipment-tools.jpg",
      productCount: 167,
    },
  ]

  return (
    <section className="py-16 md:py-24 ">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">Product Classification</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our complete range of veterinary and animal care products
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => (
            <div key={category.id} className="relative overflow-hidden rounded-lg group cursor-pointer h-48 sm:h-56">
              {/* Background Image */}
              <img
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-white/80 text-sm mb-4">{category.productCount} products</p>
                <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity text-sm opacity-0 group-hover:opacity-100">
                  Browse
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
