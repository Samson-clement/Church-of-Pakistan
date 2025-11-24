import React from 'react';

const MiddleEastSection: React.FC = () => {
  return (
    <section className="py-20 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
            
            {/* Image Side */}
            <div className="w-full lg:w-1/2">
                <div className="relative rounded-lg overflow-hidden shadow-2xl">
                    <img 
                        src="https://images.unsplash.com/photo-1512453979798-5ea904f448fc?q=80&w=1000&auto=format&fit=crop" 
                        alt="Middle East Landscape" 
                        className="w-full h-80 lg:h-[500px] object-cover"
                    />
                    <div className="absolute inset-0 bg-copNavy/40 mix-blend-multiply"></div>
                    <div className="absolute bottom-0 left-0 p-8 text-white">
                        <h3 className="text-3xl font-serif font-bold">Diocese of the Middle East</h3>
                        <p className="text-copGold font-sans mt-2">Connecting the Diaspora</p>
                    </div>
                </div>
            </div>

            {/* Content Side */}
            <div className="w-full lg:w-1/2">
                <h4 className="text-copMaroon font-bold tracking-widest text-sm uppercase mb-2">Global Mission</h4>
                <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">Serving the Gulf</h2>
                <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                    The Church of Pakistan extends its pastoral care beyond national borders, serving the vibrant Christian communities in the Gulf region. We provide spiritual home and fellowship for expatriates working and living in the Middle East.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <div className="p-4 bg-gray-50 border-l-4 border-copGold">
                        <h5 className="font-bold text-copNavy mb-1">Congregations</h5>
                        <p className="text-sm text-gray-600">Active parishes in Kuwait, UAE, Oman, and Qatar.</p>
                    </div>
                    <div className="p-4 bg-gray-50 border-l-4 border-copGold">
                        <h5 className="font-bold text-copNavy mb-1">Worship</h5>
                        <p className="text-sm text-gray-600">Urdu and English services conducted weekly.</p>
                    </div>
                </div>

                <div className="space-y-3">
                    <button className="w-full sm:w-auto px-6 py-3 bg-copNavy text-white font-bold text-sm rounded hover:bg-copMaroon transition-colors shadow-lg">
                        View Gulf Worship Schedules
                    </button>
                    <button className="w-full sm:w-auto px-6 py-3 border border-copNavy text-copNavy font-bold text-sm rounded hover:bg-gray-50 transition-colors sm:ml-4">
                        Contact Clergy Team
                    </button>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default MiddleEastSection;
