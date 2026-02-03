"use client"

export default function Products() {
  const products = [
    {
      id: 1,
      name: "BioAnalyzer Pro",
      price: "$299",
      period: "/month",
      image: "/laboratory-analysis-instrument.jpg",
      description: "Professional-grade analysis tool for biotech research",
      features: ["Real-time data processing", "AI-powered insights", "Advanced reporting"],
    },
    {
      id: 2,
      name: "ResearchHub Elite",
      price: "$599",
      period: "/month",
      image: "/research-collaboration-platform.png",
      description: "Complete research management ecosystem",
      features: ["Team collaboration", "Project management", "Secure data storage"],
    },
    {
      id: 3,
      name: "InnovateLab Suite",
      price: "$999",
      period: "/month",
      image: "/integrated-laboratory-system.jpg",
      description: "Enterprise-grade solution for large organizations",
      features: ["Custom integrations", "Dedicated support", "Advanced analytics"],
    },
  ]

  return (
    <section id="products" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Products</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive biotech solutions designed for every stage of your research journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-square bg-muted overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{product.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{product.description}</p>

                <div className="mb-6">
                  <span className="text-3xl font-bold text-foreground">{product.price}</span>
                  <span className="text-muted-foreground text-sm">{product.period}</span>
                </div>

                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <span className="w-1 h-1 bg-primary rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity">
                  Choose Plan
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
