import { Heart, Star } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
  return (
    <section id="sobre-mi" className="relative w-full py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#d4f0e8] via-[#e8f4f0] to-[#d8e8e4]" />
      
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <Star className="absolute top-8 right-12 w-6 h-6 text-[#f0d060] fill-[#f0d060] opacity-70" />
        <Star className="absolute bottom-16 left-8 w-4 h-4 text-[#9b7bb8] opacity-50" />
        <Star className="absolute top-1/3 right-1/4 w-5 h-5 text-[#c9b8d9] fill-[#c9b8d9] opacity-60" />
        <div className="absolute top-1/4 left-4 w-2 h-2 bg-[#f8b4c4] rounded-full" />
        <div className="absolute bottom-1/3 right-8 w-3 h-3 bg-[#b8e0d4] rounded-full opacity-70" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        {/* Section title */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#6b5b7a] flex items-center gap-3 border-b-2 border-[#c9b8d9] pb-4 inline-block" style={{ fontFamily: 'var(--font-patrick), cursive' }}>
            Sobre mí 
            <Heart className="w-6 h-6 text-[#f8b4c4] fill-[#f8b4c4]" />
          </h2>
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Avatar/Illustration */}
          <div className="relative flex justify-center">
            <div className="relative w-64 h-80 md:w-80 md:h-96">
              {/* Background card */}
              <div className="absolute inset-0 bg-white rounded-2xl shadow-lg border border-[#e0d4c8] overflow-hidden">
                {/* Placeholder illustration - teacher avatar */}
                <div className="w-full h-full bg-gradient-to-b from-[#f5f0e8] to-white flex items-center justify-center">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zK72BHoXnGJDxJo7u3l0Sp7wPfFGvh.png"
                    alt="Estefi - Profesora de Nivel Primario"
                    width={320}
                    height={384}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
              {/* Decorative coffee cup */}
              <div className="absolute -top-4 -right-4 w-12 h-14 bg-[#d4a574] rounded-b-lg rounded-t-sm shadow-md">
                <div className="absolute -right-2 top-2 w-4 h-6 border-2 border-[#d4a574] rounded-r-full" />
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="space-y-6">
            <h3 className="text-3xl md:text-4xl font-bold text-[#6b5b7a] flex items-center gap-2" style={{ fontFamily: 'var(--font-patrick), cursive' }}>
              ¡Hola, soy Estefi!
              <Heart className="w-6 h-6 text-[#f8b4c4] fill-[#f8b4c4]" />
            </h3>
            
            <div className="space-y-4 text-[#5a5a5a] leading-relaxed">
              <p className="text-base md:text-lg">
                Soy profesora de Nivel Primario y una apasionada por la educación
                y el diseño digital. Estoy convencida de que las aulas de hoy
                necesitan propuestas que no solo enseñen, sino que también
                atrapen, sorprendan y conecten con la realidad de los chicos.
              </p>
              
              <p className="text-base md:text-lg">
                Durante mis años en el aula, descubrí que muchas veces queremos
                dar lo mejor, pero el tiempo es un recurso escaso. Por eso decidí
                unir mis dos grandes pasiones para crear algo que a mí misma me
                hubiese encantado tener cuando empecé: recursos pensados por
                una docente, para docentes.
              </p>
              
              <p className="text-base md:text-lg font-medium text-[#6b5b7a]">
                Mi misión es facilitarte el día a día en el aula compartiendo
                herramientas y propuestas didácticas creativas y listas para usar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
