import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section className="py-20 bg-copNavy text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Info */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-copGold mb-6">Contact Us</h2>
            <p className="text-gray-300 mb-8 leading-relaxed">
              We welcome your inquiries, prayer requests, and feedback. Please reach out to the General Synod Office or your local diocese.
            </p>

            <div className="space-y-6">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-full text-copGold">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="font-bold">General Synod Office</h4>
                        <p className="text-gray-400 text-sm">Cathedral Church of the Resurrection<br/>The Mall, Lahore, Pakistan</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-full text-copGold">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="font-bold">Phone</h4>
                        <p className="text-gray-400 text-sm">+92 42 1234 5678</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-full text-copGold">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="font-bold">Email</h4>
                        <p className="text-gray-400 text-sm">info@churchofpakistan.org</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white text-gray-800 p-8 rounded-lg shadow-xl">
            <h3 className="text-xl font-bold mb-4 font-serif text-copNavy">Send a Message</h3>
            <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name" className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-copGold" />
                    <input type="text" placeholder="Last Name" className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-copGold" />
                </div>
                <input type="email" placeholder="Email Address" className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-copGold" />
                <select className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-copGold text-gray-500">
                    <option>Select Inquiry Type</option>
                    <option>Prayer Request</option>
                    <option>General Inquiry</option>
                    <option>Media</option>
                </select>
                <textarea rows={4} placeholder="Your Message" className="w-full bg-gray-50 border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-copGold"></textarea>
                <button type="submit" className="w-full bg-copMaroon text-white font-bold py-3 rounded hover:bg-red-900 transition-colors uppercase tracking-widest text-xs">
                    Submit Request
                </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
