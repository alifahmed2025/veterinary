export default function Innovation() {
  const innovations = [
    {
      image: "/ai-machine-learning-technology.jpg",
      title: "Smart Integration",
      description: "Seamless connectivity with existing research infrastructure",
    },
    {
      image: "/data-analysis-visualization.png",
      title: "Data Intelligence",
      description: "Transform raw data into actionable insights with AI",
    },
    {
      image: "/collaborative-research-network.jpg",
      title: "Global Network",
      description: "Connect with researchers worldwide through our platform",
    },
  ]

  return (
    <section id="innovation" className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Innovation in Action</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore how our technology transforms biotech research
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {innovations.map((item, idx) => (
            <div key={idx} className="group">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden mb-4 relative">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
            Explore All Solutions
          </button>
        </div>
      </div>
    </section>
  )
}
