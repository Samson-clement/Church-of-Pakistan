import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 border-t-4 border-copGold">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-copGold rounded-full"></div>
                <h4 className="text-xl font-serif font-bold text-white">Church of Pakistan</h4>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A united church engaging in holistic mission, empowering communities, and witnessing to the love of Christ.
            </p>
            <div className="flex gap-4">
               {/* Social placeholders */}
               <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-copGold hover:text-gray-900 transition-colors cursor-pointer border border-gray-700">FB</div>
               <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-copGold hover:text-gray-900 transition-colors cursor-pointer border border-gray-700">TW</div>
               <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-copGold hover:text-gray-900 transition-colors cursor-pointer border border-gray-700">YT</div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-copGold">About Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Origin & History</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Faith & Beliefs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mission & Vision</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Leadership</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Global Partners</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-copGold">Ministries</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Education</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Healthcare Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Youth Empowerment</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Women's Ministry</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Peace Building</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-copGold">Contact</h4>
             <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-start gap-3">
                  <span className="text-copGold mt-1">📍</span>
                  <span>General Synod Office<br/>Lahore, Pakistan</span>
                </li>
                <li className="flex items-center gap-3">
                   <span className="text-copGold">📞</span>
                  <span>+92 42 1234 5678</span>
                </li>
                <li className="flex items-center gap-3">
                   <span className="text-copGold">✉️</span>
                  <span>info@churchofpakistan.org</span>
                </li>
             </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Church of Pakistan. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
