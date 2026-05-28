import { Heart, Star } from "lucide-react"
import Image from "next/image"

const products = [
  {
    id: 1,
    title: "Primer ciclo",
    description: "Secuencias y recursos pensados para primer ciclo",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-a6xWLJiHGrl11I794TOW4gbb5DkMIE.png",
  },
  {
    id: 2,
    title: "Segundo ciclo",
    description: "Secuencias y recursos pensados para segundo ciclo.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-a6xWLJiHGrl11I794TOW4gbb5DkMIE.png",
  },
]

export function ResourcesSection() {
  return (
    <section id="productos" className="relative w-full py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#e8dff0] via-[#d8d0e8] to-[#c9b8d9]" />
      
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <Star className="absolute top-12 left-8 w-4 h-4 text-white fill-white opacity-60" />
        <Star className="absolute top-20 right-16 w-5 h-5 text-white fill-white opacity-50" />
        <Star className="absolute bottom-24 left-16 w-3 h-3 text-white fill-white opacity-70" />
        <Star className="absolute bottom-12 right-1/4 w-4 h-4 text-white fill-white opacity-50" />
        <div className="absolute top-1/4 right-8 w-2 h-2 bg-white rounded-full opacity-40" />
        <div className="absolute bottom-1/3 left-12 w-2 h-2 bg-white rounded-full opacity-50" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        {/* Section title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4a4a4a] mb-4" style={{ fontFamily: 'var(--font-patrick), cursive' }}>
            Recursos y secuencias didácticas
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-16 h-0.5 bg-[#c9b8d9]" />
            <Heart className="w-5 h-5 text-[#f8b4c4] fill-[#f8b4c4]" />
            <div className="w-16 h-0.5 bg-[#c9b8d9]" />
          </div>
        </div>

        {/* Products grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {products.map((product) => (
            <div 
              key={product.id}
              className="bg-[#e8dff0] rounded-2xl p-6 border-2 border-[#c9b8d9] shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Product image */}
              <div className="relative w-full h-48 md:h-56 mb-6 rounded-xl overflow-hidden bg-white border border-[#d8d0e8]">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Product info */}
              <h3 className="text-xl md:text-2xl font-bold text-[#4a4a4a] mb-2" style={{ fontFamily: 'var(--font-patrick), cursive' }}>
                {product.title}
              </h3>
              <p className="text-[#6b6b6b] mb-4">
                {product.description}
              </p>
              
              {/* CTA button */}
              <button className="px-6 py-2 bg-white text-[#6b5b7a] rounded-full font-semibold border-2 border-[#c9b8d9] hover:bg-[#f5f0f8] transition-colors">
                Ver productos
              </button>
            </div>
          ))}
        </div>

        {/* View all button */}
        <div className="flex justify-center">
          <button className="flex items-center gap-2 bg-[#a88bc3] hover:bg-[#9b7bb8] text-white px-8 py-3 rounded-full text-lg font-semibold transition-all shadow-md hover:shadow-lg">
            Ver todos los productos
          </button>
        </div>
      </div>
    </section>
  )
}
