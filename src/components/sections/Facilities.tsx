import { motion } from 'motion/react';
import { useImages } from '../../context/ImageContext';

export default function Facilities() {
  const { images } = useImages();

  const facilities = [
    { key: 'facility1', title: 'Capilla Principal' },
    { key: 'facility2', title: 'Salas de Espera' },
    { key: 'facility3', title: 'Jardines del Recuerdo' },
    { key: 'facility4', title: 'Área de Cafetería' },
  ];

  return (
    <section className="py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-semibold mb-4 block">
              Nuestras Instalaciones
            </span>
            <h2 className="text-serif text-4xl md:text-5xl font-light">
              Espacios de <span className="italic">Paz y Reflexión</span>
            </h2>
          </div>
          <p className="text-brand-dark/50 text-sm max-w-xs md:text-right">
            Nuestros centros han sido diseñados meticulosamente para ofrecer el máximo confort y privacidad a las familias.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl aspect-[3/4] cursor-pointer"
            >
              <img
                src={images[facility.key as keyof typeof images]}
                alt={facility.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-brand-dark/5 shadow-inner transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                <div className="h-px w-0 group-hover:w-full bg-brand-gold/50 mb-4 transition-all duration-700" />
                <h3 className="text-serif text-xl text-white font-light tracking-wide">{facility.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
