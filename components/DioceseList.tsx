import React from 'react';
import { DIOCESES } from '../constants';

const DioceseList: React.FC = () => {
  return (
    <section className="py-20 bg-copCream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-copNavy mb-4">Dioceses of Pakistan</h2>
          <div className="w-24 h-1 bg-copGold mx-auto"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Serving communities across the nation through eight distinct regions, each led by a Bishop committed to spiritual growth and social welfare.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DIOCESES.map((diocese) => (
            <div key={diocese.id} className="bg-white rounded shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden group border-t-4 border-copNavy flex flex-col">
              <div className="p-6 flex-grow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif font-bold text-xl text-gray-800 group-hover:text-copMaroon transition-colors">
                    {diocese.name.replace('Diocese of ', '')}
                  </h3>
                </div>
                
                <div className="mb-4">
                    <p className="text-xs font-bold text-copGold uppercase tracking-wide mb-1">Bishop</p>
                    <p className="text-sm font-bold text-copNavy">{diocese.bishop}</p>
                </div>

                <div className="mb-4">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">HQ Location</p>
                    <p className="text-sm text-gray-600">{diocese.location}</p>
                </div>

                <p className="text-sm text-gray-500 leading-relaxed pt-4 border-t border-gray-100">
                  {diocese.description}
                </p>
              </div>
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                  <button className="text-xs font-bold text-copNavy hover:text-copMaroon uppercase tracking-wider flex items-center gap-2">
                      View Profile
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                      </svg>
                  </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DioceseList;
