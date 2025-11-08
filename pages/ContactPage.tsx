
import React, { useState } from 'react';
import { sendContactEmail } from '../services/emailService';
import { addContact } from '../services/supabase';

const departments = [
    "The Living Levite (Worship Team)",
    "Father's Fragrance (Ushering Unit)",
    "Media Department",
    "Program Department",
    "Other"
];

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({ 
        name: '', 
        email: '', 
        subject: '', 
        message: '',
        interest: 'General Inquiry',
        department: '',
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');
    const [serverError, setServerError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setServerError(null);
        if (status === 'submitting') return;

        // Basic client-side validation check
        if (!formData.name || !formData.email || !formData.message) {
            setServerError("Please fill out your name, email, and message.");
            return;
        }
        
        // If joining a team, ensure a department is selected.
        if (formData.interest === 'Joining a Department' && !formData.department) {
            setServerError("Please select a department you are interested in.");
            return;
        }

        setStatus('submitting');
        try {
            const finalSubject = formData.interest === 'Joining a Department' 
                ? `Workforce Sign-up: ${formData.department}` 
                : formData.subject;

            const contactData = { ...formData, subject: finalSubject };

            // Step 1: Save contact message to Supabase for reliability.
            await addContact(contactData);

            // Step 2: Attempt to send email notification.
            const emailResponse = await sendContactEmail(contactData);
            if (!emailResponse.success) {
                // We don't show an error to the user if email fails, because the data is saved.
                console.warn("Contact message was saved to database, but email notification failed. Check EmailJS config.", emailResponse.message);
            }
            
            setStatus('submitted');
            setFormData({ name: '', email: '', subject: '', message: '', interest: 'General Inquiry', department: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } catch (error: any) {
            // This catches errors from the addContact (database) call.
            console.error("Database submission failed for contact message:", error);
            setServerError(error.message || 'Failed to send message. Please check your network connection and try again.');
            setStatus('idle');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="container mx-auto px-6 py-16">
            <div className="text-center mb-12">
                <h1 className="text-5xl font-serif text-zion-maroon mb-4">Get In Touch</h1>
                <p className="text-xl text-gray-700 max-w-3xl mx-auto">Whether you have a question, a prayer request, or you're interested in joining a department, we'd love to hear from you.</p>
            </div>

            <div className="grid lg:grid-cols-5 gap-12">
                {/* Form Section */}
                <div className="lg:col-span-3 bg-white p-8 md:p-12 rounded-lg shadow-2xl border border-gray-200">
                    {status === 'submitted' ? (
                        <div className="text-center p-8 bg-green-100 text-green-800 rounded-lg h-full flex flex-col justify-center">
                            <h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
                            <p>Thank you for reaching out. We've received your message and will get back to you soon.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate>
                            {serverError && (
                                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
                                    <strong className="font-bold">Error: </strong>
                                    <span className="block sm:inline">{serverError}</span>
                                </div>
                            )}
                            <h2 className="text-3xl font-serif text-zion-dark mb-6">Send us a Message</h2>
                            <div className="grid md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Full Name</label>
                                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={status === 'submitting'} />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email Address</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={status === 'submitting'} />
                                </div>
                            </div>
                             <div className="mb-6">
                                <label htmlFor="interest" className="block text-gray-700 font-bold mb-2">Reason for Contact</label>
                                <select id="interest" name="interest" value={formData.interest} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white" disabled={status === 'submitting'}>
                                    <option>General Inquiry</option>
                                    <option>Prayer Request</option>
                                    <option>Joining a Department</option>
                                </select>
                            </div>

                            {formData.interest === 'Joining a Department' && (
                                <div className="mb-6 animate-fadeIn">
                                    <label htmlFor="department" className="block text-gray-700 font-bold mb-2">Department of Interest</label>
                                    <select id="department" name="department" value={formData.department} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white" required disabled={status === 'submitting'}>
                                        <option value="">-- Please select a department --</option>
                                        {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                                    </select>
                                </div>
                            )}

                            {formData.interest !== 'Joining a Department' && (
                                <div className="mb-6">
                                    <label htmlFor="subject" className="block text-gray-700 font-bold mb-2">Subject</label>
                                    <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" required={formData.interest !== 'Joining a Department'} disabled={status === 'submitting'} />
                                </div>
                            )}
                            <div className="mb-6">
                                <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Your Message</label>
                                <textarea id="message" name="message" rows={6} value={formData.message} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" required disabled={status === 'submitting'} placeholder={formData.interest === 'Joining a Department' ? 'Tell us a bit about yourself and why you\'d like to join this team!' : 'How can we help you?'}></textarea>
                            </div>
                            <div className="text-left">
                                <button type="submit" className="bg-zion-gold text-zion-dark font-bold py-3 px-12 rounded-full hover:bg-yellow-400 transition-colors duration-300 text-lg disabled:bg-gray-400" disabled={status === 'submitting'}>
                                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>

                {/* Info Section */}
                <div className="lg:col-span-2 bg-zion-maroon text-zion-off-white p-8 md:p-12 rounded-lg shadow-2xl">
                    <h2 className="text-3xl font-serif text-zion-gold mb-6">Contact Information</h2>
                    <div className="space-y-6 text-lg">
                        <p><strong>Address:</strong><br/>20, Adewusi St, Fadeyi, Ikorodu Road, Lagos</p>
                        <p><strong>Phone:</strong><br/>(123) 456-7890</p>
                        <p><strong>Email:</strong><br/>connect@ziontrybe.org</p>
                        <p><strong>Service Times:</strong><br/>Sundays at 8:30 AM</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;