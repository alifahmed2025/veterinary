export default function Features() {
  const features = [
    {
      number: "01",
      title: "AI-Powered Analysis",
      description: "Advanced machine learning algorithms accelerate data processing and pattern recognition",
    },
    {
      number: "02",
      title: "Precision Results",
      description: "Achieve unprecedented accuracy in biotech research with our proprietary technology",
    },
    {
      number: "03",
      title: "Global Integration",
      description: "Seamlessly integrate with worldwide research networks and collaboration platforms",
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Core Capabilities</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our platform combines cutting-edge technology with proven research methodologies
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature) => (
            <div key={feature.number} className="text-center">
              <div className="text-5xl font-bold text-primary/30 mb-4">{feature.number}</div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
