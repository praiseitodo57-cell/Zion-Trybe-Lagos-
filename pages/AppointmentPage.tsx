import React, { useState } from 'react';
import { sendAppointmentEmail } from '../services/emailService';
import { addAppointment } from '../services/supabase';

const AppointmentPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name) newErrors.name = 'Name is required.';
    if (!formData.email) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid.';
    }
    if (!formData.date) newErrors.date = 'Date is required.';
    if (!formData.message) newErrors.message = 'Message is required.';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (status === 'submitting' || !validate()) {
      return;
    }

    setStatus('submitting');
    
    try {
      // Step 1: Save appointment to Supabase. This is the primary, reliable action.
      await addAppointment({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        // Ensure date is in a valid ISO format for the database.
        date: new Date(formData.date).toISOString(),
        message: formData.message,
      });

      // Step 2: Attempt to send email notification. This is secondary.
      // We won't show an error to the user if this fails, because the data is already saved.
      const emailResponse = await sendAppointmentEmail(formData);
      if (!emailResponse.success) {
        console.warn("Appointment was saved to database, but email notification failed. Check EmailJS config.", emailResponse.message);
      }
      
      // If we reach here, the DB save was successful, which is what matters.
      setStatus('submitted');
      setFormData({ name: '', email: '', phone: '', date: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000); // Reset form after 5 seconds
    } catch (error: any) {
      // This will catch errors from the addAppointment (database) call.
      console.error("Database submission failed for appointment:", error);
      setServerError(error.message || 'Failed to submit appointment. Please check your network connection and try again.');
      setStatus('idle');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-serif text-zion-maroon mb-4">Book an Appointment</h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">We'd love to connect with you. Please fill out the form below to schedule a meeting with one of our pastors.</p>
      </div>

      <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-2xl border border-gray-200">
        {status === 'submitted' ? (
          <div className="text-center p-8 bg-green-100 text-green-800 rounded-lg">
            <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
            <p>Your appointment request has been received. We will contact you shortly to confirm.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {serverError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{serverError}</span>
              </div>
            )}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Full Name</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={`w-full p-3 border rounded-lg ${errors.name ? 'border-red-500' : 'border-gray-300'}`} disabled={status === 'submitting'} />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email Address</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={`w-full p-3 border rounded-lg ${errors.email ? 'border-red-500' : 'border-gray-300'}`} disabled={status === 'submitting'} />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="phone" className="block text-gray-700 font-bold mb-2">Phone Number (Optional)</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" disabled={status === 'submitting'} />
              </div>
              <div>
                <label htmlFor="date" className="block text-gray-700 font-bold mb-2">Preferred Date & Time</label>
                <input type="datetime-local" id="date" name="date" value={formData.date} onChange={handleChange} className={`w-full p-3 border rounded-lg ${errors.date ? 'border-red-500' : 'border-gray-300'}`} disabled={status === 'submitting'} />
                {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Message</label>
              <textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} className={`w-full p-3 border rounded-lg ${errors.message ? 'border-red-500' : 'border-gray-300'}`} disabled={status === 'submitting'}></textarea>
              {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
            </div>
            <div className="text-center">
              <button type="submit" className="bg-zion-gold text-zion-dark font-bold py-3 px-12 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg w-full md:w-auto disabled:bg-gray-400" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Submitting...' : 'Request Appointment'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AppointmentPage;