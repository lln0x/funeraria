import React, { createContext, useContext, useState, useEffect } from 'react';

interface SiteImages {
  hero: string;
  about: string;
  facility1: string;
  facility2: string;
  facility3: string;
  facility4: string;
  casket1: string;
  casket2: string;
  casket3: string;
}

// @START_DEFAULT_IMAGES
const defaultImages: SiteImages = {
  "hero": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80",
  "about": "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&q=80",
  "facility1": "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80",
  "facility2": "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80",
  "facility3": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80",
  "facility4": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80",
  "casket1": "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&q=80",
  "casket2": "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80",
  "casket3": "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80"
};
// @END_DEFAULT_IMAGES

interface ImageContextType {
  images: SiteImages;
  updateImage: (key: keyof SiteImages, value: string) => void;
}

const ImageContext = createContext<ImageContextType | undefined>(undefined);

export function ImageProvider({ children }: { children: React.ReactNode }) {
  const [images, setImages] = useState<SiteImages>(defaultImages);

  useEffect(() => {
    // Initial fetch from server
    fetch('/api/images')
      .then(res => res.json())
      .then(data => {
        if (Object.keys(data).length > 0) {
          setImages(prev => ({ ...prev, ...data }));
        } else {
          // Fallback to localStorage if server has no config yet
          const saved = localStorage.getItem('funeraria_images');
          if (saved) setImages(JSON.parse(saved));
        }
      })
      .catch(err => console.error('Error fetching images:', err));
  }, []);

  useEffect(() => {
    localStorage.setItem('funeraria_images', JSON.stringify(images));
    // Also save to server config if it's not default
    if (JSON.stringify(images) !== JSON.stringify(defaultImages)) {
      fetch('/api/save-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(images)
      }).catch(err => console.error('Error saving config:', err));
    }
  }, [images]);

  const updateImage = (key: keyof SiteImages, value: string) => {
    setImages(prev => ({ ...prev, [key]: value }));
  };

  return (
    <ImageContext.Provider value={{ images, updateImage }}>
      {children}
    </ImageContext.Provider>
  );
}

export function useImages() {
  const context = useContext(ImageContext);
  if (!context) throw new Error('useImages must be used within an ImageProvider');
  return context;
}
