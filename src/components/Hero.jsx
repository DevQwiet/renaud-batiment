import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <header className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80"
          alt="Chantier maçonnerie Bordeaux Gironde"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay — left to transparent */}
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/20" />
        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full py-24">
        <div className="max-w-2xl">
          {/* Badge — 21st.dev glassmorphism style */}
          <motion.div {...fadeUp(0.1)}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full
              bg-secondary-container/80 backdrop-blur-md text-on-secondary-container
              text-xs font-bold uppercase tracking-widest border border-secondary-container">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Artisan BTP · Bordeaux · Nouvelle-Aquitaine
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...fadeUp(0.2)}
            className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.05] mb-6 text-on-surface"
          >
            Bâtisseur de{' '}
            <span className="relative inline-block">
              <span className="text-gradient">confiance</span>
              {/* Underline accent */}
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.9, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0 }}
                className="absolute -bottom-1 left-0 right-0 h-1 bg-primary/30 rounded-full block"
              />
            </span>
            <br />depuis 20 ans.
          </motion.h1>

          {/* Subheading */}
          <motion.p
            {...fadeUp(0.35)}
            className="text-lg md:text-xl leading-relaxed text-on-surface-variant mb-10 max-w-lg"
          >
            Maçonnerie, rénovation et extension — un savoir-faire bordelais au service
            de vos projets les plus ambitieux.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.45)} className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="btn-primary flex items-center justify-center gap-2">
              Demander mon devis gratuit
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#services" className="btn-secondary flex items-center justify-center">
              Découvrir nos services
            </a>
          </motion.div>

          {/* Social proof strip */}
          <motion.div
            {...fadeUp(0.55)}
            className="mt-12 flex items-center gap-6 flex-wrap"
          >
            {[
              { value: '20+', label: "ans d'expérience" },
              { value: '300+', label: 'chantiers réalisés' },
              { value: '100%', label: 'clients satisfaits' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-2xl font-black text-primary tracking-tight">{stat.value}</span>
                <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-on-surface-variant"
      >
        <span className="text-xs uppercase tracking-widest font-semibold">Défiler</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border-2 border-on-surface-variant/40 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </header>
  )
}
