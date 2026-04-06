const links = [
  {
    heading: 'Navigation',
    items: [
      { label: 'Services', href: '#services' },
      { label: 'À propos', href: '#about' },
      { label: 'Témoignages', href: '#testimonials' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'Légal',
    items: [
      { label: 'Mentions légales', href: '#' },
      { label: 'Confidentialité', href: '#' },
      { label: 'Plan du site', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-surface-container-low pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
          {/* Brand */}
          <div className="max-w-sm">
            <p className="text-xl font-black uppercase tracking-tighter text-on-surface mb-4">
              <span className="text-primary">RENAUD</span> BÂTIMENT
            </p>
            <p className="text-on-surface-variant leading-relaxed text-sm mb-6">
              Artisan BTP à Bordeaux, Nouvelle-Aquitaine. Votre partenaire pour la rénovation
              et la construction de qualité depuis plus de 20 ans.
            </p>
            <div className="flex flex-col gap-2">
              <a href="tel:0556442210"
                className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
                05 56 44 22 10
              </a>
              <span className="inline-flex items-center gap-2 text-sm text-on-surface-variant">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                Bordeaux, Nouvelle-Aquitaine
              </span>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-12">
            {links.map((col) => (
              <div key={col.heading} className="flex flex-col gap-3">
                <h5 className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
                  {col.heading}
                </h5>
                {col.items.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-outline-variant/30 flex flex-col sm:flex-row
          justify-between items-center gap-4">
          <p className="text-xs text-on-surface-variant">
            © {new Date().getFullYear()} Renaud Bâtiment — Artisan BTP à Bordeaux.
          </p>
          <p className="text-xs text-on-surface-variant">
            Site réalisé avec soin · Nouvelle-Aquitaine
          </p>
        </div>
      </div>
    </footer>
  )
}
