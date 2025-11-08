import React from 'react';
import { leaders } from '../constants';
import { Leader } from '../types';

const LeaderCard: React.FC<{ leader: Leader }> = ({ leader }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden text-center transform hover:scale-105 transition-transform duration-300">
    <img src={leader.imageUrl} alt={leader.name} className="w-full h-64 object-cover" loading="lazy" />
    <div className="p-6">
      <h3 className="text-2xl font-serif text-zion-dark">{leader.name}</h3>
      <p className="text-zion-gold font-bold mb-2">{leader.role}</p>
      <p className="text-gray-600">{leader.bio}</p>
    </div>
  </div>
);

const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-serif text-zion-maroon mb-4">About Zion Trybe</h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">Learn about our story, our beliefs, and the team that leads our community.</p>
      </div>

      {/* Vision & History Section */}
      <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
        <div className="bg-white p-8 rounded-lg shadow-xl border border-gray-200">
          <h2 className="text-3xl font-serif text-zion-maroon mb-4">Our Vision</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            We are prophetically called to reach out to lost souls and equip the saints with scripture-based tools for dominion. Our focus is on ensuring the continuing development of our leaders, workers, and members, raising a new generation of leaders. We are building a trans-generational mindset where the older generation trains the younger generation in life and godliness.
          </p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-xl border border-gray-200">
          <h2 className="text-3xl font-serif text-zion-maroon mb-4">Our History</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Founded in 2023 by a small group of families with a shared vision, Zion Trybe has grown from a living room gathering into a vibrant church family. Our journey has been one of faith, perseverance, and God's unwavering faithfulness, and we are excited for what the future holds.
          </p>
        </div>
      </div>

      {/* Leadership Section */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif text-zion-maroon mb-4">Meet Our Leadership</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">Our leaders are dedicated to serving our congregation and guiding our church with wisdom and grace.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {leaders.map((leader) => (
          <LeaderCard key={leader.id} leader={leader} />
        ))}
      </div>
    </div>
  );
};

export default AboutPage;