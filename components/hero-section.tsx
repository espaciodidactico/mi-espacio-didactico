import { Heart } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[70vh] md:min-h-[80vh] overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top left purple blob */}
        <div className="absolute top-0 left-0 w-48 md:w-72 h-48 md:h-72 bg-[#c9b8d9] rounded-br-[100px] opacity-60" />
        {/* Bottom right mint blob */}
        <div className="absolute bottom-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-[#b8e0d4] rounded-tl-[100px] opacity-50" />
        {/* Center cream blob */}
        <div className="absolute top-1/4 left-1/4 w-[60%] h-[60%] bg-[#f5f0e8] rounded-[60%_40%_30%_70%/60%_30%_70%_40%] opacity-80" />
        
        {/* Decorative stars */}
        <svg className="absolute top-20 right-20 w-6 h-6 text-[#c9b8d9] opacity-60" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L14.5 9H22L16 14L18.5 21L12 17L5.5 21L8 14L2 9H9.5L12 2Z" />
        </svg>
        <svg className="absolute top-40 left-16 w-4 h-4 text-[#9b7bb8] opacity-50" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L14.5 9H22L16 14L18.5 21L12 17L5.5 21L8 14L2 9H9.5L12 2Z" />
        </svg>
        <svg className="absolute bottom-32 right-32 w-8 h-8 text-[#e8dff0]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L14.5 9H22L16 14L18.5 21L12 17L5.5 21L8 14L2 9H9.5L12 2Z" />
        </svg>
        
        {/* Decorative hearts */}
        <Heart className="absolute top-32 left-8 w-8 h-8 text-[#f8b4c4] fill-[#f8b4c4] opacity-70" />
        <Heart className="absolute bottom-48 left-24 w-5 h-5 text-[#f8b4c4] fill-[#f8b4c4] opacity-50" />
        
        {/* Small dots */}
        <div className="absolute top-1/3 right-16 w-2 h-2 bg-[#f0d060] rounded-full" />
        <div className="absolute top-1/2 left-12 w-3 h-3 bg-[#f8b4c4] rounded-full opacity-60" />
        <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-[#9b7bb8] rounded-full opacity-40" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[70vh] md:min-h-[80vh] px-4 py-12">
        {/* Main headline */}
        <div className="text-center mb-6">
          <h1 className="font-[var(--font-patrick)] text-5xl md:text-7xl lg:text-8xl text-[#6b5b7a] tracking-wide mb-2" style={{ fontFamily: 'var(--font-patrick), cursive' }}>
            DOCENTE
          </h1>
          <div className="relative inline-block mb-2">
            <div className="bg-[#f8b4c4] px-6 py-2 rounded-lg transform -rotate-2 shadow-sm">
              <span className="font-[var(--font-patrick)] text-3xl md:text-5xl lg:text-6xl text-[#5a4a5a]" style={{ fontFamily: 'var(--font-patrick), cursive' }}>
                CREANDO
              </span>
            </div>
          </div>
          <h2 className="font-[var(--font-patrick)] text-4xl md:text-6xl lg:text-7xl text-[#9b7bb8] tracking-wide" style={{ fontFamily: 'var(--font-patrick), cursive' }}>
            PARA DOCENTES
          </h2>
        </div>

        {/* Subtitle */}
        <p className="text-center text-[#6b6b6b] text-base md:text-lg max-w-md mb-8 font-medium">
          Recursos y secuencias didácticas listas
          <br />
          para usar en el aula y facilitar tu trabajo.
        </p>

        {/* CTA Button */}
        <button className="group flex items-center gap-2 bg-[#a88bc3] hover:bg-[#9b7bb8] text-white px-8 py-3 rounded-full text-lg font-semibold transition-all shadow-md hover:shadow-lg">
          Ver productos
          <Heart className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
        </button>

        {/* Decorative pencil holder illustration - positioned to the right */}
        <div className="absolute right-4 md:right-12 lg:right-24 top-1/2 transform -translate-y-1/2 hidden md:block">
          <div className="relative">
            {/* Pencil cup */}
            <div className="w-20 h-28 bg-[#9b7bb8] rounded-b-xl rounded-t-sm relative overflow-hidden">
              {/* Pencils */}
              <div className="absolute -top-8 left-2 w-2 h-16 bg-[#f8b4c4] rounded-t-sm transform rotate-[-5deg]" />
              <div className="absolute -top-10 left-5 w-2 h-18 bg-[#b8e0d4] rounded-t-sm transform rotate-[3deg]" />
              <div className="absolute -top-7 left-9 w-2 h-14 bg-[#f0d060] rounded-t-sm transform rotate-[-2deg]" />
              <div className="absolute -top-9 left-13 w-2 h-16 bg-[#e8a0b0] rounded-t-sm transform rotate-[5deg]" />
            </div>
            {/* Flower decoration */}
            <div className="absolute -top-4 -right-6">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#f0d060] rounded-full" />
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-4 bg-[#f8b4c4] rounded-full" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-4 bg-[#f8b4c4] rounded-full" />
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-3 bg-[#f8b4c4] rounded-full" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-3 bg-[#f8b4c4] rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
