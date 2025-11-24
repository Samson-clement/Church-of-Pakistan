import React from 'react';

const GallerySection: React.FC = () => {
    // Placeholder images from Unsplash
    const images = [
        "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=500&q=80",
        "https://images.unsplash.com/photo-1601149495147-9755490209da?w=500&q=80",
        "https://images.unsplash.com/photo-1544652478-6653e09f1826?w=500&q=80",
        "https://images.unsplash.com/photo-1478147427282-58a87a120781?w=500&q=80"
    ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-copNavy">Life in the Church</h2>
            <div className="w-16 h-1 bg-copGold mx-auto mt-4"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((img, idx) => (
                <div key={idx} className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer">
                    <img 
                        src={img} 
                        alt={`Gallery ${idx}`} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-white font-serif font-bold tracking-wider border border-white px-4 py-2">VIEW</span>
                    </div>
                </div>
            ))}
        </div>
        <div className="text-center mt-12">
            <button className="text-copNavy font-bold border-b-2 border-copNavy pb-1 hover:text-copMaroon hover:border-copMaroon transition-colors">
                View Full Archives
            </button>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
