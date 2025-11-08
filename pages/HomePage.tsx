import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {

  return (
    <>
      {/* Hero Section */}
      <section 
        className="h-screen bg-cover bg-center relative flex items-center justify-center text-white"
        style={{
          backgroundImage: `url('https://res.cloudinary.com/drwlwrkbd/image/upload/v1762182750/back_image_rvy3bw.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-zion-gold mb-4 drop-shadow-lg animate-fadeIn">Welcome to Zion Trybe</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-zion-off-white animate-fadeIn opacity-0" style={{ animationDelay: '0.3s' }}>A place to belong, believe, and become.</p>
          <Link to="/about" className="bg-zion-gold text-zion-dark font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg transform hover:scale-105 inline-block animate-fadeIn opacity-0" style={{ animationDelay: '0.6s' }}>
            Learn More About Us
          </Link>
        </div>
      </section>

      {/* Service Times Section */}
      <section className="py-20 bg-zion-off-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif text-zion-maroon mb-4">Join Us For Service</h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-4">We gather every week to worship, connect, and grow in our faith together.</p>
          <div className="bg-white inline-block p-8 rounded-lg shadow-lg border">
            <p className="text-3xl font-bold text-zion-dark">Sundays at 8:30 AM</p>
            <p className="text-lg text-gray-600 mt-2">20, Adewusi St, Fadeyi, Ikorodu Road, Lagos</p>
          </div>
          <div className="mt-10">
            <Link to="/events" className="bg-zion-maroon text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-80 transition-colors duration-300 text-lg">
              What to Expect
            </Link>
          </div>
        </div>
      </section>

      {/* Our Core Beliefs Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif text-zion-maroon mb-10">We Are Zion Trybe</h2>
          <div className="max-w-4xl mx-auto">
              <img 
                  src="https://res.cloudinary.com/drwlwrkbd/image/upload/v1762213709/ChatGPT_Image_Nov_4_2025_12_47_18_AM_yo169f.png" 
                  alt="We Are Zion Trybe Beliefs" 
                  className="w-full h-auto rounded-lg shadow-xl"
                  loading="lazy"
              />
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;