import React from 'react';

const GivingPage: React.FC = () => {
  return (
    <div className="bg-zion-off-white">
      {/* Hero Section */}
      <div className="text-center py-20 bg-white">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-serif text-zion-maroon mb-4">Partner With Our Vision</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">Your generosity fuels our mission to love God, love people, and make a difference. Thank you for partnering with us to spread the message of hope.</p>
          <a
            href="#" // Placeholder for actual donation link
            className="bg-zion-gold text-zion-dark font-bold py-4 px-10 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg transform hover:scale-105 inline-block"
          >
            Give Securely Online
          </a>
        </div>
      </div>

      {/* Why We Give Section */}
      <div className="py-20">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-4xl font-serif text-zion-maroon mb-6">Why We Give</h2>
          <p className="text-lg text-gray-800 leading-relaxed mb-4">
            At Zion Trybe, we believe that giving is an act of worship and a demonstration of our faith and gratitude for all that God has given us. It's not about what God wants from you, but what He wants for you. Your giving supports our church's ministries, community outreach, and global missions, allowing us to be the hands and feet of Jesus in our city and beyond.
          </p>
          <p className="text-lg italic text-gray-600">
            "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver." - 2 Corinthians 9:7
          </p>
        </div>
      </div>

      {/* Ways to Give Section */}
      <div className="bg-gray-100 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-zion-maroon mb-4">Ways to Give</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">Choose the giving method that works best for you.</p>
          </div>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: Online */}
            <div className="bg-white p-8 rounded-lg shadow-xl border border-gray-200 text-center flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-zion-gold mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H4a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              <h3 className="text-2xl font-serif text-zion-dark mb-3">Online</h3>
              <p className="text-gray-700 mb-6 flex-grow">Give a single gift or schedule recurring donations using our secure online platform.</p>
              <a href="#" className="bg-zion-maroon text-white font-bold py-2 px-6 rounded-full hover:bg-opacity-80 transition-colors duration-300 w-full">Give Online</a>
            </div>
            {/* Card 2: In Person */}
            <div className="bg-white p-8 rounded-lg shadow-xl border border-gray-200 text-center flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-zion-gold mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              <h3 className="text-2xl font-serif text-zion-dark mb-3">In Person</h3>
              <p className="text-gray-700 mb-6 flex-grow">You can give during any of our Sunday services by placing cash or checks in the offering basket.</p>
            </div>
            {/* Card 3: Other Ways */}
            <div className="bg-white p-8 rounded-lg shadow-xl border border-gray-200 text-center flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-zion-gold mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <h3 className="text-2xl font-serif text-zion-dark mb-3">Mail & Text</h3>
              <div className="text-gray-700 text-left w-full space-y-2">
                <p><strong>By Mail:</strong> 20, Adewusi St, Fadeyi, Ikorodu Road, Lagos</p>
                <p><strong>Text-to-Give:</strong> Text "GIVE" to (123) 456-7890</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GivingPage;