import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const testimonials = [
  {
    quote: "Marc a réalisé l'extension de notre maison à Mérignac. Un travail d'une précision remarquable et un chantier toujours propre. On sent vraiment la passion du métier.",
    author: 'Jean-Pierre D.',
    location: 'Mérignac',
    stars: 5,
  },
  {
    quote: "Rénovation complète de notre salle de bain et séjour. Conseils avisés sur le choix des matériaux et respect total du budget annoncé. Je recommande sans hésiter.",
    author: 'Marie L.',
    location: 'Pessac',
    stars: 5,
  },
  {
    quote: "Notre terrasse en pierre naturelle est magnifique. Délais tenus, prix honnête et finitions impeccables. Un vrai artisan de confiance dans notre région.",
    author: 'François & Sophie M.',
    location: 'Arcachon',
    stars: 5,
  },
  {
    quote: "Surélévation de maison réalisée dans les règles de l'art. Marc est à l'écoute, ponctuel et le résultat dépasse nos attentes. Merci !",
    author: 'Thierry B.',
    location: 'Libourne',
    stars: 5,
  },
  {
    quote: "Création d'un garage attenant avec portes sectionnelles. Travail soigné, équipe professionnelle, communication excellente du début à la fin du chantier.",
    author: 'Nathalie R.',
    location: 'Bordeaux',
    stars: 5,
  },
  {
    quote: "Reprise de façade en enduit chaux sur une longère girondine. Le résultat est bluffant — le rendu respecte parfaitement le style architectural local. Bravo !",
    author: 'Patrick V.',
    location: 'Talence',
    stars: 5,
  },
]

// Duplicate for infinite scroll
const doubled = [...testimonials, ...testimonials]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="currentColor">
          <path fillRule="evenodd"
            d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
            clipRule="evenodd" />
        </svg>
      ))}
    </div>
  )
}

function TestimonialCard({ item }) {
  return (
    <div className="relative flex-shrink-0 w-[340px] bg-surface-container-highest
      rounded-2xl p-8 mx-3 overflow-hidden group">
      {/* Big quote mark */}
      <span className="absolute top-4 right-6 text-7xl font-black text-primary/10 leading-none select-none">
        "
      </span>
      <StarRating count={item.stars} />
      <p className="text-on-surface-variant leading-relaxed italic mb-6 relative z-10">
        "{item.quote}"
      </p>
      <div>
        <p className="font-bold text-on-surface text-sm">— {item.author}</p>
        <p className="text-xs text-on-surface-variant mt-0.5 flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none"
            viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
          {item.location}
        </p>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="testimonials" className="py-32 bg-surface overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 mb-16" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">
            Témoignages
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-on-surface mb-4">
            Ils nous font confiance.
          </h2>
          <p className="text-on-surface-variant text-lg max-w-lg mx-auto">
            Des clients satisfaits à travers toute la Gironde.
          </p>
        </motion.div>
      </div>

      {/* Infinite scroll strip — 21st.dev Aceternity pattern */}
      <div className="relative">
        {/* Left / right fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 z-10
          bg-gradient-to-r from-surface to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 z-10
          bg-gradient-to-l from-surface to-transparent" />

        {/* Row 1 — left to right */}
        <div
          className="flex overflow-hidden mb-4"
          onMouseEnter={(e) => e.currentTarget.querySelector('.scroller').style.animationPlayState = 'paused'}
          onMouseLeave={(e) => e.currentTarget.querySelector('.scroller').style.animationPlayState = 'running'}
        >
          <div className="scroller flex animate-scroll" style={{ animationDuration: '40s' }}>
            {doubled.map((item, i) => (
              <TestimonialCard key={i} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2 — right to left (reversed) */}
        <div
          className="flex overflow-hidden"
          onMouseEnter={(e) => e.currentTarget.querySelector('.scroller').style.animationPlayState = 'paused'}
          onMouseLeave={(e) => e.currentTarget.querySelector('.scroller').style.animationPlayState = 'running'}
        >
          <div className="scroller flex animate-scroll-reverse" style={{ animationDuration: '50s' }}>
            {[...doubled].reverse().map((item, i) => (
              <TestimonialCard key={i} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Review summary */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-16 flex justify-center"
      >
        <div className="inline-flex items-center gap-4 bg-surface-container-low rounded-2xl px-8 py-5">
          <div className="flex -space-x-2">
            {['J', 'M', 'F', 'T', 'N'].map((initial, i) => (
              <div key={i}
                className="w-9 h-9 rounded-full bg-primary-container text-white
                  flex items-center justify-center text-sm font-bold border-2 border-surface">
                {initial}
              </div>
            ))}
          </div>
          <div>
            <div className="flex gap-0.5 mb-0.5">
              {[1,2,3,4,5].map((i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd"
                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                    clipRule="evenodd" />
                </svg>
              ))}
            </div>
            <p className="text-sm font-bold text-on-surface">
              5/5 · 300+ clients satisfaits
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
