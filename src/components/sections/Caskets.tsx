import { motion } from 'motion/react';
import { Info } from 'lucide-react';
import { useImages } from '../../context/ImageContext';

export default function Caskets() {
  const { images } = useImages();

  const caskets = [
    {
      name: 'Modelo Clásico Roble',
      description: 'Madera maciza de roble con acabados en barniz natural y tapicería interior en seda blanca.',
      image: images.casket1,
      tag: 'Elegancia Tradicional'
    },
    {
      name: 'Bronce Imperial',
      description: 'Construcción en metal de alta densidad con detalles en bronce pulido a mano.',
      image: images.casket2,
      tag: 'Máxima Distinción'
    },
    {
      name: 'Ébano Moderno',
      description: 'Líneas contemporáneas en madera de ébano con herrajes minimalistas de plata.',
      image: images.casket3,
      tag: 'Diseño Contemporáneo'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-semibold mb-4 block">
            Catálogo Informativo
          </span>
          <h2 className="text-serif text-4xl md:text-5xl font-light mb-6">
            Opciones de <span className="italic">Homenaje</span>
          </h2>
          <div className="flex items-center justify-center gap-2 bg-brand-gold/10 text-brand-gold px-6 py-3 rounded-full w-fit mx-auto border border-brand-gold/20">
            <Info className="w-4 h-4" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Nota: Exposición solo informativa. No disponible para venta online.</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {caskets.map((casket, index) => (
            <motion.div
              key={casket.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-8 bg-brand-cream/30">
                <img
                  src={casket.image}
                  alt={casket.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-[8px] uppercase tracking-widest font-bold text-brand-dark/60">{casket.tag}</span>
                </div>
              </div>
              
              <h3 className="text-serif text-2xl mb-4 font-normal text-brand-dark">{casket.name}</h3>
              <p className="text-brand-dark/50 text-sm leading-relaxed mb-6">
                {casket.description}
              </p>
              
              <div className="p-4 border border-dashed border-brand-gold/30 rounded-xl bg-brand-gold/5">
                <p className="text-[9px] uppercase tracking-[0.2em] text-center font-bold text-brand-gold/70">
                  Consulte disponibilidad en nuestras instalaciones
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-brand-dark rounded-3xl text-center text-brand-cream/70 border border-brand-gold/20">
            <p className="text-sm font-light leading-relaxed max-w-3xl mx-auto">
              Contamos con una amplia variedad de materiales y acabados para personalizar el homenaje. Esta muestra es solo referencial; nuestro equipo le mostrará el catálogo completo y todas las opciones de personalización durante su visita.
            </p>
        </div>
      </div>
    </section>
  );
}
