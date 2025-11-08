import React from 'react';
import { Link } from 'react-router-dom';
import { Event } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { Session } from '@supabase/supabase-js';

const EventCard: React.FC<{ event: Event; onDelete: (id: number) => void; session: Session | null; }> = ({ event, onDelete, session }) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
        onDelete(event.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden flex flex-col group relative transform hover:-translate-y-2 transition-transform duration-300">
      {session && (
        <div className="absolute top-2 right-2 z-10 flex gap-2">
          <Link to={`/dashboard/edit-event/${event.id}`} className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors shadow-lg" aria-label="Edit event">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
          </Link>
          <button onClick={handleDelete} className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors shadow-lg" aria-label="Delete event">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
          </button>
        </div>
      )}
      <img src={event.imageUrl} alt={event.title} className="w-full h-48 object-cover" loading="lazy" />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-serif text-zion-dark mb-2">{event.title}</h3>
        <div className="text-zion-maroon font-semibold mb-4">
          <p>{event.date}</p>
          <p>{event.time} | {event.location}</p>
        </div>
        <p className="text-gray-700 flex-grow">{event.description}</p>
      </div>
    </div>
  );
};

const EventsPage: React.FC<{ events: Event[]; onDeleteEvent: (id: number) => void; }> = ({ events, onDeleteEvent }) => {
  const { session } = useAuth();

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="flex justify-between items-center mb-12 flex-wrap gap-4">
        <div className="text-center md:text-left">
          <h1 className="text-5xl font-serif text-zion-maroon mb-4">Upcoming Events</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto md:mx-0">There's always something happening at Zion Trybe. Find an event that's right for you!</p>
        </div>
        {session && (
          <Link to="/dashboard/new-event" className="bg-zion-gold text-zion-dark font-bold py-2 px-5 rounded-lg hover:bg-yellow-400 transition-colors duration-300 whitespace-nowrap">
            + New Event
          </Link>
        )}
      </div>

      {events.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <EventCard key={event.id} event={event} onDelete={onDeleteEvent} session={session} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-lg">
          <h2 className="text-2xl font-serif text-zion-maroon">No Upcoming Events</h2>
          <p className="text-gray-600 mt-2">Check back soon for new events. We're always planning something exciting!</p>
        </div>
      )}
    </div>
  );
};

export default EventsPage;