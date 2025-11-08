import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Event } from '../types';
import { uploadEventImage } from '../services/supabase';

type NewEventData = Omit<Event, 'id' | 'created_at'>;

const NewEventPage: React.FC<{ onAddEvent: (event: NewEventData) => Promise<void> }> = ({ onAddEvent }) => {
  const [formData, setFormData] = useState<Omit<NewEventData, 'imageUrl'>>({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (isSubmitting || !imageFile) {
      setError(!imageFile ? 'Please select an image for the event.' : null);
      return;
    }

    setIsSubmitting(true);
    try {
      const imageUrl = await uploadEventImage(imageFile);
      await onAddEvent({ ...formData, imageUrl });
      navigate('/events');
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setError(null);
    }
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-serif text-zion-maroon mb-4">Create New Event</h1>
        <p className="text-xl text-gray-700">Fill out the form to add a new event to the calendar.</p>
      </div>

      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-2xl border">
        <form onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
              <strong>Error: </strong><span className="block sm:inline">{error}</span>
            </div>
          )}
          
          <div className="mb-6">
            <label htmlFor="title" className="block text-gray-700 font-bold mb-2">Event Title</label>
            <input type="text" id="title" name="title" value={formData.title} onChange={handleTextChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={isSubmitting} />
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="date" className="block text-gray-700 font-bold mb-2">Date (e.g., "Every Sunday", "July 25th")</label>
              <input type="text" id="date" name="date" value={formData.date} onChange={handleTextChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={isSubmitting} />
            </div>
            <div>
              <label htmlFor="time" className="block text-gray-700 font-bold mb-2">Time</label>
              <input type="text" id="time" name="time" value={formData.time} onChange={handleTextChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={isSubmitting} />
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="location" className="block text-gray-700 font-bold mb-2">Location</label>
            <input type="text" id="location" name="location" value={formData.location} onChange={handleTextChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={isSubmitting} />
          </div>

          <div className="mb-6">
            <label htmlFor="imageUrl" className="block text-gray-700 font-bold mb-2">Event Image</label>
            <input type="file" id="imageUrl" name="imageUrl" onChange={handleImageChange} className="w-full p-3 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-zion-maroon file:text-white hover:file:bg-opacity-80" accept="image/png, image/jpeg, image/gif" required disabled={isSubmitting} />
            {imagePreview && <img src={imagePreview} alt="Event preview" className="mt-4 rounded-lg shadow-md w-full h-auto max-h-64 object-cover border" />}
          </div>

          <div className="mb-6">
            <label htmlFor="description" className="block text-gray-700 font-bold mb-2">Description</label>
            <textarea id="description" name="description" rows={5} value={formData.description} onChange={handleTextChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={isSubmitting}></textarea>
          </div>
          
          <div className="text-center">
            <button type="submit" className="bg-zion-gold text-zion-dark font-bold py-3 px-12 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg disabled:bg-gray-400" disabled={isSubmitting}>
              {isSubmitting ? 'Publishing...' : 'Publish Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewEventPage;
