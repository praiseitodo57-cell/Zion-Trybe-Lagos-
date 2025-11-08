
import React from 'react';
import { Link } from 'react-router-dom';
import { leaders } from '../constants';
import { Leader } from '../types';

const WorkforcePastorCard: React.FC<{ leader: Leader }> = ({ leader }) => (
  <div className="bg-white rounded-lg shadow-2xl overflow-hidden md:flex items-center max-w-4xl mx-auto border border-gray-200">
    <img src={leader.imageUrl} alt={leader.name} className="w-full md:w-1/3 h-80 md:h-full object-cover" loading="lazy" />
    <div className="p-8 md:p-12">
      <h3 className="text-3xl font-serif text-zion-dark mb-2">{leader.name}</h3>
      <p className="text-zion-gold font-bold text-xl mb-4">{leader.role}</p>
      <p className="text-gray-700 text-lg leading-relaxed">{leader.bio}</p>
    </div>
  </div>
);

const departments = [
    {
        name: "The Living Levite",
        subtitle: "Worship Team",
        description: "Use your musical and vocal gifts to lead the congregation into the presence of God through passionate, Christ-centered worship.",
        icon: <img src="https://res.cloudinary.com/drwlwrkbd/image/upload/v1762182642/living_levi_anieo4.jpg" alt="The Living Levite Worship Team" className="h-24 w-24 rounded-full object-cover shadow-md" />
    },
    {
        name: "Father's Fragrance",
        subtitle: "Ushering Unit",
        description: "Be the first smile someone sees. Create a welcoming and orderly environment for every person who walks through our doors.",
        icon: <img src="https://res.cloudinary.com/drwlwrkbd/image/upload/v1762182669/ashur_sdwsxy.jpg" alt="Father's Fragrance Ushering Unit" className="h-24 w-24 rounded-full object-cover shadow-md" />
    },
    {
        name: "Media Department",
        subtitle: "Tech & Production",
        description: "Manage sound, lighting, video, and online streaming to create an immersive worship experience and share our message with the world.",
        icon: <img src="https://res.cloudinary.com/drwlwrkbd/image/upload/v1762181025/medial_group_qhh4ut.jpg" alt="Media Department" className="h-24 w-24 rounded-full object-cover shadow-md" />
    },
    {
        name: "Program Department",
        subtitle: "Events & Coordination",
        description: "Bring your organizational skills to help plan and execute the services, special events, and outreach programs that bring our community together.",
        icon: <img src="https://res.cloudinary.com/drwlwrkbd/image/upload/v1762181078/0Y7A9239_mkdzyu.jpg" alt="Program Department" className="h-24 w-24 rounded-full object-cover shadow-md" />
    }
];

const DepartmentsPage: React.FC = () => {
    const workforcePastor = leaders.find(leader => leader.role === 'Pastor in Charge of Workforce');

    return (
        <div className="container mx-auto px-6 py-16">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-serif text-zion-maroon mb-4">Serve at Zion Trybe</h1>
                <p className="text-xl text-gray-700 max-w-3xl mx-auto">God has given each of you a gift. Use your gifts to serve one another and build up our church family.</p>
            </div>

            {/* Workforce Pastor Section */}
            {workforcePastor && (
                <section className="mb-20">
                    <div className="text-center mb-12">
                         <h2 className="text-4xl font-serif text-zion-maroon">Meet Our Workforce Pastor</h2>
                    </div>
                    <WorkforcePastorCard leader={workforcePastor} />
                </section>
            )}

             {/* Departments Section */}
            <section className="mb-20">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-serif text-zion-maroon">Find Your Place</h2>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto mt-2">Discover the departments that make up our church workforce. There's a place for you here.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {departments.map(dept => (
                        <div key={dept.name} className="bg-white rounded-lg shadow-xl border border-gray-200 p-8 text-center flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300">
                            {dept.icon}
                            <h3 className="text-2xl font-serif text-zion-dark mt-4">{dept.name}</h3>
                            <p className="text-zion-maroon font-semibold mb-3">{dept.subtitle}</p>
                            <p className="text-gray-600 flex-grow">{dept.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Get Involved Section */}
            <section className="text-center bg-gray-100 py-16 rounded-lg shadow-inner">
                 <h2 className="text-4xl font-serif text-zion-maroon mb-4">Ready to Join the Team?</h2>
                 <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
                    If you're ready to use your gifts to serve God and His people, we invite you to take the next step. Fill out our simple form to get started, and we'll be in touch with you soon!
                 </p>
                 <Link 
                    to="/contact" 
                    className="bg-zion-gold text-zion-dark font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg transform hover:scale-105 inline-block">
                    Sign Up to Serve
                 </Link>
            </section>
        </div>
    );
};

export default DepartmentsPage;