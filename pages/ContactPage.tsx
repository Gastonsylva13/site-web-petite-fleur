import React, { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';

const ContactHeader = () => (
    <div className="bg-primary-900 text-white py-20 md:py-32">
        <div className="container mx-auto px-6 text-center">
            <AnimatedSection>
                <h1 className="text-4xl md:text-6xl font-extrabold">Contactez-Nous</h1>
                <p className="text-lg md:text-xl text-primary-200 mt-4 max-w-3xl mx-auto">
                    Nous sommes là pour répondre à toutes vos questions.
                </p>
            </AnimatedSection>
        </div>
    </div>
);

const ContactFormSection = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setIsSubmitted(false), 5000); // Hide message after 5 seconds
        }, 1500);
    };

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Info */}
                    <AnimatedSection>
                        <div className="bg-gray-50 p-8 rounded-lg">
                            <h2 className="text-3xl font-bold text-gray-800 mb-6">Informations de Contact</h2>
                            <ul className="space-y-4 text-gray-600">
                                <li className="flex items-start">
                                    <svg className="w-6 h-6 text-primary-700 mr-4 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                    <span>123 Rue de l'Avenir, 75001 Paris, France</span>
                                </li>
                                <li className="flex items-center">
                                    <svg className="w-6 h-6 text-primary-700 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                    <span>+33 1 23 45 67 89</span>
                                </li>
                                <li className="flex items-center">
                                    <svg className="w-6 h-6 text-primary-700 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                    <span>contact@ecole-excellence.fr</span>
                                </li>
                            </ul>
                            <div className="mt-8 rounded-lg overflow-hidden shadow-lg">
                               <img src="https://picsum.photos/600/400?random=15" alt="Carte" className="w-full h-64 object-cover"/>
                            </div>
                        </div>
                    </AnimatedSection>
                    
                    {/* Contact Form */}
                    <AnimatedSection delay="duration-700">
                        <div className="bg-gray-50 p-8 rounded-lg">
                             <h2 className="text-3xl font-bold text-gray-800 mb-6">Envoyez-nous un message</h2>
                            {isSubmitted ? (
                                <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-md" role="alert">
                                    <p className="font-bold">Message envoyé !</p>
                                    <p>Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                                        <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"/>
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Adresse e-mail</label>
                                        <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"/>
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                                        <input type="text" name="subject" id="subject" required value={formData.subject} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"/>
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                        <textarea name="message" id="message" rows={5} required value={formData.message} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500"></textarea>
                                    </div>
                                    <div>
                                        <button type="submit" disabled={isSubmitting} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-lg font-medium text-white bg-primary-700 hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors disabled:bg-primary-300">
                                            {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
};

const ContactPage: React.FC = () => {
    return (
        <>
            <ContactHeader />
            <ContactFormSection />
        </>
    );
};

export default ContactPage;