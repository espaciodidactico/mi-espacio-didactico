"use client"

import { Heart } from "lucide-react"
import Link from "next/link"

export function Navbar() {
  return (
    <nav className="w-full py-4 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#fff8e7] border-2 border-[#f0d060] flex items-center justify-center shadow-sm">
            <div className="text-center leading-none">
              <span className="text-[8px] md:text-[9px] font-bold text-[#9b7bb8] block">MI ESPACIO</span>
              <span className="text-[7px] md:text-[8px] text-[#e8a0b0]">DIDÁCTICO</span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-2 md:gap-4">
          <Link 
            href="#sobre-mi"
            className="px-4 md:px-6 py-2 bg-[#e8dff0] text-[#6b5b7a] rounded-full text-sm md:text-base font-semibold hover:bg-[#d8cfe0] transition-colors border border-[#c9b8d9]"
          >
            Sobre mí
          </Link>
          <Link 
            href="#productos"
            className="px-4 md:px-6 py-2 bg-[#e8dff0] text-[#6b5b7a] rounded-full text-sm md:text-base font-semibold hover:bg-[#d8cfe0] transition-colors border border-[#c9b8d9]"
          >
            Productos
          </Link>
          <Link 
            href="#info-compra"
            className="px-4 md:px-6 py-2 bg-[#e8dff0] text-[#6b5b7a] rounded-full text-sm md:text-base font-semibold hover:bg-[#d8cfe0] transition-colors border border-[#c9b8d9]"
          >
            Info de compra
          </Link>
        </div>
      </div>
    </nav>
  )
}
