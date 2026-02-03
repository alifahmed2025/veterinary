"use client"

import React from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
// Ekhane CheckCircle2 add kora hoyeche jate error na ase
import { Play, Users, CheckCircle2 } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen ">
      {/* Top Banner */}
      <div className="w-full border-b border-blue-800">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="py-3 text-center text-3xl md:text-4xl font-bold text-foreground">Welcome to our store</h1>
        </div>
      </div>
      <Header />

      {/* --- HERO SECTION: OUR STORY --- */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-4xl font-black italic uppercase tracking-tighter text-gray-900 mb-12">
            Our <span className="">Story</span>
          </h1>
          
          {/* Video Container */}
          <div className="relative w-full max-w-5xl mx-auto aspect-video rounded-[10px] overflow-hidden shadow-2xl group">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/veterinary-story.mp4" type="video/mp4" />
            </video>
            {/* Play Overlay */}
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/40 transition-all">
              <div className="w-20 h-20 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 cursor-pointer hover:scale-110 transition-transform">
                <Play className="text-white fill-current ml-1" size={32} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* our profile * */}
      {/* --- COMPANY PROFILE SECTION --- */}
<section className="py-16 md:py-24 ">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      
      {/* Left: Image with Creative Frame (As per your image) */}
      <div className="relative group">
        {/* Decorative background shape */}
        <div className="absolute -inset-4 bg-yellow-400/20 rounded-[40px] transform rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
        
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
          <img
            src="/company-office-building.jpg" // আপনার ইমেজের পাথ
            alt="SoftDeal Office"
            className="w-full h-[350px] md:h-[450px] object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
            <p className="text-white font-bold text-xl uppercase tracking-wider">SoftDeal HQ</p>
            <p className="text-white/80 text-sm">Modern Veterinary Solutions</p>
          </div>
        </div>
      </div>

      {/* Right: Content Side */}
      <div className="space-y-6">
        <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold uppercase tracking-widest">
          Who We Are
        </div>
        <h2 className="text-4xl md:text-2xl font-black text-gray-900 leading-tight">
          Company <span className="">Profile</span>
        </h2>
        
        <div className="space-y-4">
          <p className="text-lg text-gray-700 leading-relaxed font-medium">
            SoftDeal is a leading digital products marketplace with over 10 years of experience. We've helped thousands of businesses and individuals find the perfect digital solutions.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to provide premium quality digital products with exceptional customer service, ensuring every client gets the best value for their investment.
          </p>
        </div>

        {/* Feature List */}
        <ul className="grid grid-cols-1 gap-4 pt-4">
          <li className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-gray-100 transition-hover hover:shadow-md">
            <div className="bg-green-100 p-2 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
            </div>
            <span className="font-bold text-gray-800">10+ Years Industry Experience</span>
          </li>
          <li className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-gray-100 transition-hover hover:shadow-md">
            <div className="bg-blue-100 p-2 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-blue-600" />
            </div>
            <span className="font-bold text-gray-800">50,000+ Satisfied Customers</span>
          </li>
          <li className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm border border-gray-100 transition-hover hover:shadow-md">
            <div className="bg-yellow-100 p-2 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-yellow-600" />
            </div>
            <span className="font-bold text-gray-800">24/7 Expert Customer Support</span>
          </li>
        </ul>
      </div>

    </div>
  </div>
</section>

      {/* our tem  */}
      <div className="mb-20 pt-16 max-w-7xl mx-auto px-4">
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

      <Footer />
    </main>
  )
}

      {/* --- COMPANY PROFILE SECTION --- */}
      {/* <section className="py-20 bg-[#F2C94C] px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-800">Who We Are</p>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 italic uppercase tracking-tighter leading-none">
              Company <br /> Profile
            </h2>
            <p className="text-lg text-gray-900 font-medium leading-relaxed">
              সফটডিল গত ১০ বছর ধরে বাংলাদেশের প্রাণিসম্পদ খাতে নির্ভরযোগ্যতার সাথে সেবা দিয়ে আসছে। আমাদের মিশন হলো উন্নত মেডিসিন ও পুষ্টির মাধ্যমে খামারিদের জীবনমান উন্নত করা।
            </p>
            <div className="flex gap-10 pt-4">
               <div>
                  <h4 className="text-3xl font-black italic">10+</h4>
                  <p className="text-[10px] uppercase font-bold text-gray-700">Years Exp</p>
               </div>
               <div>
                  <h4 className="text-3xl font-black italic">50K+</h4>
                  <p className="text-[10px] uppercase font-bold text-gray-700">Farmers</p>
               </div>
            </div>
          </div>
          <div className="relative">
             <div className="absolute -inset-4 bg-white/20 rounded-[40px] transform -rotate-3"></div>
             <img 
               src="/company-img.jpg" 
               alt="SoftDeal" 
               className="relative rounded-[32px] w-full h-80 object-cover shadow-xl"
             />
          </div>
        </div>
      </section> */}

      {/* --- OUR TEAM SECTION --- */}
      {/* <section className="py-24 bg-[#27AE60] px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 text-white text-left">
            <div>
               <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none">
                 Our <br /> Team
               </h2>
               <p className="mt-4 text-white/80 font-medium max-w-sm">
                 আমাদের অভিজ্ঞ ভেটেরিনারি বিশেষজ্ঞ এবং কর্মকর্তাদের তালিকা।
               </p>
            </div>
            <Users size={60} className="text-white/20 hidden md:block" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white/10 mb-4 shadow-lg border border-white/10">
                  <img
                    src={`/team-${i}.jpg`}
                    alt="Team Member"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                  />
                </div>
                <h4 className="text-white font-bold text-lg">Member Name {i}</h4>
                <p className="text-white/50 text-[10px] uppercase font-bold tracking-widest">Specialist</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}



















// "use client"

// import Header from "@/components/header"
// import Footer from "@/components/footer"
// import { CheckCircle2, Heart, Award, ChevronDown } from "lucide-react"
// import { useState } from "react"

// export default function About() {
//   const [openFAQ, setOpenFAQ] = useState<number | null>(0)

//   const marqueeItems = [
//     { label: "Serve with Heart", icon: Heart },
//     { label: "Good Price", icon: Award },
//     { label: "Good Quality", icon: CheckCircle2 },
//   ]

//   const faqs = [
//     {
//       question: "How do I purchase products from SoftDeal?",
//       answer:
//         "Simply browse our products catalog, select the items you want, add them to your cart, and proceed to checkout. We accept all major payment methods for your convenience.",
//     },
//     {
//       question: "What is your refund policy?",
//       answer:
//         "We offer a 30-day money-back guarantee on all digital products. If you're not satisfied, contact our support team and we'll process your refund immediately.",
//     },
//     {
//       question: "Do you offer customer support after purchase?",
//       answer:
//         "Yes, we provide 24/7 customer support via email, chat, and phone. Our expert team is always ready to help you with any questions or issues.",
//     },
//     {
//       question: "Are your products compatible with my system?",
//       answer:
//         "All our products are cross-platform compatible and work with Windows, Mac, and Linux. Specific compatibility details are available on each product page.",
//     },
//     {
//       question: "How often do you update your products?",
//       answer:
//         "We release regular updates and new features monthly. All customers receive free updates automatically, ensuring you always have the latest version.",
//     },
//   ]

//   return (
//     <main className="bg-background">

//       {/* header up section */}
//       <div className="w-full border-b border-blue-800">
//         <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h1 className="py-3 text-center text-3xl md:text-4xl font-bold text-foreground">Welcome to our store</h1>
//         </div>
//       </div>


//       <Header />
       
//       {/* Hero Section */}
//       <section className="py-12 md:py-20 border-b border-border">
//         <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-8">
//             <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">About SoftDeal</h1>
//             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//               Your trusted partner in digital products and innovative solutions
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Company Profile Section */}
//       <section className="py-16 md:py-24">
//         <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid md:grid-cols-2 gap-8 items-center">
//             <div className="rounded-lg overflow-hidden shadow-lg">
//               <img
//                 src="/company-office-building.jpg"
//                 alt="SoftDeal Company Office"
//                 className="w-full h-80 object-cover"
//               />
//             </div>
//             <div>
//               <h2 className="text-3xl font-bold text-foreground mb-6">Company Profile</h2>
//               <p className="text-muted-foreground mb-4 leading-relaxed text-base">
//                 SoftDeal is a leading digital products marketplace with over 10 years of experience. We've helped
//                 thousands of businesses and individuals find the perfect digital solutions to enhance their productivity
//                 and growth.
//               </p>
//               <p className="text-muted-foreground mb-6 leading-relaxed text-base">
//                 Our mission is to provide premium quality digital products with exceptional customer service, ensuring
//                 every client gets the best value for their investment.
//               </p>
//               <ul className="space-y-3">
//                 <li className="flex items-center gap-2 text-muted-foreground">
//                   <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
//                   <span>10+ Years Industry Experience</span>
//                 </li>
//                 <li className="flex items-center gap-2 text-muted-foreground">
//                   <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
//                   <span>50,000+ Satisfied Customers</span>
//                 </li>
//                 <li className="flex items-center gap-2 text-muted-foreground">
//                   <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
//                   <span>24/7 Customer Support</span>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Certifications & Awards Section */}
//       <section className="py-16 md:py-24 bg-secondary/30">
//         <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Certifications & Awards</h2>
//             <p className="text-muted-foreground">We obtained FDA certification in June 2025</p>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
//             {[1, 2, 3, 4, 5].map((item) => (
//               <div
//                 key={item}
//                 className="flex items-center justify-center p-6 bg-card rounded-lg border border-border hover:shadow-lg transition-shadow"
//               >
//                 <img
//                   src={`/certificate-award-.jpg?height=80&width=80&query=certificate-award-${item}`}
//                   alt={`Certification ${item}`}
//                   className="h-16 w-16 object-contain"
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Our Partners Section */}
//       <section className="py-16 md:py-24">
//         <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Our Partners</h2>
//             <p className="text-muted-foreground max-w-2xl mx-auto">
//               We collaborate with industry leaders and trusted partners to deliver the best digital products and
//               services.
//             </p>
//           </div>
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {[1, 2, 3, 4].map((item) => (
//               <div
//                 key={item}
//                 className="flex items-center justify-center p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors"
//               >
//                 <img
//                   src={`/partner-logo-.jpg?height=60&width=150&query=partner-logo-${item}`}
//                   alt={`Partner ${item}`}
//                   className="h-12 object-contain"
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Our Team Section */}
//       <section className="py-16 md:py-24 bg-secondary/30">
//         <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Our Team</h2>
//           </div>
//           <div className="grid md:grid-cols-2 gap-8 items-center">
//             <div className="rounded-lg overflow-hidden shadow-lg">
//               <img src="/team-meeting-professionals.jpg" alt="SoftDeal Team" className="w-full h-80 object-cover" />
//             </div>
//             <div>
//               <h3 className="text-2xl font-bold text-foreground mb-4">Expert Professionals</h3>
//               <p className="text-muted-foreground mb-4 leading-relaxed text-base">
//                 Our dedicated team consists of passionate professionals with diverse expertise in software development,
//                 customer service, and digital product management. We're committed to excellence in everything we do.
//               </p>
//               <p className="text-muted-foreground mb-6 leading-relaxed text-base">
//                 Every team member shares our core values of integrity, innovation, and customer-centricity, ensuring you
//                 receive the best support and solutions.
//               </p>
//               <div className="grid grid-cols-3 gap-4">
//                 <div className="bg-background p-4 rounded-lg border border-border text-center">
//                   <p className="text-2xl font-bold text-primary">150+</p>
//                   <p className="text-sm text-muted-foreground">Team Members</p>
//                 </div>
//                 <div className="bg-background p-4 rounded-lg border border-border text-center">
//                   <p className="text-2xl font-bold text-primary">50+</p>
//                   <p className="text-sm text-muted-foreground">Countries</p>
//                 </div>
//                 <div className="bg-background p-4 rounded-lg border border-border text-center">
//                   <p className="text-2xl font-bold text-primary">10+</p>
//                   <p className="text-sm text-muted-foreground">Years</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Animated Marquee Section */}
//       <section className="py-16 md:py-24">
//         <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Our Commitment to You</h2>
//           </div>
//           <div className="relative overflow-hidden bg-secondary/30 rounded-lg py-8 group">
//             <div className="flex items-center gap-8 animate-marquee group-hover:pause-animation">
//               {marqueeItems.concat(marqueeItems, marqueeItems).map((item, index) => {
//                 const IconComponent = item.icon
//                 return (
//                   <div key={index} className="flex items-center gap-3 whitespace-nowrap flex-shrink-0">
//                     <IconComponent className="h-6 w-6 text-primary" />
//                     <span className="font-semibold text-foreground text-sm md:text-base">{item.label}</span>
//                   </div>
//                 )
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* FAQ Section */}
//       <section className="py-16 md:py-24 bg-secondary/30">
//         <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Frequently Asked Questions</h2>
//           </div>
//           <div className="max-w-3xl mx-auto space-y-4">
//             {faqs.map((faq, index) => (
//               <div key={index} className="border border-border rounded-lg overflow-hidden bg-background">
//                 <button
//                   onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
//                   className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors text-left"
//                 >
//                   <span className="font-semibold text-foreground">{faq.question}</span>
//                   <ChevronDown
//                     className={`h-5 w-5 text-primary transition-transform duration-300 ${openFAQ === index ? "rotate-180" : ""}`}
//                   />
//                 </button>
//                 {openFAQ === index && (
//                   <div className="px-4 py-4 bg-secondary/20 border-t border-border">
//                     <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </main>
//   )
// }
