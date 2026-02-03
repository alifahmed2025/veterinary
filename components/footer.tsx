'use client'

import Link from "next/link"
import { Mail, Facebook, Twitter, Instagram, ArrowUp } from "lucide-react"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className=" pt-20 pb-12  ">
      <div className="max-w-8xl mx-auto px-4 md:px-12">
        
        {/* --- TOP SECTION: CENTERED LOGO & NAVIGATION --- */}
        <div className="flex flex-col items-center justify-center gap-8 mb-12">
          
          {/* 1. CENTER LOGO */}
          <div className="text-center">
            <Link href="/" className="text-5xl font-black tracking-tighter text-gray-900 italic hover:opacity-80 transition-opacity">
              VETER<span className="text-primary">INARY</span>
            </Link>
          </div>

          {/* 2. CENTERED NAV LINKS (Aligned with Logo) */}
          <nav className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            <Link href="/" className="text-[12px] font-bold text-gray-400 hover:text-primary transition-colors uppercase tracking-[0.2em]">Home</Link>
            <Link href="/products" className="text-[12px] font-bold text-gray-400 hover:text-primary transition-colors uppercase tracking-[0.2em]">Store</Link>
            <Link href="/about" className="text-[12px] font-bold text-gray-400 hover:text-primary transition-colors uppercase tracking-[0.2em]">About</Link>
            <Link href="/contact" className="text-[12px] font-bold text-gray-400 hover:text-primary transition-colors uppercase tracking-[0.2em]">Contact</Link>
          </nav>
        </div>

        {/* --- MIDDLE SECTION: CENTERED NEWSLETTER --- */}
        <div className="flex justify-center mb-16">
          <div className="w-full max-w-[320px] relative group">
            <input
              type="email"
              placeholder="ENTER YOUR EMAIL"
              className="w-full bg-transparent border-b-2 border-black/35 py-3 text-center focus:outline-none focus:border-primary transition-all text-gray-800  text-[10px] tracking-[0.2em] font-bold"
            />
            <button
              className="absolute right-0 top-1/2 -translate-y-1/2 p-2  group-hover:text-primary transition-colors"
              aria-label="Subscribe"
            >
              <Mail size={18} />
            </button>
          </div>
        </div>

        {/* --- BOTTOM BAR: BORDER TOP & SOCIALS --- */}
        <div className="pt-10 border-t border-black/35 flex flex-col items-center gap-8">
          
          {/* Social Icons (Colored as requested, no text) */}
          <div className="flex items-center gap-8">
            <Link href="#" className="text-[#1877F2] hover:scale-110 transition-transform duration-300">
              <Facebook size={22} fill="currentColor" />
            </Link>
            <Link href="#" className="text-[#E4405F] hover:scale-110 transition-transform duration-300">
              <Instagram size={22} />
            </Link>
            <Link href="#" className="text-[#1DA1F2] hover:scale-110 transition-transform duration-300">
              <Twitter size={22} fill="currentColor" />
            </Link>
          </div>

          {/* Copyright & Scroll Top */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-[11px] text-gray-400 font-medium tracking-widest uppercase">
              © 2026 SoftDeal — All Rights Reserved
            </p>
            
            <button
              onClick={scrollToTop}
              className="mt-2 flex flex-col items-center gap-2 text-[9px] uppercase tracking-[0.4em] text-blue-800 hover:text-primary transition-all group"
            >
              <div className="w-10 h-10 flex items-center justify-center border border-blue-800 rounded-full group-hover:border-primary transition-all">
                <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
              </div>
              Top
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}