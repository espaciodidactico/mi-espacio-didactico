import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full py-8 bg-[#e8dff0] border-t border-[#c9b8d9]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[#fff8e7] border-2 border-[#f0d060] flex items-center justify-center">
              <div className="text-center leading-none">
                <span className="text-[6px] font-bold text-[#9b7bb8] block">MI ESPACIO</span>
                <span className="text-[5px] text-[#e8a0b0]">DIDÁCTICO</span>
              </div>
            </div>
            <span className="text-[#6b5b7a] font-semibold">Mi Espacio Didáctico</span>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-[#6b6b6b] text-sm">
            <span>Hecho con</span>
            <Heart className="w-4 h-4 text-[#f8b4c4] fill-[#f8b4c4]" />
            <span>por Estefi</span>
          </div>

          {/* Year */}
          <p className="text-[#6b6b6b] text-sm">
            © {new Date().getFullYear()} Todos los derechos reservados
          </p>
        </div>
      </div>
    </footer>
  )
}
