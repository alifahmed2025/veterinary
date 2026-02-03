// 'use client'

// import { useState } from 'react'
// import Link from 'next/link'
// import { usePathname } from 'next/navigation'
// import { Menu, X, Search, User, ShoppingCart } from 'lucide-react'
// import { useCart } from '@/context/cart-context'
// import SearchModal from '@/components/search-modal'
// import CartSidebar from '@/components/cart-sidebar'
// import AccountDropdown from '@/components/account-dropdown'

// const allProducts = [
//   { id: 1, name: "Sample Product", price: "$24.99", image: "/sample.jpg", category: "General" },
// ];

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false) 
//   const [searchOpen, setSearchOpen] = useState(false)
//   const [cartOpen, setCartOpen] = useState(false)
//   const [accountOpen, setAccountOpen] = useState(false)
  
//   const pathname = usePathname()
//   const { cartCount } = useCart()

//   return (
//     <>
//       {/* 1. Header Sticky & Z-index: z-[999] jate hero section niche thake */}
//       <header className="sticky top-0 z-[999]">
//         <div className="max-w-8xl mx-auto px-4 h-16">
          
//           {/* MOBILE VIEW GRID */}
//           <div className="grid grid-cols-3 items-center h-full md:hidden">
//             {/* Left: Menu & Search */}
//             <div className="flex items-center gap-1">
//               <button onClick={() => setIsOpen(true)} className="p-2 text-gray-700">
//                 <Menu size={24} />
//               </button>
//               {/* Search Icon Click korle Top theke popup ashbe */}
//               <button onClick={() => setSearchOpen(true)} className="p-2 text-gray-700">
//                 <Search size={22} />
//               </button>
//             </div>

//             {/* Middle: Logo */}
//             <div className="flex justify-center">
//               <Link href="/" className="font-bold text-lg text-gray-900">SoftDeal</Link>
//             </div>

//             {/* Right: Account & Cart */}
//             <div className="flex items-center justify-end gap-1">
//               <button onClick={() => setAccountOpen(true)} className="p-2 text-gray-700">
//                 <User size={22} />
//               </button>
//               <button onClick={() => setCartOpen(true)} className="p-2 text-gray-700 relative">
//                 <ShoppingCart size={22} />
//                 {cartCount > 0 && (
//                   <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[10px] rounded-full flex items-center justify-center font-bold">
//                     {cartCount}
//                   </span>
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* DESKTOP VIEW */}
//           <div className="hidden md:flex justify-between items-center h-full">
//             <div className="flex items-center gap-10">
//               <Link href="/" className="font-bold text-xl">SoftDeal</Link>
//               <nav className="flex items-center space-x-8 text-sm font-medium">
//                 <Link href="/" className="hover:text-primary transition-colors">Home</Link>
//                 <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
//                 <Link href="/about" className="hover:text-primary transition-colors">About</Link>
//                 <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
//               </nav>
//             </div>

//             <div className="flex items-center space-x-4">
//               <button onClick={() => setSearchOpen(true)} className="p-2 hover:bg-gray-100 rounded-full"><Search size={20} /></button>
//               <div className="relative">
//                 <button onClick={() => setAccountOpen(!accountOpen)} className="p-2 hover:bg-gray-100 rounded-full"><User size={20} /></button>
//                 <AccountDropdown isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
//               </div>
//               <button onClick={() => setCartOpen(true)} className="p-2 relative hover:bg-gray-100 rounded-full"><ShoppingCart size={20} /></button>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* --- POPUPS SECTION: Sob gulo z-[1001] jate Header-er opore thake --- */}
      
//       {/* 1. SEARCH POPUP: Top theke ashbe */}
//       <div className={`fixed inset-0 z-[1001] transition-all duration-300 ${searchOpen ? "visible opacity-100" : "invisible opacity-0"}`}>
//         <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
//         <div className={`absolute top-0 left-0 w-full bg-white p-6 shadow-2xl transition-transform duration-300 transform ${searchOpen ? "translate-y-0" : "-translate-y-full"}`}>
//           <div className="max-w-4xl mx-auto flex items-center gap-4">
//              <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
//                 <input 
//                   type="text" 
//                   placeholder="Search products..." 
//                   className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
//                 />
//              </div>
//              <button onClick={() => setSearchOpen(false)} className="p-2 bg-gray-100 rounded-full">
//                 <X size={24} />
//              </button>
//           </div>
//         </div>
//       </div>

//       {/* 2. CART SIDEBAR: Right theke ashbe (Ensure its component has z-[1001]) */}
//       <div className="z-[1001] relative">
//          <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
//       </div>

//       {/* 3. MOBILE ACCOUNT: Bottom theke ashbe */}
//       <div className={`fixed inset-0 z-[1001] md:hidden transition-all duration-300 ${accountOpen ? "visible opacity-100" : "invisible opacity-0"}`}>
//         <div className="absolute inset-0 bg-black/50" onClick={() => setAccountOpen(false)} />
//         <div className={`absolute bottom-0 left-0 w-full bg-white rounded-t-3xl p-6 transition-transform duration-300 transform ${accountOpen ? "translate-y-0" : "translate-y-full"}`}>
//           <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6" />
//           <div className="flex justify-between items-center mb-6 font-bold text-lg">
//             <span>Account Menu</span>
//             <button onClick={() => setAccountOpen(false)}><X size={24} /></button>
//           </div>
//           <div className="space-y-4 pb-10">
//             <Link href="/profile" className="block py-3 border-b text-gray-700">My Profile</Link>
//             <Link href="/orders" className="block py-3 border-b text-gray-700">Orders</Link>
//             <button className="w-full text-left py-3 text-red-500 font-bold">Logout</button>
//           </div>
//         </div>
//       </div>

//       {/* 4. MOBILE MENU: Left side */}
//       {isOpen && (
//         <div className="fixed inset-0 z-[1001] md:hidden">
//           <div className="absolute inset-0 bg-black/40" onClick={() => setIsOpen(false)} />
//           <div className="absolute top-0 left-0 w-72 h-full bg-white p-6 animate-in slide-in-from-left duration-300">
//              <div className="flex justify-between items-center mb-8 border-b pb-4 font-bold text-xl text-primary">
//                 <span>SoftDeal</span>
//                 <button onClick={() => setIsOpen(false)}><X size={24} /></button>
//              </div>
//              <nav className="flex flex-col gap-6 font-medium">
//                 <Link href="/">Home</Link>
//                 <Link href="/products">Products</Link>
//                 <Link href="/about">About</Link>
//                 <Link href="/contact">Contact</Link>
//              </nav>
//           </div>
//         </div>
//       )}
//     </>
//   )
// }






























'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, Search, User, ShoppingCart, UserCircle, Package, LogOut, Settings } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import CartSidebar from '@/components/cart-sidebar'
import AccountDropdown from '@/components/account-dropdown'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [countryOpen, setCountryOpen] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState('Bangladesh')
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)

  const pathname = usePathname()
  const { cartCount } = useCart()
  const countries = ["Bangladesh", "India", "USA", "UK"]

  return (
    <>
      {/* 1. HEADER - Highest Z-index and Solid Background */}
      <header className="sticky top-0 z-[9999] bg-[oklch(90.925%_0.03143_225.259)]">
        <div className="max-w-8xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          
          {/* --- MOBILE VIEW GRID (Shown only on mobile) --- */}
          <div className="grid grid-cols-3 items-center w-full md:hidden">
            <div className="flex items-center gap-2">
              <button onClick={() => setIsOpen(true)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Menu size={24} className="text-gray-700" />
              </button>
              <button onClick={() => setSearchOpen(true)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Search size={22} className="text-gray-700" />
              </button>
            </div>
            <div className="flex justify-center">
              <Link href="/" className="font-extrabold text-xl text-primary tracking-tight">SoftDeal</Link>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button onClick={() => setAccountOpen(true)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <User size={22} className="text-gray-700" />
              </button>
              <button onClick={() => setCartOpen(true)} className="p-2 relative hover:bg-gray-100 rounded-full transition-colors">
                <ShoppingCart size={22} className="text-gray-700" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[10px] rounded-full flex items-center justify-center font-bold border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* --- DESKTOP VIEW (Shown only on md+) --- */}
          <div className="hidden md:flex items-center justify-between w-full">
            <div className="flex items-center gap-12">
              <Link href="/" className="font-extrabold text-2xl text-primary tracking-tight">SoftDeal</Link>
              <nav className="flex items-center space-x-8 text-[15px] font-semibold">
                <Link href="/" className={`transition-colors hover:text-primary ${pathname === '/' ? 'text-primary' : 'text-gray-600'}`}>Home</Link>
                <Link href="/products" className={`transition-colors hover:text-primary ${pathname.startsWith('/products') ? 'text-primary' : 'text-gray-600'}`}>Products</Link>
                <Link href="/about" className={`transition-colors hover:text-primary ${pathname.startsWith('/about') ? 'text-primary' : 'text-gray-600'}`}>About</Link>
                <Link href="/contact" className={`transition-colors hover:text-primary ${pathname.startsWith('/contact') ? 'text-primary' : 'text-gray-600'}`}>Contact</Link>
              </nav>
            </div>

            <div className="flex items-center space-x-5">
              <div className="relative">
                <button onClick={() => setCountryOpen(!countryOpen)} className="flex items-center gap-1.5 text-sm font-bold text-gray-700 hover:text-primary transition-colors">
                  {selectedCountry} <ChevronDown size={16} />
                </button>
                {countryOpen && (
                  <div className="absolute top-full mt-3 right-0 w-40 bg-white shadow-2xl border border-gray-100 rounded-xl py-2 z-[10000]">
                    {countries.map(c => (
                      <button key={c} className="block w-full text-left px-4 py-2.5 hover:bg-primary/5 text-sm font-medium transition-colors" 
                        onClick={() => {setSelectedCountry(c); setCountryOpen(false)}}>
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button onClick={() => setSearchOpen(true)} className="p-2.5 hover:bg-gray-100 rounded-full transition-all group">
                <Search size={20} className="group-hover:text-primary transition-colors" />
              </button>
              
              <div className="relative">
                <button onClick={() => setAccountOpen(!accountOpen)} className="p-2.5 hover:bg-gray-100 rounded-full transition-all group">
                  <User size={20} className="group-hover:text-primary transition-colors" />
                </button>
                <AccountDropdown isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
              </div>

              <button onClick={() => setCartOpen(true)} className="p-2.5 relative hover:bg-gray-100 rounded-full transition-all group">
                <ShoppingCart size={20} className="group-hover:text-primary transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-primary text-white text-[11px] rounded-full flex items-center justify-center font-bold border-1 border-green-500">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* --- MODALS & POPUPS --- */}

      {/* 1. SEARCH MODAL (Center Popup for Desktop, Top for Mobile) */}
      <div className={`fixed inset-0 z-[10000] flex items-start md:items-center justify-center transition-all duration-300 ${searchOpen ? "visible" : "invisible"}`}>
        <div className={`absolute inset-0 bg-black/60  transition-opacity duration-300 ${searchOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setSearchOpen(false)} />
        <div className={`relative w-full max-w-2xl bg-white md:rounded-2xl shadow-2xl p-6 transition-all duration-300 transform ${searchOpen ? "translate-y-0 scale-100 opacity-100" : "-translate-y-10 scale-95 opacity-0"}`}>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="What are you looking for?" 
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-lg"
                autoFocus
              />
            </div>
            <button onClick={() => setSearchOpen(false)} className="p-3 hover:bg-gray-100 rounded-xl transition-colors text-gray-500">
              <X size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* 2. MOBILE MENU (Left Slide) */}
      <div className={`fixed inset-0 z-[10000] md:hidden transition-all duration-300 ${isOpen ? "visible" : "invisible"}`}>
        <div className={`absolute inset-0 bg-black/40 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setIsOpen(false)} />
        <div className={`absolute top-0 left-0 w-[80%] max-w-sm h-full bg-white transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="p-6 border-b flex justify-between items-center">
            <span className="font-bold text-2xl text-primary">SoftDeal</span>
            <button onClick={() => setIsOpen(false)} className="p-2 bg-gray-50 rounded-full"><X size={20} /></button>
          </div>
          <nav className="p-6 space-y-6">
            <Link href="/" onClick={() => setIsOpen(false)} className="block text-lg font-semibold text-gray-800">Home</Link>
            <Link href="/products" onClick={() => setIsOpen(false)} className="block text-lg font-semibold text-gray-800">Products</Link>
            <Link href="/about" onClick={() => setIsOpen(false)} className="block text-lg font-semibold text-gray-800">About</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="block text-lg font-semibold text-gray-800">Contact</Link>
          </nav>
        </div>
      </div>

      {/* 3. MOBILE ACCOUNT MENU (Bottom Slide with Better Icons/Text) */}
      <div className={`fixed inset-0 z-[10000] md:hidden transition-all duration-300 ${accountOpen ? "visible" : "invisible"}`}>
        <div className={`absolute inset-0 bg-black/50 transition-opacity ${accountOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setAccountOpen(false)} />
        <div className={`absolute bottom-0 left-0 w-full bg-white rounded-t-[32px] transition-transform duration-300 ease-out ${accountOpen ? "translate-y-0" : "translate-y-full"}`}>
          <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto my-4" />
          <div className="px-6 py-4 flex justify-between items-center border-b border-gray-50">
            <h3 className="font-bold text-xl text-gray-900">Account</h3>
            <button onClick={() => setAccountOpen(false)} className="p-2 bg-gray-50 rounded-full"><X size={20} /></button>
          </div>
          <div className="p-6 space-y-1">
            <Link href="/profile" className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors group">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><UserCircle size={22} /></div>
              <span className="text-gray-700 font-bold">My Profile</span>
            </Link>
            <Link href="/orders" className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors group">
              <div className="p-2 bg-green-50 text-green-600 rounded-lg"><Package size={22} /></div>
              <span className="text-gray-700 font-bold">Orders & Tracking</span>
            </Link>
            <Link href="/settings" className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors group">
              <div className="p-2 bg-gray-50 text-gray-600 rounded-lg"><Settings size={22} /></div>
              <span className="text-gray-700 font-bold">Settings</span>
            </Link>
            <button className="flex items-center gap-4 w-full p-4 hover:bg-red-50 rounded-2xl transition-colors group text-red-500">
              <div className="p-2 bg-red-50 text-red-500 rounded-lg"><LogOut size={22} /></div>
              <span className="font-bold">Logout</span>
            </button>
          </div>
          <div className="h-8" /> {/* Safe area for mobile bottom notch */}
        </div>
      </div>

      {/* 4. CART SIDEBAR */}
      <div className="relative z-[10001]">
        <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </>
  )
}