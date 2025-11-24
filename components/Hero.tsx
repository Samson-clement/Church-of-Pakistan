import React from 'react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1548625361-ec8ce69bc794?q=80&w=2000&auto=format&fit=crop" 
          alt="Cathedral Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-copNavy/70 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto mt-8">
        <div className="mb-6 flex justify-center">
            <div className="w-16 h-1 bg-copGold rounded"></div>
        </div>
        <h2 className="text-copGold font-sans font-bold tracking-[0.3em] text-sm md:text-base mb-6 animate-fade-in-up uppercase">
          Welcome to the Church of Pakistan
        </h2>
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-8 leading-tight drop-shadow-2xl">
          One Church.<br />One Mission.
        </h1>
        <p className="font-sans text-lg md:text-xl text-gray-200 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Uniting Anglican, Methodist, Presbyterian, and Lutheran traditions in a bond of faith, service, and witness to the love of Christ.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button 
            onClick={onCtaClick}
            className="px-8 py-4 bg-copGold text-copNavy font-bold font-sans rounded-sm hover:bg-white hover:text-copNavy transition-all duration-300 shadow-xl tracking-wide uppercase text-sm"
          >
            Find a Diocese
          </button>
          <button 
            className="px-8 py-4 border border-white/30 bg-white/10 backdrop-blur-sm text-white font-bold font-sans rounded-sm hover:bg-copMaroon hover:border-copMaroon transition-all duration-300 tracking-wide uppercase text-sm"
          >
            Prayer Requests
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
