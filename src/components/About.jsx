import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const values = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24"
        stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
      </svg>
    ),
    title: 'Authenticité',
    body: 'Respect des techniques de construction locales et des matériaux régionaux.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24"
        stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
      </svg>
    ),
    title: 'Savoir-faire',
    body: 'Une exécution millimétrée pour chaque chantier, du gros œuvre aux finitions.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24"
        stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
    title: 'Fiabilité',
    body: 'Engagement strict sur le respect des délais et de votre budget convenu.',
  },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-32 bg-surface-container-low overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div ref={ref} className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2 relative flex-shrink-0"
          >
            <div className="aspect-[4/5] bg-surface-container-highest rounded-2xl overflow-hidden shadow-ambient-lg relative">
              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80"
                alt="Marc Renaud, artisan BTP Bordeaux"
                className="w-full h-full object-cover"
              />
              {/* Glassmorphism overlay badge */}
              <div className="absolute bottom-6 left-6 right-6 glass rounded-xl p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">
                  Artisan qualifié RGE
                </p>
                <p className="text-sm font-semibold text-on-surface">
                  Certifié Qualibat · Nouvelle-Aquitaine
                </p>
              </div>
            </div>

            {/* Floating stat card — 21st.dev style */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 24 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8
                bg-primary rounded-2xl px-8 py-6 shadow-ambient-lg hidden sm:block"
            >
              <p className="text-white text-4xl font-black mb-1">20+</p>
              <p className="text-on-primary-container text-xs font-bold uppercase tracking-widest">
                Années d'expérience
              </p>
            </motion.div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-1/2"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">
              À propos
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6 text-on-surface">
              L'artisan qui construit votre{' '}
              <span className="text-gradient">avenir.</span>
            </h2>
            <p className="text-lg leading-relaxed text-on-surface-variant mb-10">
              Artisan passionné ancré dans la région bordelaise, j'accompagne
              mes clients depuis plus de 20 ans dans la réalisation de leurs projets de vie.
              Mon approche repose sur l'alliance des techniques traditionnelles et de matériaux
              durables — pour un bâti qui traverse les générations.
            </p>

            {/* Values */}
            <div className="space-y-6">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, x: 24 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center
                    text-primary flex-shrink-0 mt-0.5">
                    {v.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface mb-1">{v.title}</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{v.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a href="tel:0556442210" className="btn-primary inline-flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
                05 56 44 22 10
              </a>
              <a href="#contact" className="btn-secondary inline-flex items-center justify-center">
                Écrire un message
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
