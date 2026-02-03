export default function CTA() {
  return (
    <section className="py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">Ready to Transform Your Research?</h2>
        <p className="text-lg opacity-90 mb-8 text-balance">
          Join leading biotech organizations using our platform to accelerate discovery and innovation
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-primary-foreground text-primary rounded-lg font-medium hover:opacity-90 transition-opacity">
            Start Free Trial
          </button>
          <button className="px-8 py-3 border border-primary-foreground text-primary-foreground rounded-lg font-medium hover:bg-primary-foreground/10 transition-colors">
            Schedule Demo
          </button>
        </div>
      </div>
    </section>
  )
}
