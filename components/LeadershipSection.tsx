import React from 'react';

const LeadershipSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
           <span className="text-copGold font-bold uppercase tracking-widest text-xs">Guidance & Governance</span>
           <h2 className="text-3xl font-serif font-bold text-copNavy mt-2">Leadership</h2>
        </div>

        <div className="max-w-4xl mx-auto bg-copCream border border-gray-100 rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 shadow-sm">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-copGold shadow-lg flex-shrink-0">
                 <img 
                    src="https://via.placeholder.com/300x300?text=Moderator" 
                    alt="Moderator Bishop" 
                    className="w-full h-full object-cover"
                 />
            </div>
            <div className="text-center md:text-left">
                <h3 className="text-2xl font-serif font-bold text-copNavy">The Most Rev. Dr. Azad Marshall</h3>
                <p className="text-copMaroon font-bold text-sm uppercase tracking-wide mb-4">Moderator, Church of Pakistan</p>
                <p className="text-gray-600 leading-relaxed mb-6">
                    As the Moderator, Bishop Azad Marshall leads the Synod, fostering unity among the dioceses and representing the Church of Pakistan in the global Anglican Communion and wider ecumenical bodies.
                </p>
                <button className="text-sm font-bold text-copNavy border border-copNavy px-6 py-2 rounded hover:bg-copNavy hover:text-white transition-colors">
                    Read Message from the Moderator
                </button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
