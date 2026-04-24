import { motion } from 'motion/react';
import { useImages } from '../../context/ImageContext';

export default function About() {
  const { images } = useImages();

  return (
    <section id="nosotros" className="py-24 bg-brand-dark text-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl"
            >
              <img
                src={images.about}
                alt="Nuestra Trayectoria"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            {/* Decorative box */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border border-brand-gold/30 rounded-2xl z-0" />
          </div>

          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-brand-gold text-xs uppercase tracking-[0.3em] font-semibold mb-6 block"
            >
              Nuestra Historia
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-serif text-4xl md:text-5xl font-light mb-8"
            >
              Compromiso con la <br />
              <span className="italic">Vida y el Legado</span>
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6 text-brand-cream/70 leading-relaxed text-lg font-light"
            >
              <p>
                Fundada hace más de 30 años, <strong className="text-brand-gold font-normal">Funeraria La Paz</strong> nació con la misión de transformar el adiós en un homenaje digno y lleno de significado.
              </p>
              <p>
                Entendemos que cada vida es única y merece ser recordada de una manera especial. Por eso, nos dedicamos a cuidar cada detalle, desde la primera llamada hasta la ceremonia final, garantizando tranquilidad y respeto.
              </p>
              <p>
                Nuestro equipo está formado por profesionales con una profunda vocación de servicio, capacitados no solo en la gestión logística, sino también en el acompañamiento emocional.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12 flex items-center gap-8"
            >
              <div className="text-center">
                <span className="block text-serif text-4xl font-light text-brand-gold mb-2">35+</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-cream/50">Años de Servicio</span>
              </div>
              <div className="w-px h-12 bg-brand-gold/30" />
              <div className="text-center">
                <span className="block text-serif text-4xl font-light text-brand-gold mb-2">12k+</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-cream/50">Familias Atendidas</span>
              </div>
              <div className="w-px h-12 bg-brand-gold/30" />
              <div className="text-center">
                <span className="block text-serif text-4xl font-light text-brand-gold mb-2">24h</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-cream/50">Disponibilidad</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
