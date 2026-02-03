"use client"

import { CheckCircle2, Zap, Shield, Users, Headphones, TrendingUp, ChevronDown, Heart, Award } from "lucide-react"
import { useState } from "react"

export default function WhyChooseUs() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0)

  const reasons = [
    {
      icon: CheckCircle2,
      title: "Veterinary Verified",
      description: "All products are certified by veterinary professionals and tested for animal safety",
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Quick shipping with temperature-controlled packaging for sensitive products",
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "Premium-grade products meeting international veterinary and farming standards",
    },
    {
      icon: Users,
      title: "Expert Guidance",
      description: "Access to veterinary experts and farming specialists for product consultation",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock support for all your animal care and farming questions",
    },
    {
      icon: TrendingUp,
      title: "Best Prices",
      description: "Competitive pricing with bulk discounts for farms and livestock operations",
    },
  ]

  const marqueeItems = [
    { label: "Animal Welfare First", icon: Heart },
    { label: "Premium Quality", icon: Award },
    { label: "Trusted by Farmers", icon: CheckCircle2 },
  ]

  const faqs = [
    {
      question: "What types of animals do your products support?",
      answer:
        "We provide products for fish, cattle, poultry, goats, sheep, and other livestock. Each product is categorized by animal type for easy selection.",
    },
    {
      question: "Are your products certified and safe?",
      answer:
        "Yes, all our veterinary products are certified by international standards and approved by veterinary authorities. Safety is our top priority.",
    },
    {
      question: "Do you offer wholesale or bulk discounts?",
      answer:
        "We offer special pricing for bulk orders and farms. Contact our sales team for customized bulk packages and competitive rates.",
    },
    {
      question: "How are products shipped and stored?",
      answer:
        "We use temperature-controlled packaging and express shipping to ensure products arrive fresh and safe. Products are stored in optimal conditions.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer a 14-day return policy for unopened products. If you're unsatisfied with any purchase, our team will process returns quickly.",
    },
  ]

  return (
    <section className="mt-10  bg-background">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">Why Choose Our Farm & Vet Store</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Trusted by farmers and veterinarians for quality products and exceptional service
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon
            return (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{reason.title}</h3>
                  <p className="text-muted-foreground text-sm">{reason.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Company Profile Section */}
        <div className="mb-20 pt-16">
          <h3 className="text-2xl md:text-5xl font-bold text-blue-900 mb-16 text-center ">About Us</h3>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img
                src="/company-office-building.jpg"
                alt="SoftDeal Company Office"
                className="w-full h-96 object-cover"
              />
            </div>
            <div>
              <h4 className="text-xl text-center font-semibold text-foreground mb-4">Company Profile</h4>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                SoftDeal is a leading digital products marketplace with over 10 years of experience. We've helped
                thousands of businesses and individuals find the perfect digital solutions to enhance their productivity
                and growth.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our mission is to provide premium quality digital products with exceptional customer service, ensuring
                every client gets the best value for their investment.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>10+ Years Industry Experience</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>50,000+ Satisfied Customers</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>24/7 Customer Support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Certifications & Awards Section */}
        <div className="mb-20  pt-16">
          <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-8 text-center">Certifications & Awards</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="flex items-center justify-center p-4 bg-card rounded-lg border border-border hover:shadow-lg transition-shadow"
              >
                <img
                  src={`/certificate-award-.jpg?key=dh6vm&height=80&width=80&query=certificate-award-${item}`}
                  alt={`Certification ${item}`}
                  className="h-16 w-16 object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Our Partners Section */}
        <div className="mb-20  pt-16">
          <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-8 text-center">Our Partners</h3>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8 leading-relaxed">
            We collaborate with industry leaders and trusted partners to deliver the best digital products and services.
            Our partnerships ensure quality, reliability, and innovation in everything we offer.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="flex items-center justify-center p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors"
              >
                <img
                  src={`/partner-logo-.jpg?key=6obui&height=60&width=150&query=partner-logo-${item}`}
                  alt={`Partner ${item}`}
                  className="h-12 object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Our Team Section */}
        <div className="mb-20  pt-16">
          <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-8 text-center">Our Team</h3>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img src="/team-meeting-professionals.jpg" alt="SoftDeal Team" className="w-full h-64 object-cover" />
            </div>
            <div>
              <h4 className="text-xl font-semibold text-foreground mb-4">Expert Professionals</h4>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our dedicated team consists of passionate professionals with diverse expertise in software development,
                customer service, and digital product management. We're committed to excellence in everything we do.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Every team member shares our core values of integrity, innovation, and customer-centricity, ensuring you
                receive the best support and solutions.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-primary">150+</p>
                  <p className="text-sm text-muted-foreground">Team Members</p>
                </div>
                <div className="p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-primary">50+</p>
                  <p className="text-sm text-muted-foreground">Countries</p>
                </div>
                <div className="p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-primary">10+</p>
                  <p className="text-sm text-muted-foreground">Years</p>
                </div>
              </div>
            </div>
          </div>
        </div>



        {/* FAQ Section */}
        <div className="pt-10 mb-10">
  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-left">
    Frequently Asked Questions
  </h3>

  {/* FULL WIDTH */}
  <div className="space-y-2">
    {faqs.map((faq, index) => (
      <div key={index} className="w-full border-b border-blue-800">

        <button
          onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
          className="w-full flex items-start justify-between py-4 text-left hover:bg-secondary/50 transition-colors"
        >
          <span className="font-semibold text-foreground text-sm md:text-base pr-4">
            {faq.question}
          </span>

          <ChevronDown
            className={`h-5 w-5 text-primary flex-shrink-0 transition-transform ${
              openFAQ === index ? "rotate-180" : ""
            }`}
          />
        </button>

        {openFAQ === index && (
          <div className="pb-4">
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              {faq.answer}
            </p>
          </div>
        )}

      </div>
    ))}
  </div>
</div>



        {/* CTA */}
        {/* <div className="mt-16 text-center ">
          <p className="text-muted-foreground mb-6">Ready to find the right products for your animals?</p>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Explore Products Now
          </button>
        </div> */}
      </div>

      {/* Animated Marquee Section */}
      <div className="mb-10">
        {/* <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">Our Commitment to You</h3> */}



        {/* Animated Marquee Container */}
        <div className="relative overflow-hidden from-primary/10 via-primary/5 to-primary/10 rounded-lg py-8 group">
          <div className="flex items-center gap-8 animate-marquee group-hover:[animation-play-state:paused]">
            {/* First set of items */}
            {marqueeItems.map((item, index) => {
              const IconComponent = item.icon
              return (
                <div key={index} className="flex items-center gap-3 whitespace-nowrap flex-shrink-0">
                  <IconComponent className="h-6 w-6 text-primary" />
                  <span className="font-semibold text-foreground text-sm md:text-base">{item.label}</span>
                </div>
              )
            })}

            {/* Duplicate items for seamless loop */}
            {marqueeItems.map((item, index) => {
              const IconComponent = item.icon
              return (
                <div key={`duplicate-${index}`} className="flex items-center gap-3 whitespace-nowrap flex-shrink-0">
                  <IconComponent className="h-6 w-6 text-primary" />
                  <span className="font-semibold text-foreground text-sm md:text-base">{item.label}</span>
                </div>
              )
            })}

            {/* Third set for continuous loop */}
            {marqueeItems.map((item, index) => {
              const IconComponent = item.icon
              return (
                <div key={`triple-${index}`} className="flex items-center gap-3 whitespace-nowrap flex-shrink-0">
                  <IconComponent className="h-6 w-6 text-primary" />
                  <span className="font-semibold text-foreground text-sm md:text-base">{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
