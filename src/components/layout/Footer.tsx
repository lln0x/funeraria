import { Heart, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-cream/40 py-20 border-t border-brand-cream/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Heart className="text-brand-gold fill-brand-gold w-5 h-5" />
              <span className="text-serif text-xl font-semibold tracking-tighter uppercase text-brand-cream">
                La Paz
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-8">
              Acompañando a las familias con dignidad y respeto desde 1985. Un legado de servicio y paz.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand-gold transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-gold transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-gold transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-brand-cream text-[10px] uppercase tracking-widest font-bold mb-6">Navegación</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Inicio</a></li>
              <li><a href="#servicios" className="hover:text-brand-gold transition-colors">Servicios</a></li>
              <li><a href="#nosotros" className="hover:text-brand-gold transition-colors">Nosotros</a></li>
              <li><a href="#contacto" className="hover:text-brand-gold transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-cream text-[10px] uppercase tracking-widest font-bold mb-6">Legales</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Aviso Legal</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Cookies</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Transparencia</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-cream text-[10px] uppercase tracking-widest font-bold mb-6">Atención</h4>
            <p className="text-sm mb-4">Disponible los 365 días del año. Las 24 horas del día.</p>
            <p className="text-brand-gold font-bold text-lg mb-2">900 123 456</p>
            <p className="text-[10px] uppercase tracking-[0.1em]">Atención de Urgencias 24h</p>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-cream/5 flex flex-col md:row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em]">
          <p>© 2024 Funeraria La Paz. Todos los derechos reservados.</p>
          <p>Diseño con el máximo respeto por su privacidad.</p>
        </div>
      </div>
    </footer>
  );
}
