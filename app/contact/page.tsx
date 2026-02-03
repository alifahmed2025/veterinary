"use client"

import type React from "react"
import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    comment: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Submitted:", formData)
    alert("Message sent successfully!")
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Top Welcome Message */}
      <div className="w-full border-b border-blue-800">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="py-3 text-center text-3xl md:text-4xl font-bold text-foreground">Welcome to our store</h1>
        </div>
      </div>

      <Header />

      {/* --- YELLOW SECTION: CONTACT INFO --- */}
      <section className="bg-[#F2C94C] py-20 flex flex-col items-center justify-center text-center px-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 text-gray-800">CONTACT US</p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">We are here for you!</h1>

        <div className="space-y-3 text-sm md:text-base font-medium text-gray-800">
          <p className="flex items-center justify-center gap-2">
            <span className="font-bold">• Tel:</span> +86 19838096111
          </p>
          <p className="flex items-center justify-center gap-2">
            <span className="font-bold">• WhatsApp:</span> +86 19838096111
          </p>
          <p className="flex items-center justify-center gap-2">
            <span className="font-bold">• Email:</span> info@chenyuanbiotech.com
          </p>
        </div>

        <div className="mt-16 flex items-start justify-center gap-2 text-[11px] md:text-xs text-gray-700 max-w-lg">
          <MapPin size={14} className="mt-0.5 flex-shrink-0" />
          <p><strong>Address:</strong> No. 80 Zhujiang Avenue, Xiguo Town, Mengzhou, Jiaozuo, Henan</p>
        </div>
      </section>

      {/* --- GREEN SECTION: CONTACT FORM --- */}
      <section className="bg-[#27AE60] py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-center text-2xl md:text-3xl font-bold text-gray-900 mb-10 italic">Get in Touch with Us</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 bg-[#D5F1E1] border-none rounded-sm placeholder:text-gray-500 focus:ring-1 focus:ring-white outline-none"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 bg-[#D5F1E1] border-none rounded-sm placeholder:text-gray-500 focus:ring-1 focus:ring-white outline-none"
              />
            </div>
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 bg-[#D5F1E1] border-none rounded-sm placeholder:text-gray-500 focus:ring-1 focus:ring-white outline-none"
            />
            <textarea
              name="comment"
              placeholder="Comment"
              rows={6}
              value={formData.comment}
              onChange={handleChange}
              className="w-full p-3 bg-[#D5F1E1] border-none rounded-sm placeholder:text-gray-500 focus:ring-1 focus:ring-white outline-none resize-none"
            ></textarea>

            <button
              type="submit"
              className="bg-black text-white px-8 py-2 text-sm font-bold rounded-sm hover:bg-gray-800 transition-colors uppercase tracking-widest"
            >
              Submit
            </button>
          </form>
        </div>
      </section>

      {/* --- BLACK FOOTER SECTION: AS PER IMAGE --- */}
      <Footer />
    </main>
  )
}





//<footer className="bg-black text-white py-16 px-4">
// <div className="max-w-7xl mx-auto flex flex-col items-center">

{/* Top Row: Contact | Logo | Social */ }
// <div className="w-full grid grid-cols-1 md:grid-cols-3 items-center gap-10 mb-20 text-center md:text-left">
// <div className="space-y-1">
//   <p className="text-[#D4A373] border-b border-[#D4A373] inline-block pb-0.5 text-sm uppercase">hello@devonstank.com</p>
//   <br />
//   <p className="text-[#D4A373] border-b border-[#D4A373] inline-block pb-0.5 text-sm">(717) 525-1031</p>
// </div>

// <div className="text-center">
//   <span className="text-4xl font-serif tracking-tighter">DS</span>
// </div>

// <div className="flex justify-center md:justify-end gap-6 text-[#D4A373]">
//   <Instagram size={20} className="cursor-pointer hover:text-white transition-colors" />
//   <Facebook size={20} className="cursor-pointer hover:text-white transition-colors" />
//   <Twitter size={20} className="cursor-pointer hover:text-white transition-colors" />
//   <Linkedin size={20} className="cursor-pointer hover:text-white transition-colors" />
// </div>
//     </div>

//     {/* Bottom Row: Copyright & Links */}
//     <div className="text-center space-y-4">
//       <p className="text-[10px] text-gray-500 uppercase tracking-widest">
//         © 2024 Devon Stank. All rights reserved. Squarespace Developer & Founder of <span className="text-[#D4A373] border-b border-[#D4A373] cursor-pointer">SQUAR</span>
//       </p>
//       <div className="flex justify-center gap-4 text-[10px] text-[#D4A373] uppercase tracking-widest font-bold">
//         <span className="border-b border-[#D4A373] cursor-pointer pb-0.5">Terms of Service</span>
//         <span className="border-b border-[#D4A373] cursor-pointer pb-0.5">Return Policy</span>
//         <span className="border-b border-[#D4A373] cursor-pointer pb-0.5">Privacy Policy</span>
//       </div>
//     </div>
//   </div>
// </footer>