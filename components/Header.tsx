import React, { useState } from 'react';
import { Section, NavItem } from '../types';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigation: NavItem[] = [
    {
      id: 'home',
      label: 'Home',
      sectionId: Section.HOME,
      dropdownItems: [
        { label: 'Welcome Message', sectionId: Section.HOME },
        { label: 'Latest News & Updates', sectionId: Section.HOME },
        { label: 'Upcoming Events', sectionId: Section.HOME },
      ]
    },
    {
      id: 'about',
      label: 'About',
      sectionId: Section.ABOUT,
      dropdownItems: [
        { label: 'Origin & History', sectionId: Section.ABOUT },
        { label: 'Faith & Beliefs', sectionId: Section.ABOUT },
        { label: 'Mission & Vision', sectionId: Section.ABOUT },
        { label: 'Leadership', sectionId: Section.LEADERSHIP },
      ]
    },
    {
      id: 'dioceses-pk',
      label: 'Dioceses of Pakistan',
      sectionId: Section.DIOCESES_PK,
      dropdownItems: [
        { label: 'Faisalabad', sectionId: Section.DIOCESES_PK },
        { label: 'Hyderabad', sectionId: Section.DIOCESES_PK },
        { label: 'Islamabad-Rawalpindi', sectionId: Section.DIOCESES_PK },
        { label: 'Lahore', sectionId: Section.DIOCESES_PK },
        { label: 'Multan', sectionId: Section.DIOCESES_PK },
        { label: 'Peshawar', sectionId: Section.DIOCESES_PK },
        { label: 'Raiwind', sectionId: Section.DIOCESES_PK },
        { label: 'Sialkot', sectionId: Section.DIOCESES_PK },
      ]
    },
    {
      id: 'diocese-me',
      label: 'Diocese of Middle East',
      sectionId: Section.DIOCESE_ME,
      dropdownItems: [
        { label: 'Overview & Mission', sectionId: Section.DIOCESE_ME },
        { label: 'Gulf Congregations', sectionId: Section.DIOCESE_ME },
        { label: 'Clergy Team', sectionId: Section.DIOCESE_ME },
      ]
    },
    {
      id: 'gallery',
      label: 'Gallery',
      sectionId: Section.GALLERY,
      dropdownItems: [
        { label: 'Photos', sectionId: Section.GALLERY },
        { label: 'Videos', sectionId: Section.GALLERY },
        { label: 'Archives', sectionId: Section.GALLERY },
      ]
    },
    {
      id: 'contact',
      label: 'Contact',
      sectionId: Section.CONTACT,
      dropdownItems: [
        { label: 'General Synod Office', sectionId: Section.CONTACT },
        { label: 'Find a Parish', sectionId: Section.CONTACT },
        { label: 'Prayer Request', sectionId: Section.CONTACT },
      ]
    }
  ];

  const handleNavClick = (sectionId?: string) => {
    if (sectionId) {
      onNavigate(sectionId);
      setIsMobileOpen(false);
      setActiveDropdown(null);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg font-serif">
      {/* Top Utility Bar */}
      <div className="bg-copNavy text-white py-2 px-4 text-xs tracking-wider hidden md:flex justify-between items-center">
        <div>UNITED IN CHRIST • ESTABLISHED 1970</div>
        <div className="flex gap-4">
          <span className="cursor-pointer hover:text-copGold">News</span>
          <span className="cursor-pointer hover:text-copGold">Events</span>
          <span className="cursor-pointer hover:text-copGold">Donate</span>
        </div>
      </div>

      {/* Main Nav */}
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={() => handleNavClick(Section.HOME)}
          >
            <div className="w-12 h-12 bg-copNavy text-copGold flex items-center justify-center rounded-full border-2 border-copGold shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-bold text-copNavy leading-none">Church of Pakistan</span>
              <span className="text-xs text-copMaroon font-sans font-bold tracking-[0.2em] mt-1">UNITED PROTESTANT CHURCH</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex gap-1 h-full items-center">
            {navigation.map((item) => (
              <div 
                key={item.id}
                className="relative group h-full flex items-center"
                onMouseEnter={() => setActiveDropdown(item.id)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => handleNavClick(item.sectionId)}
                  className={`px-4 py-2 text-sm font-bold uppercase tracking-wide transition-colors duration-200 border-b-2 border-transparent hover:border-copGold ${
                    activeDropdown === item.id ? 'text-copMaroon border-copGold' : 'text-gray-700 hover:text-copNavy'
                  }`}
                >
                  {item.label}
                </button>

                {/* Dropdown Tray */}
                {activeDropdown === item.id && (
                  <div className="absolute top-full left-0 w-56 bg-white shadow-xl border-t-2 border-copGold rounded-b-lg py-2 animate-fade-in-up">
                    {item.dropdownItems?.map((dropItem, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNavClick(dropItem.sectionId);
                        }}
                        className="block w-full text-left px-6 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-copNavy font-sans transition-colors"
                      >
                        {dropItem.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-copNavy"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 max-h-[80vh] overflow-y-auto">
          {navigation.map((item) => (
            <div key={item.id} className="border-b border-gray-100">
              <button 
                onClick={() => handleNavClick(item.sectionId)}
                className="w-full text-left px-6 py-4 font-bold text-copNavy bg-gray-50"
              >
                {item.label}
              </button>
              <div className="bg-white px-8 py-2">
                {item.dropdownItems?.map((dropItem, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavClick(dropItem.sectionId)}
                    className="block w-full text-left py-2 text-sm text-gray-600 border-b border-gray-50 last:border-0"
                  >
                    {dropItem.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
