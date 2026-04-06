import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const inputClass = `w-full bg-surface-container-low rounded-xl px-4 py-3.5
  text-on-surface placeholder-on-surface-variant/50 font-sans text-sm
  border-2 border-transparent
  focus:border-primary/40 focus:outline-none focus:bg-surface-container
  transition-all duration-200`

const labelClass = 'text-xs font-bold uppercase tracking-widest text-on-surface block mb-2'

export default function Contact() {
  const ref = useRef(null)
  const formRef = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    // Simulation d'envoi (démo portfolio)
    setTimeout(() => {
      setSent(true)
      setLoading(false)
      formRef.current.reset()
    }, 1200)
  }

  return (
    <section id="contact" className="py-32 bg-surface-container-low">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">
            Contact
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-on-surface mb-4">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-lg text-on-surface-variant max-w-lg mx-auto">
            Décrivez votre besoin et recevez un devis gratuit et personnalisé
            sous 24&nbsp;h.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {[
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                ),
                title: 'Téléphone',
                value: '05 56 44 22 10',
                href: 'tel:0556442210',
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                  </svg>
                ),
                title: 'Email',
                value: 'contact@renaud-batiment.fr',
                href: 'mailto:contact@renaud-batiment.fr',
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                ),
                title: 'Zone d\'intervention',
                value: 'Bordeaux & Gironde',
                href: null,
              },
            ].map((item) => (
              <div key={item.title}
                className="flex items-start gap-4 bg-surface-container-lowest rounded-2xl p-6">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center
                  text-primary flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">
                    {item.title}
                  </p>
                  {item.href ? (
                    <a href={item.href}
                      className="font-bold text-on-surface hover:text-primary transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="font-bold text-on-surface">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Response time badge */}
            <div className="bg-primary rounded-2xl p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">
                Délai de réponse
              </p>
              <p className="text-2xl font-black mb-1">Sous 24h</p>
              <p className="text-sm opacity-80">
                Devis gratuit et sans engagement.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            {sent ? (
              <div className="bg-surface-container-lowest rounded-2xl p-10 h-full flex flex-col
                items-center justify-center text-center gap-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-on-surface">Message envoyé !</h3>
                <p className="text-on-surface-variant">
                  Merci pour votre demande. Marc vous recontactera sous 24&nbsp;h.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 btn-secondary"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="bg-surface-container-lowest rounded-2xl p-8 md:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Nom complet</label>
                    <input name="from_name" type="text" placeholder="Votre nom" required className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Email</label>
                    <input name="from_email" type="email" placeholder="votre@email.com" required className={inputClass} />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Téléphone</label>
                  <input name="phone" type="tel" placeholder="06 00 00 00 00" className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Type de projet</label>
                  <select name="project_type" required className={inputClass}>
                    <option value="" disabled defaultValue="">Sélectionnez...</option>
                    <option>Maçonnerie / Gros œuvre</option>
                    <option>Rénovation intérieure</option>
                    <option>Extension / Agrandissement</option>
                    <option>Finitions & Décoration</option>
                    <option>Autre</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Description du projet</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Décrivez votre besoin, la surface approximative, le délai souhaité..."
                    required
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-3 font-medium">
                    {error}
                  </p>
                )}

                {/* Moving border CTA button — 21st.dev style */}
                <button
                  type="submit"
                  disabled={loading}
                  className="relative w-full overflow-hidden rounded-xl group"
                >
                  <span className="btn-primary w-full flex items-center justify-center gap-2
                    !rounded-xl relative z-10 disabled:opacity-70">
                    {loading ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        Envoyer ma demande de devis
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 transition-transform
                          group-hover:translate-x-1" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </>
                    )}
                  </span>
                </button>

                <p className="text-xs text-center text-on-surface-variant">
                  Devis gratuit · Sans engagement · Réponse sous 24h
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
