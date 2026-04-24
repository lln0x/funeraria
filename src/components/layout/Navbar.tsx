import { Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  const navItems = [
    { name: 'Inicio', href: '#' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-dark/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <Heart className="text-brand-gold fill-brand-gold w-6 h-6" />
            <span className="text-serif text-2xl font-semibold tracking-tighter uppercase">
              La Paz
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-xs uppercase tracking-widest font-medium text-brand-dark/70 hover:text-brand-gold transition-colors"
              >
                {item.name}
              </a>
            ))}
            <button className="bg-brand-dark text-brand-cream px-6 py-2 rounded-full text-xs uppercase tracking-widest hover:bg-brand-gold transition-all duration-300">
              Urgencias 24h
            </button>
          </div>

          <div className="md:hidden">
            <button className="text-brand-dark p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
