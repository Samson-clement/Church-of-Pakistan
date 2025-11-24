import React from 'react';
import { CREEDS } from '../constants';

const BeliefsSection: React.FC = () => {
  return (
    <div className="bg-copNavy text-white rounded-2xl p-8 md:p-16 relative overflow-hidden shadow-2xl">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-copGold/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-copMaroon/20 rounded-full blur-3xl -ml-16 -mb-16"></div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        <div>
          <h3 className="text-copGold font-sans font-bold tracking-widest text-sm mb-2">FAITH & DOCTRINE</h3>
          <h2 className="text-4xl font-serif font-bold mb-6">We Believe</h2>
          <p className="text-gray-200 leading-relaxed mb-8 text-lg font-light">
            The Church of Pakistan affirms its faith in the one true God: Father, Son, and Holy Spirit. We uphold the Holy Scriptures as the supreme rule of faith and life.
          </p>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-serif font-bold text-white mb-2">Mission</h4>
              <p className="text-gray-300 text-sm">To proclaim the Gospel of Jesus Christ, to serve the poor and marginalized, and to work for justice, peace, and reconciliation in Pakistan.</p>
            </div>
            <div>
              <h4 className="text-xl font-serif font-bold text-white mb-2">Vision</h4>
              <p className="text-gray-300 text-sm">A vibrant, united church witnessing to the love of God, empowering communities, and transforming lives through holistic ministry.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-serif font-bold mb-6 text-copGold border-b border-white/10 pb-4">Our Creeds</h3>
          {CREEDS.map((creed, index) => (
            <div key={index} className="flex items-center gap-4 group p-4 rounded-lg hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/10">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-copGold group-hover:bg-copGold group-hover:text-copNavy transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
              <span className="text-xl font-medium font-serif">{creed}</span>
            </div>
          ))}
          
          <div className="mt-8">
            <button className="text-sm font-bold text-copGold border-b border-copGold hover:text-white hover:border-white transition-colors pb-1">
              Read the Constitution →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BeliefsSection;
