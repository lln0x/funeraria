import { motion } from 'motion/react';
import { useImages } from '../../context/ImageContext';

export default function Hero() {
  const { images } = useImages();
  
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={images.hero}
          alt="Atmósfera Serena"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-dark/40 mix-blend-multiply" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-brand-cream/80 text-xs uppercase tracking-[0.3em] font-medium mb-6 block"
        >
          Desde 1985 brindando consuelo
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-serif text-5xl md:text-8xl text-brand-cream font-light mb-8 leading-[0.9]"
        >
          Honrando la Memoria <br />
          <span className="italic">con Dignidad y Paz</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-brand-cream/70 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto"
        >
          Acompañamos a las familias en sus momentos más difíciles con un servicio profesional, empático y humano.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#servicios"
            className="bg-brand-cream text-brand-dark hover:bg-brand-gold hover:text-brand-cream px-10 py-4 rounded-full text-sm uppercase tracking-widest transition-all duration-300 font-medium"
          >
            Nuestros Servicios
          </a>
          <a
            href="#contacto"
            className="border border-brand-cream/30 text-brand-cream hover:bg-brand-cream/10 px-10 py-4 rounded-full text-sm uppercase tracking-widest transition-all duration-300 backdrop-blur-sm"
          >
            Contactar Ahora
          </a>
        </motion.div>
      </div>

      {/* Decorative vertical line */}
      <motion.div 
        initial={{ height: 0 }}
        animate={{ height: 100 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px bg-brand-cream/30"
      />
    </section>
  );
}
