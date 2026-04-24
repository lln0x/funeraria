import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, ImageIcon, RotateCcw } from 'lucide-react';
import { useImages } from '../../context/ImageContext';

export default function ConfiguratorModal() {
  const [isOpen, setIsOpen] = useState(false);
  const { images, updateImage } = useImages();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleFileUpload = async (key: string, file: File) => {
    const formData = new FormData();
    formData.append('key', key);
    formData.append('image', file);

    try {
      const response = await fetch('/api/upload-image', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.url) {
        updateImage(key as any, data.url);
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      // Fallback to base64 if server fails
      const reader = new FileReader();
      reader.onloadend = () => {
        updateImage(key as any, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const imageLabels: Record<string, string> = {
    hero: 'Imagen Principal (Hero)',
    about: 'Imagen Quiénes Somos',
    facility1: 'Instalación 1 (Capilla)',
    facility2: 'Instalación 2 (Salas)',
    facility3: 'Instalación 3 (Jardines)',
    facility4: 'Instalación 4 (Cafetería)',
    casket1: 'Ataúd 1',
    casket2: 'Ataúd 2',
    casket3: 'Ataúd 3',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-4xl max-h-[85vh] overflow-hidden rounded-3xl shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-dark/5 flex justify-between items-center bg-brand-cream/30">
              <div>
                <h2 className="text-serif text-2xl font-semibold">Configurador de Imágenes</h2>
                <p className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/40">Personalice el aspecto visual del prototipo</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-brand-dark/5 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-8 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Object.entries(imageLabels).map(([key, label]) => (
                  <div key={key} className="space-y-4">
                    <div className="flex justify-between items-end">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/60">{label}</label>
                    </div>
                    
                    <div className="relative group aspect-video rounded-xl overflow-hidden bg-brand-cream border border-brand-dark/10">
                      <img 
                        src={images[key as keyof typeof images]} 
                        alt={label}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        <label className="cursor-pointer bg-white p-2 rounded-full hover:bg-brand-gold hover:text-white transition-all transform hover:scale-110">
                          <Upload className="w-5 h-5" />
                          <input 
                            type="file" 
                            className="hidden" 
                            accept="image/*"
                            onChange={(e) => e.target.files?.[0] && handleFileUpload(key, e.target.files[0])}
                          />
                        </label>
                        <button 
                          onClick={() => {
                            const url = prompt('Pegue la URL de la imagen:');
                            if (url) updateImage(key as any, url);
                          }}
                          className="bg-white p-2 rounded-full hover:bg-brand-gold hover:text-white transition-all transform hover:scale-110"
                        >
                          <ImageIcon className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 bg-brand-cream/30 border-t border-brand-dark/5 flex justify-between items-center text-xs">
              <div className="flex items-center gap-2 text-brand-dark/60">
                <kbd className="bg-white px-2 py-1 rounded border shadow-sm">Ctrl</kbd> + 
                <kbd className="bg-white px-2 py-1 rounded border shadow-sm">Shift</kbd> + 
                <kbd className="bg-white px-2 py-1 rounded border shadow-sm">P</kbd>
                <span className="ml-2">para cerrar</span>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={async () => {
                    const res = await fetch('/api/persist-to-code', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(images)
                    });
                    const data = await res.json();
                    if (data.success) {
                      alert('¡Imágenes guardadas permanentemente en el código fuente!');
                    } else {
                      alert('Error: ' + data.error);
                    }
                  }}
                  className="bg-brand-dark text-white px-4 py-2 rounded-full hover:bg-brand-gold transition-all font-bold uppercase tracking-widest text-[10px]"
                >
                  Guardar en Código
                </button>
                <button 
                  onClick={() => {
                    if (confirm('¿Restablecer todas las imágenes originales?')) {
                      localStorage.removeItem('funeraria_images');
                      window.location.reload();
                    }
                  }}
                  className="flex items-center gap-2 text-brand-dark hover:text-brand-gold transition-colors font-bold uppercase tracking-widest text-[10px]"
                >
                  <RotateCcw className="w-4 h-4" />
                  Restablecer
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
