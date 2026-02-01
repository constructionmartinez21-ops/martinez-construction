import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetImages } from '../hooks/useQueries';
import { ServiceType } from '../backend';

export default function GalleryPage() {
  const { data: images = [], isLoading } = useGetImages();
  const [selectedFilter, setSelectedFilter] = useState<ServiceType | 'all'>('all');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Roofing', value: ServiceType.roofing },
    { label: 'Concrete', value: ServiceType.concrete },
    { label: 'Fencing', value: ServiceType.fencing },
  ];

  const filteredImages =
    selectedFilter === 'all'
      ? images
      : images.filter((img) => img.serviceType === selectedFilter);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-martinez-charcoal to-martinez-charcoal/90 text-martinez-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Work</h1>
          <p className="text-xl md:text-2xl text-martinez-white/90 max-w-3xl mx-auto">
            See the quality and craftsmanship we bring to every project
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 bg-martinez-white border-b-2 border-martinez-gold/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {filters.map((filter) => (
              <Button
                key={filter.value}
                onClick={() => setSelectedFilter(filter.value as ServiceType | 'all')}
                variant={selectedFilter === filter.value ? 'default' : 'outline'}
                className={
                  selectedFilter === filter.value
                    ? 'bg-martinez-gold hover:bg-martinez-gold/90 text-martinez-charcoal font-bold border-2 border-martinez-gold'
                    : 'border-2 border-martinez-gold text-martinez-charcoal hover:bg-martinez-gold/10'
                }
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-martinez-charcoal/70">Loading gallery...</p>
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-martinez-charcoal/70">No images found for this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image) => (
                <div
                  key={image.id}
                  className="relative aspect-video overflow-hidden rounded-lg border-2 border-martinez-gold shadow-gold-glow-soft cursor-pointer hover:shadow-gold-glow transition-all duration-300 gold-glow-hover"
                  onClick={() => setLightboxImage(image.fileReference.getDirectURL())}
                >
                  <img
                    src={image.fileReference.getDirectURL()}
                    alt={image.caption}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  {image.caption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-martinez-charcoal/80 to-transparent p-4">
                      <p className="text-martinez-white text-sm">{image.caption}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 text-white hover:text-martinez-gold transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={lightboxImage}
            alt="Gallery image"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
