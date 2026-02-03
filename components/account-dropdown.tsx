'use client'

import { User, LogOut, Settings, Heart } from 'lucide-react'
import Link from 'next/link'

interface AccountDropdownProps {
  isOpen: boolean
  onClose: () => void
}

export default function AccountDropdown({ isOpen, onClose }: AccountDropdownProps) {
  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 z-40" onClick={onClose} />

      {/* Dropdown */}
      <div className="absolute right-0 top-full mt-2 w-64 bg-background border border-border rounded-lg shadow-xl z-50 overflow-hidden">
        {/* User Info Section */}
        <div className="bg-primary/10 p-4 border-b border-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <User size={24} className="text-primary-foreground" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Guest User</p>
              <p className="text-sm text-muted-foreground">Sign in to your account</p>
            </div>
          </div>
          <Link
            href="/login"
            className="w-full inline-block text-center bg-primary text-primary-foreground font-medium py-2 rounded-lg hover:opacity-90 transition-opacity text-sm"
            onClick={onClose}
          >
            Sign In
          </Link>
        </div>

        {/* Menu Items */}
        <div className="py-2">
          <Link
            href="/account/profile"
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors text-foreground group"
            onClick={onClose}
          >
            <User size={18} className="text-muted-foreground group-hover:text-primary" />
            <div>
              <p className="font-medium text-sm">My Profile</p>
              <p className="text-xs text-muted-foreground">View and edit profile</p>
            </div>
          </Link>

          <Link
            href="/account/wishlist"
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors text-foreground group"
            onClick={onClose}
          >
            <Heart size={18} className="text-muted-foreground group-hover:text-primary" />
            <div>
              <p className="font-medium text-sm">Wishlist</p>
              <p className="text-xs text-muted-foreground">Your saved items</p>
            </div>
          </Link>

          <Link
            href="/account/orders"
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors text-foreground group"
            onClick={onClose}
          >
            <Settings size={18} className="text-muted-foreground group-hover:text-primary" />
            <div>
              <p className="font-medium text-sm">My Orders</p>
              <p className="text-xs text-muted-foreground">Track your orders</p>
            </div>
          </Link>
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Settings and Logout */}
        <div className="py-2">
          <Link
            href="/account/settings"
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors text-foreground group"
            onClick={onClose}
          >
            <Settings size={18} className="text-muted-foreground group-hover:text-primary" />
            <span className="font-medium text-sm">Settings</span>
          </Link>

          <button
            className="w-full text-left flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors text-red-600 group"
            onClick={onClose}
          >
            <LogOut size={18} />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </div>
    </>
  )
}
