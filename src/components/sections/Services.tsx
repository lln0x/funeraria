import { motion } from 'motion/react';
import { Flower2, Shield, Heart, Clock, Stars, Users } from 'lucide-react';

const services = [
  {
    icon: Flower2,
    title: 'Servicios Funerarios',
    description: 'Organización completa del homenaje, respetando tradiciones y deseos personales.',
  },
  {
    icon: Stars,
    title: 'Cremaciones',
    description: 'Procesos de última generación con el máximo respeto y transparencia.',
  },
  {
    icon: Shield,
    title: 'Seguros de Pre-Necesidad',
    description: 'Planifique con anticipación para brindar tranquilidad a su familia a futuro.',
  },
  {
    icon: Clock,
    title: 'Atención 24 Horas',
    description: 'Estamos a su disposición en cualquier momento, todos los días del año.',
  },
  {
    icon: Users,
    title: 'Tanatorio y Capilla',
    description: 'Espacios serenos y acogedores diseñados para el recogimiento y la paz.',
  },
  {
    icon: Heart,
    title: 'Apoyo al Duelo',
    description: 'Orientación y acompañamiento psicológico para transitar el camino del duelo.',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-semibold mb-4 block">
            Excelencia en cada detalle
          </span>
          <h2 className="text-serif text-4xl md:text-5xl font-light mb-6">
            Servicios <span className="italic underline underline-offset-8 decoration-brand-gold/30">Integrales</span>
          </h2>
          <p className="text-brand-dark/60 max-w-2xl mx-auto">
            Ofrecemos soluciones personalizadas para honrar la vida de sus seres queridos con la solemnidad que merecen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="p-4 rounded-full border border-brand-dark/10 group-hover:border-brand-gold transition-colors duration-500">
                  <service.icon className="w-6 h-6 text-brand-dark/60 group-hover:text-brand-gold transition-colors" />
                </div>
                <span className="text-serif text-2xl text-brand-dark/10 font-bold group-hover:text-brand-gold/20 transition-colors">
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-serif text-2xl mb-4 font-normal group-hover:text-brand-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-brand-dark/60 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 w-0 group-hover:w-full h-px bg-brand-gold transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
