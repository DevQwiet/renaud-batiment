import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 bg-surface" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl bg-primary px-8 md:px-16 py-16 text-center"
        >
          {/* Background decoration */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none" />

          {/* Grid texture overlay */}
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative z-10">
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-white/20
              backdrop-blur-sm text-white text-xs font-bold uppercase tracking-widest">
              Devis gratuit · Sans engagement
            </span>

            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-6 leading-tight">
              Votre projet mérite<br />le meilleur artisan.
            </h2>

            <p className="text-white/80 text-lg mb-10 max-w-lg mx-auto">
              Contactez Renaud Bâtiment dès aujourd'hui et obtenez une étude
              personnalisée pour votre chantier en Gironde.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Primary CTA — glassmorphism style from 21st.dev */}
              <a href="#contact"
                className="inline-flex items-center justify-center gap-2
                  bg-white text-primary font-black px-8 py-4 rounded-xl text-lg
                  shadow-ambient-lg hover:shadow-2xl hover:scale-[1.03]
                  active:scale-[0.98] transition-all duration-200">
                Demander mon devis gratuit
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              {/* Secondary — glass */}
              <a href="tel:0556442210"
                className="inline-flex items-center justify-center gap-2
                  bg-white/10 backdrop-blur-sm text-white font-bold px-8 py-4 rounded-xl text-lg
                  border border-white/20
                  hover:bg-white/20 active:scale-[0.98] transition-all duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
                05 56 44 22 10
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
