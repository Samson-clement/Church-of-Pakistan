import React from 'react';
import { HISTORY_TIMELINE } from '../constants';

const HistorySection: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-copNavy mb-4">Our Heritage</h2>
        <div className="w-24 h-1 bg-copGold mx-auto"></div>
        <p className="mt-6 text-gray-600 max-w-2xl mx-auto font-sans leading-relaxed">
          The Church of Pakistan stands as a testament to the power of unity. Our history is a journey of bringing together diverse traditions into one body of Christ.
        </p>
      </div>

      <div className="relative max-w-5xl mx-auto px-4">
        {/* Vertical Line */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-px bg-gray-300"></div>

        <div className="space-y-16">
          {HISTORY_TIMELINE.map((event, index) => (
            <div key={index} className={`flex flex-col md:flex-row items-start md:items-center justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Content Side */}
              <div className="w-full md:w-5/12 pl-12 md:pl-0 md:p-8 hover:bg-white rounded-xl transition-all duration-300 group">
                <span className="inline-block px-3 py-1 bg-copMaroon text-white text-xs font-bold tracking-widest mb-3 rounded-full">{event.year}</span>
                <h3 className="text-2xl font-serif font-bold text-gray-800 mb-3 group-hover:text-copNavy transition-colors">{event.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {event.description}
                </p>
              </div>

              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-copGold border-4 border-white rounded-full shadow-md z-10 mt-1 md:mt-0"></div>

              {/* Spacer Side */}
              <div className="w-full md:w-5/12 hidden md:block"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HistorySection;
